# Pensiona — Pension Guide & Educational Mobile Application

**Version:** 1.0.1  
**Package ID:** `com.pensiona.guide`  
**Theme:** Navy Blue (`#0F2A4A`), White (`#FFFFFF`), and Light Green (`#22C55E` / `#34D399`)  
**Mode:** 100% Offline-First (No backend server or login required)

---

## 📦 Download Package (All Files in One Path)

Everything requested is saved in this single folder (`Pensiona-Download/`):

| File | Purpose |
|---|---|
| `Pensiona-1.0.1.apk` | Fixed, signed, installable Android APK (Android 7.0+ / API 24–34) wrapping the complete Pensiona app |
| `openjdk-17-windows-x64.zip` | Official Eclipse Temurin OpenJDK 17 (Windows x64 portable archive) used to compile & sign the APK |
| `README.md` | This complete documentation, feature guide, installation steps, and demo checklist |

> **What was fixed in v1.0.1:** Removed unguarded `WindowInsetsController` calls executed before `setContentView()` (which caused launch crashes back to the home screen on some Android 11–14 devices), wrapped `WebView` inside a safe `FrameLayout` with error fallback & lifecycle handling (`onResume`/`onPause`), referenced Android colors cleanly via `colors.xml`, compiled with Java 8 bytecode compatibility, and enabled v1 + v2 + v3 APK signing.
>
> **Exact verified sizes & SHA-256 checksums** are listed in `SHA256SUMS.txt` in this same folder.

---

## ✨ All 25 Implemented Features

1. **Complete project structure** — Clean modular web + native Android WebView wrapper (`app/`, `android-wrapper/`, `Pensiona-Download/`). Zero external CDN dependencies so everything runs offline.
2. **Modern UI** — Accessible navy blue, white, and light green design with smooth micro-animations and clean card layouts.
3. **Welcome Screen** — Custom Pensiona shield logo, pension growth illustration, welcome message, highlights, and **Get Started** button (replayable anytime from Settings).
4. **Smooth Navigation + Bottom Nav Bar** — Instant transitions across **Home**, **Guide**, **Categories**, **Quiz**, **Reference**, and **Settings** via bottom navigation bar (mobile) or sidebar (desktop).
5. **Home Dashboard** — Personalized greeting, quick search bar, learning progress card, quick reference shortcuts, 6 pension categories, popular topics, and recently viewed topics.
6. **6 Core Pension Categories** —
   - Government Pension
   - Private Pension
   - Retirement Planning
   - Family Pension
   - Disability Pension
   - National Pension Scheme (NPS)
7. **Detailed Beginner-Friendly Explanations** — Simple English overview, "Who is it for?", "How it works", "Key benefits", "Remember" caution box, and **3 focused topics per category (18 total)**.
8. **Eligibility Information Page** — Age criteria, qualifying service/vesting rules, conditions, scheme comparison table, and a **prominent notice that requirements vary by country and scheme**.
9. **Documents Guide** — Interactive checklist across Identity Proof, Age/Birth Proof, Bank Details, Employment/Service Records, Application/Nomination Forms, and Special Claim Documents (18 items, saved locally).
10. **Step-by-Step Application Guide** — 8 numbered steps explaining where to apply, what information you need, verification tracking, and payout confirmation.
11. **Real-Life Educational Examples** — Included inside **all 6 categories** and **all 18 topics** with relatable beginner stories, simple metrics, and takeaways.
12. **Pension Glossary** — Searchable, A–Z filterable glossary with **22 key terms** including *Pension, Retirement, Contribution, Beneficiary, Nominee, Annuity, Monthly Payout*, Vesting, Corpus, Compounding, DB/DC, Inflation, KYC, PPO, and more.
13. **FAQ Page** — Filterable accordion with **14 common beginner questions** and clear answers.
14. **Interactive Multiple-Choice Quiz** — **Quick 5-Question Quiz** and **Full 15-Question Quiz**, each question with 4 options, progress bar, Prev/Next navigation, and score calculation.
15. **Quiz Result Page** — Total score, percentage ring, correct/incorrect counts, grade badge, full answer review with **explanations for every question**, and retake option.
16. **Concise Reference Page** — One-page printable/copyable cheat sheet summarizing categories, eligibility basics, documents, application steps, and core glossary terms.
17. **Global Search** — Instant search modal matching topics, categories, explanations, glossary terms, FAQs, and guides with type filter chips and highlighted matches.
18. **Bookmarks & Saved Guides** — Bookmark button on topics and a dedicated **Saved Guides** page accessible from top bar, Home, Guide, and Settings.
19. **Learning Progress Page** — Overall completion bar, category breakdown bars, achievement badges, quiz score history, and completed topics list.
20. **Educational Pension Estimation Calculator** — Interactive sliders & inputs (age, retirement age, monthly contribution, current savings, assumed return, payout years, currency selector `₹ / $ / £ / €`), live **SVG growth chart**, and **prominent disclaimer labeling results as illustrative estimates only — not guaranteed benefits**.
21. **Local Data Storage** — `localStorage` persists onboarding state, bookmarks, completed topics, document checks, quiz history, recently viewed items, streak, profile, text size, and reminder preferences.
22. **Optional Learning Reminders** — Toggle on/off, frequency, preferred time, focus message, daily in-app banner, and test notification button (with graceful in-app toast fallback).
23. **Settings Page** — Profile editing, **Text Size accessibility options (Small / Normal / Large / XL)**, reminder preferences, JSON backup export, replay welcome, reset all data (with confirmation), and app info.
24. **Responsive & Accessible** — Works smoothly from 320px phones up to desktop monitors, includes keyboard focus outlines, ARIA labels, skip link, high contrast, and a desktop **Phone Preview** toggle for demonstrations.
25. **Tested & Demo-Ready** — Verified with automated checks (`app/tests/verify.mjs`) and end-to-end view/action simulation, compiled and signed as a real Android APK.

---

## 👀 How to View Pensiona Visually (Desktop / Browser)

Option A — **Local Server (Recommended):**
```powershell
cd c:\Users\harin\OneDrive\Desktop\pensiona\app
node server.js
```
Then open **http://127.0.0.1:4173** in Chrome or Edge. Click **Phone Preview** in the bottom-left sidebar to display Pensiona inside a crisp mobile frame during college demos!

Option B — **Direct File Open:**
Double-click `app\index.html` — it works directly over `file://` with zero build step and zero internet required.

---

## 📱 How to Install the APK on an Android Phone

1. **Uninstall any earlier Pensiona version (v1.0.0)** from your phone first so there is no conflict.
2. Copy `Pensiona-1.0.1.apk` from `Pensiona-Download\` to your Android phone (USB, Drive, WhatsApp, or Nearby Share).
3. Tap `Pensiona-1.0.1.apk` on the phone.
4. If prompted, enable **Install unknown apps** for your file manager.
5. Tap **Install**, then **Open** **Pensiona**.

If the app still shows a message about WebView, make sure **Android System WebView** is enabled/updated in Google Play Store, then reopen Pensiona.

Or install via ADB with USB debugging enabled:
```powershell
adb install -r Pensiona-Download\Pensiona-1.0.1.apk
```

---

## ☕ About the Included JDK File & Rebuilding the APK

- `openjdk-17-windows-x64.zip` is the official portable **Eclipse Temurin OpenJDK 17** for Windows x64.
- To use it manually: extract the ZIP anywhere (e.g., `C:\jdk-17`), set `JAVA_HOME` to the extracted folder, and add `%JAVA_HOME%\bin` to your `PATH`.
- Verify installation with:
  ```powershell
  java -version
  javac -version
  ```
- To rebuild `Pensiona-1.0.1.apk` from source after making edits in `app/`:
  ```powershell
  powershell -ExecutionPolicy Bypass -File android-wrapper\build-apk.ps1
  ```

---

## 🔀 Application Flow Chart

```mermaid
flowchart TD
    A["Launch Pensiona App"] --> B{"First Time User?"}
    B -- Yes --> C["Welcome Screen (Logo, Illustration, Get Started)"]
    C --> D["Home Dashboard"]
    B -- No --> D

    D --> E["Global Search"]
    D --> F["Guide Hub"]
    D --> G["6 Pension Categories"]
    D --> H["Quiz (5-Q / 15-Q)"]
    D --> I["Quick Reference"]
    D --> J["Settings & Reminders"]

    G --> G1["18 Topics + Real-Life Examples"]
    G1 --> K["Bookmark & Mark Completed"]

    F --> F1["Eligibility • Documents • 8 Steps • Glossary • FAQ • Calculator"]
    H --> H1["Results Page + Score & Explanations"]

    K --> L[("Offline localStorage")]
    F1 --> L
    H1 --> L
    J --> L
    L --> M["Saved Guides & Learning Progress"]
```

---

## 🗂️ Project Structure

```text
pensiona/
├── app/                          # Complete mobile-friendly Pensiona web app
│   ├── index.html                # App shell, Welcome screen, modals
│   ├── styles.css                # Navy, white & light-green responsive theme
│   ├── manifest.json             # Web app manifest
│   ├── server.js                 # Zero-dependency local HTTP server
│   ├── assets/icon.svg           # Vector Pensiona shield logo
│   ├── data/pensionData.js       # 6 categories, 18 topics, docs, steps, glossary, FAQs, quiz
│   ├── js/
│   │   ├── icons.js              # Offline SVG icon library & welcome illustration
│   │   ├── storage.js            # LocalStorage persistence helpers
│   │   ├── calculator.js         # Illustrative estimator math & SVG chart
│   │   └── app.js                # Full SPA router & interactive UI controller
│   └── tests/verify.mjs          # Automated verification suite
├── android-wrapper/              # Lightweight native Android WebView wrapper
│   ├── AndroidManifest.xml       # App ID com.pensiona.guide, API 24-34
│   ├── src/com/pensiona/guide/MainActivity.java
│   ├── res/                      # Theme, strings & 5 mipmap PNG launcher icons
│   ├── generate-icons.ps1        # PNG icon generator
│   └── build-apk.ps1             # Direct aapt2 + javac + d8 + zipalign + apksigner script
└── Pensiona-Download/            # Single download path with all deliverables
    ├── Pensiona-1.0.1.apk
    ├── openjdk-17-windows-x64.zip
    ├── README.md
    └── SHA256SUMS.txt
```

---

## 🎓 Suggested College Project Demo Flow (3 Minutes)

1. Open Pensiona on the **Welcome Screen** — explain the logo, illustration, and target audience.
2. Tap **Get Started** → show the **Home Dashboard** (progress bar, 6 categories, quick reference).
3. Open **Government Pension** → open a topic → point out the **real-life example**, tap **Bookmark** and **Mark as Completed**.
4. Open **Guide** → briefly show **Eligibility** (disclaimer that rules vary), **Documents Guide** (check a box), **Application Steps**, and the **Calculator** (slide age/contribution to show live SVG chart + illustrative warning).
5. Open **Quiz** → run the **Quick 5-Question Quiz** → submit and highlight the **score circle and explanations**.
6. Open **Search** (`"annuity"`), **Saved Guides**, **Learning Progress**, and **Settings** (switch Text Size to **Large**, toggle **Learning Reminders**).
7. Demonstrate **Phone Preview** mode and show `Pensiona-1.0.1.apk` installed on Android (or ready to install).

---

## ⚠️ Educational Disclaimer

Pensiona is an educational project created for learning and demonstration purposes. All examples, eligibility ranges, and calculator outputs are **illustrative only** and do **not** represent guaranteed pension benefits or official financial/legal advice. Always confirm exact scheme rules with the relevant government authority, employer HR desk, or licensed advisor.
