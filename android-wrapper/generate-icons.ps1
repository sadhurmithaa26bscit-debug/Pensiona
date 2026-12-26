Add-Type -AssemblyName System.Drawing

$sizes = @{
  "mipmap-mdpi"    = 48
  "mipmap-hdpi"    = 72
  "mipmap-xhdpi"   = 96
  "mipmap-xxhdpi"  = 144
  "mipmap-xxxhdpi" = 192
}

$resDir = Join-Path $PSScriptRoot "res"

foreach ($folder in $sizes.Keys) {
  $size = $sizes[$folder]
  $outDir = Join-Path $resDir $folder
  if (-not (Test-Path $outDir)) {
    New-Item -ItemType Directory -Path $outDir -Force | Out-Null
  }

  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear([System.Drawing.Color]::Transparent)

  $s = [float]$size / 64.0

  # Rounded navy background
  $navy = [System.Drawing.Color]::FromArgb(255, 15, 42, 74)
  $navyLight = [System.Drawing.Color]::FromArgb(255, 30, 75, 125)
  $white = [System.Drawing.Color]::White
  $mintBg = [System.Drawing.Color]::FromArgb(255, 232, 251, 241)
  $green = [System.Drawing.Color]::FromArgb(255, 34, 197, 94)
  $greenDark = [System.Drawing.Color]::FromArgb(255, 21, 128, 61)

  $bgRect = New-Object System.Drawing.RectangleF 0, 0, $size, $size
  $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $bgRect, $navy, $navyLight, 45
  $r = 14 * $s
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  $path.AddArc(0, 0, $d, $d, 180, 90)
  $path.AddArc($size - $d, 0, $d, $d, 270, 90)
  $path.AddArc($size - $d, $size - $d, $d, $d, 0, 90)
  $path.AddArc(0, $size - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  $g.FillPath($bgBrush, $path)

  # Shield white outer
  $shield = New-Object System.Drawing.PointF[] 6
  $shield[0] = New-Object System.Drawing.PointF (32*$s), (9*$s)
  $shield[1] = New-Object System.Drawing.PointF (50*$s), (16*$s)
  $shield[2] = New-Object System.Drawing.PointF (50*$s), (33*$s)
  $shield[3] = New-Object System.Drawing.PointF (32*$s), (55*$s)
  $shield[4] = New-Object System.Drawing.PointF (14*$s), (33*$s)
  $shield[5] = New-Object System.Drawing.PointF (14*$s), (16*$s)
  $whiteBrush = New-Object System.Drawing.SolidBrush $white
  $g.FillPolygon($whiteBrush, $shield)

  # Shield inner mint
  $shieldIn = New-Object System.Drawing.PointF[] 6
  $shieldIn[0] = New-Object System.Drawing.PointF (32*$s), (14*$s)
  $shieldIn[1] = New-Object System.Drawing.PointF (45*$s), (19*$s)
  $shieldIn[2] = New-Object System.Drawing.PointF (45*$s), (32.5*$s)
  $shieldIn[3] = New-Object System.Drawing.PointF (32*$s), (49.5*$s)
  $shieldIn[4] = New-Object System.Drawing.PointF (19*$s), (32.5*$s)
  $shieldIn[5] = New-Object System.Drawing.PointF (19*$s), (19*$s)
  $mintBrush = New-Object System.Drawing.SolidBrush $mintBg
  $g.FillPolygon($mintBrush, $shieldIn)

  # Growth bars
  $bNavy = New-Object System.Drawing.SolidBrush $navy
  $bNavy2 = New-Object System.Drawing.SolidBrush $navyLight
  $bGreen = New-Object System.Drawing.SolidBrush $green
  $g.FillRectangle($bNavy, 23*$s, 33*$s, 4.5*$s, 8.5*$s)
  $g.FillRectangle($bNavy2, 29.8*$s, 28*$s, 4.5*$s, 13.5*$s)
  $g.FillRectangle($bGreen, 36.6*$s, 22*$s, 4.5*$s, 19.5*$s)

  # Rising line
  $pen = New-Object System.Drawing.Pen $greenDark, ([Math]::Max(1.5, 2.6*$s))
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
  $g.DrawLines($pen, [System.Drawing.PointF[]]@(
    (New-Object System.Drawing.PointF (22*$s), (29*$s)),
    (New-Object System.Drawing.PointF (30*$s), (23.5*$s)),
    (New-Object System.Drawing.PointF (34.5*$s), (25.5*$s)),
    (New-Object System.Drawing.PointF (41*$s), (19*$s))
  ))

  $outFile = Join-Path $outDir "ic_launcher.png"
  $bmp.Save($outFile, [System.Drawing.Imaging.ImageFormat]::Png)

  $g.Dispose()
  $bmp.Dispose()
}

Write-Host "Generated Pensiona launcher icons across all 5 mipmap densities."
