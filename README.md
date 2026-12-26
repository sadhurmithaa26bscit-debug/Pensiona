# Pensiona — Pension Guide & Educational Mobile Application

A complete, beginner-friendly, offline-first mobile application named **Pensiona** featuring a **navy blue (`#0F2A4A`), white (`#FFFFFF`), and light green (`#22C55E` / `#34D399`)** UI.

## 📦 Quick Downloads
- **Android APK (v1.0.1):** [`Pensiona-Download/Pensiona-1.0.1.apk`](Pensiona-Download/Pensiona-1.0.1.apk) *(89.4 KB, Android 7.0+ / API 24–34, signed v1/v2/v3)*
- **Full Documentation:** [`Pensiona-Download/README.md`](Pensiona-Download/README.md)
- **Checksums:** [`Pensiona-Download/SHA256SUMS.txt`](Pensiona-Download/SHA256SUMS.txt)
- **JDK 17 (OpenJDK):** Download the official Windows x64 portable archive from [Eclipse Adoptium Temurin 17](https://adoptium.net/temurin/releases/?version=17&os=windows&arch=x64) *(excluded from Git because the `.zip` is 182 MB, which exceeds GitHub's 100 MB file size limit; kept locally in `Pensiona-Download/`)*.

## ✨ Highlights
- Welcome screen with custom Pensiona shield logo, pension illustration & **Get Started** button
- 6-tab bottom navigation: **Home**, **Guide**, **Categories**, **Quiz**, **Reference**, **Settings**
- **6 Pension Categories:** Government Pension, Private Pension, Retirement Planning, Family Pension, Disability Pension, National Pension Scheme (18 detailed topics, all with real-life examples)
- **Guides & Tools:** Eligibility (with scheme-variation notice), interactive 18-item Documents Checklist, 8-step Application Guide, 22-term A–Z Glossary, 14 FAQs, Concise Printable Reference, and **Educational Pension Estimation Calculator** with SVG chart (clearly labeled illustrative)
- **Interactive Quiz & Results:** Quick 5-question and Full 15-question MCQs with score circle, correct/incorrect counts, and explanations
- **Search, Bookmarks & Saved Guides, Learning Progress & Badges, Optional Learning Reminders, Text Size Accessibility, Offline `localStorage`**

## 🔀 Application Flowchart

```mermaid
flowchart TD
    A["Launch Pensiona App"] --> B{"First Time User?"}
    B -- Yes --> C["Welcome Screen (Logo, Illustration, Get Started)"]
    C --> D["Home Dashboard"]
    B -- No --> D

    D --> E["Global Search"]
    D --> F["Pension Guide Hub"]
    D --> G["6 Pension Categories"]
    D --> H["Interactive Quiz"]
    D --> I["Quick Reference Sheet"]
    D --> J["Settings & Reminders"]

    G --> G1["Government / Private / Planning / Family / Disability / NPS"]
    G1 --> G2["18 Beginner Topics + Real-Life Examples"]
    G2 --> K["Bookmark & Mark Completed"]

    F --> F1["Eligibility (Scheme Rules Vary)"]
    F --> F2["Documents Checklist"]
    F --> F3["8-Step Application Guide"]
    F --> F4["Glossary (22 Terms) & FAQs (14)"]
    F --> F5["Pension Calculator (Illustrative SVG Chart)"]

    H --> H1["Quick 5-Q or Full 15-Q Quiz"]
    H1 --> H2["Quiz Results + Explanations"]

    K --> L[("Offline localStorage")]
    H2 --> L
    F2 --> L
    J --> L
    L --> M["Saved Guides & Learning Progress"]
```

## 🗂️ Repository Structure
```text
├── app/                 # Mobile-friendly offline web app (HTML/CSS/JS)
├── android-wrapper/     # Native Android WebView wrapper & APK build script
├── Pensiona-Download/   # APK (v1.0.1), README.md & SHA256SUMS.txt
└── README.md            # Repository overview
```

## ▶️ View Visually
```bash
cd app
node server.js
```
Open `http://127.0.0.1:4173` (or open `app/index.html` directly offline).

## 📱 Build APK from Source
```powershell
powershell -ExecutionPolicy Bypass -File android-wrapper\build-apk.ps1
```
Requires JDK 17 and Android SDK (`platforms;android-34`, `build-tools;34.0.0`).
