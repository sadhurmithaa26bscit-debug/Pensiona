param(
  [string]$SdkRoot = "C:\Users\harin\pensiona-sdk",
  [string]$OutDir  = "C:\Users\harin\OneDrive\Desktop\pensiona\Pensiona-Download"
)

$ErrorActionPreference = "Stop"

$wrapperRoot = $PSScriptRoot
$appWebRoot  = Join-Path (Split-Path $wrapperRoot -Parent) "app"
$buildDir    = Join-Path $SdkRoot "pensiona-build"

# Locate JDK
$jdkDir = Get-ChildItem -Path (Join-Path $SdkRoot "jdk") -Directory | Select-Object -First 1
if (-not $jdkDir) { throw "JDK folder not found in $SdkRoot\jdk" }
$env:JAVA_HOME = $jdkDir.FullName
$env:PATH = "$($env:JAVA_HOME)\bin;$env:PATH"

$androidSdk  = Join-Path $SdkRoot "android"
$buildTools  = Join-Path $androidSdk "build-tools\34.0.0"
$platformJar = Join-Path $androidSdk "platforms\android-34\android.jar"

$aapt2     = Join-Path $buildTools "aapt2.exe"
$d8        = Join-Path $buildTools "d8.bat"
$zipalign  = Join-Path $buildTools "zipalign.exe"
$apksigner = Join-Path $buildTools "apksigner.bat"
$javac     = Join-Path $env:JAVA_HOME "bin\javac.exe"
$java      = Join-Path $env:JAVA_HOME "bin\java.exe"
$keytool   = Join-Path $env:JAVA_HOME "bin\keytool.exe"

foreach ($tool in @($aapt2, $d8, $zipalign, $apksigner, $javac, $java, $keytool, $platformJar)) {
  if (-not (Test-Path $tool)) { throw "Required tool missing: $tool" }
}

# Clean build dir
if (Test-Path $buildDir) { Remove-Item -Recurse -Force $buildDir }
$genDir      = Join-Path $buildDir "gen"
$classesDir  = Join-Path $buildDir "classes"
$dexDir      = Join-Path $buildDir "dex"
$assetsDir   = Join-Path $buildDir "assets\www"
$compiledRes = Join-Path $buildDir "compiled_res.zip"
New-Item -ItemType Directory -Force -Path $genDir, $classesDir, $dexDir, $assetsDir, $OutDir | Out-Null

Write-Host "[1/7] Copying Pensiona web assets into assets/www..."
Copy-Item -Path (Join-Path $appWebRoot "index.html") -Destination $assetsDir
Copy-Item -Path (Join-Path $appWebRoot "styles.css") -Destination $assetsDir
Copy-Item -Path (Join-Path $appWebRoot "manifest.json") -Destination $assetsDir
Copy-Item -Recurse -Path (Join-Path $appWebRoot "assets") -Destination $assetsDir
Copy-Item -Recurse -Path (Join-Path $appWebRoot "data") -Destination $assetsDir
Copy-Item -Recurse -Path (Join-Path $appWebRoot "js") -Destination $assetsDir

Write-Host "[2/7] Compiling Android resources with aapt2..."
& $aapt2 compile --dir (Join-Path $wrapperRoot "res") -o $compiledRes
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

Write-Host "[3/7] Linking APK & generating R.java with aapt2..."
$unalignedApk = Join-Path $buildDir "pensiona-unaligned.apk"
& $aapt2 link `
  -o $unalignedApk `
  -I $platformJar `
  --manifest (Join-Path $wrapperRoot "AndroidManifest.xml") `
  --java $genDir `
  -A (Join-Path $buildDir "assets") `
  $compiledRes `
  --auto-add-overlay
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

Write-Host "[4/7] Compiling Java sources (JDK 17 targeting Java 8 bytecode for max Android compatibility)..."
$javaFiles = @(
  (Join-Path $wrapperRoot "src\com\pensiona\guide\MainActivity.java"),
  (Join-Path $genDir "com\pensiona\guide\R.java")
)
& $javac -source 8 -target 8 -classpath $platformJar -d $classesDir $javaFiles
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

Write-Host "[5/7] Converting bytecode to classes.dex with d8..."
$classFiles = Get-ChildItem -Recurse -Path $classesDir -Filter "*.class" | Select-Object -ExpandProperty FullName
& $d8 --min-api 24 --lib $platformJar --output $dexDir $classFiles
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

Write-Host "[6/7] Repacking APK with POSIX paths, STORED resources.arsc, classes.dex, and zipalign..."
$repackJava = Join-Path $buildDir "RepackApk.java"
@'
import java.io.*;
import java.util.*;
import java.util.zip.*;

public class RepackApk {
    static byte[] readAll(InputStream in) throws IOException {
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int n;
        while ((n = in.read(buf)) >= 0) bos.write(buf, 0, n);
        return bos.toByteArray();
    }
    static void writeEntry(ZipOutputStream zos, String name, byte[] data, boolean store) throws IOException {
        ZipEntry e = new ZipEntry(name);
        if (store) {
            e.setMethod(ZipEntry.STORED);
            e.setSize(data.length);
            e.setCompressedSize(data.length);
            CRC32 crc = new CRC32();
            crc.update(data);
            e.setCrc(crc.getValue());
        } else {
            e.setMethod(ZipEntry.DEFLATED);
        }
        zos.putNextEntry(e);
        zos.write(data);
        zos.closeEntry();
    }
    public static void main(String[] args) throws Exception {
        File inApk = new File(args[0]);
        File dexFile = new File(args[1]);
        File outApk = new File(args[2]);
        try (ZipFile zf = new ZipFile(inApk);
             ZipOutputStream zos = new ZipOutputStream(new FileOutputStream(outApk))) {
            zos.setLevel(Deflater.BEST_COMPRESSION);
            Enumeration<? extends ZipEntry> entries = zf.entries();
            while (entries.hasMoreElements()) {
                ZipEntry old = entries.nextElement();
                String name = old.getName().replace('\\', '/');
                if (name.equals("classes.dex")) continue;
                try (InputStream is = zf.getInputStream(old)) {
                    byte[] data = readAll(is);
                    boolean store = name.equals("resources.arsc") || name.endsWith(".png");
                    writeEntry(zos, name, data, store);
                }
            }
            try (FileInputStream fis = new FileInputStream(dexFile)) {
                writeEntry(zos, "classes.dex", readAll(fis), false);
            }
        }
    }
}
'@ | Set-Content -Path $repackJava -Encoding ASCII

$normalizedApk = Join-Path $buildDir "pensiona-normalized.apk"
& $javac -d $buildDir $repackJava
if ($LASTEXITCODE -ne 0) { throw "RepackApk compile failed" }
& $java -cp $buildDir RepackApk $unalignedApk (Join-Path $dexDir "classes.dex") $normalizedApk
if ($LASTEXITCODE -ne 0) { throw "RepackApk run failed" }

$alignedApk = Join-Path $buildDir "pensiona-aligned.apk"
& $zipalign -f -p 4 $normalizedApk $alignedApk
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

Write-Host "[7/7] Signing APK with Pensiona keystore..."
$keystore = Join-Path $SdkRoot "pensiona-release-demo.jks"
if (-not (Test-Path $keystore)) {
  & $keytool -genkeypair `
    -keystore $keystore `
    -storepass pensiona2026 `
    -keypass pensiona2026 `
    -alias pensiona `
    -keyalg RSA `
    -keysize 2048 `
    -validity 10000 `
    -dname "CN=Pensiona Educational App, OU=College Project, O=Pensiona, L=City, ST=State, C=IN"
  if ($LASTEXITCODE -ne 0) { throw "keytool failed" }
}

$finalApk = Join-Path $OutDir "Pensiona-1.0.1.apk"
foreach ($old in @("Pensiona-1.0.0.apk", "Pensiona-1.0.0.apk.idsig", "Pensiona-1.0.1.apk.idsig")) {
  $oldPath = Join-Path $OutDir $old
  if (Test-Path $oldPath) { Remove-Item -Force $oldPath }
}
& $apksigner sign `
  --ks $keystore `
  --ks-pass pass:pensiona2026 `
  --key-pass pass:pensiona2026 `
  --ks-key-alias pensiona `
  --v1-signing-enabled true `
  --v2-signing-enabled true `
  --v3-signing-enabled true `
  --v4-signing-enabled false `
  --out $finalApk `
  $alignedApk
if ($LASTEXITCODE -ne 0) { throw "apksigner sign failed" }

& $apksigner verify --verbose --min-sdk-version 24 $finalApk
if ($LASTEXITCODE -ne 0) { throw "apksigner verify failed" }

$sizeKB = [math]::Round((Get-Item $finalApk).Length / 1KB, 1)
Write-Host "SUCCESS: Built and verified $finalApk ($sizeKB KB)"
