# JuanFi Lite v8 — MikroTik Hotspot Portal

A lightweight, hardened, and mobile-compatible MikroTik Hotspot Portal built for **JuanFi / Piso Wi-Fi** setups. Rebuilt from the ground up with zero heavy dependencies (no jQuery, Bootstrap, Popper, Pako, E-Load, or QR libraries) to load fast even on low-end routers like the **MikroTik hAP lite** while minimizing uncredited coin and paused-timer issues.

## ✨ Key Features

* **⚡ Ultra-Lightweight (~97 KB Core Footprint):** MikroTik-safe minified HTML, CSS, and strict ES5 Vanilla JavaScript with inline SVGs. Saves router flash storage and loads almost instantly on weak Wi-Fi signals.
* **📱 Broad Device Compatibility:** Works reliably on both legacy and modern **Android (4.4+)** and **iOS (8+)** captive portal browsers.
* **🎨 Clean Dark UI:** Features an animated blinking Online status dot, a Wi-Fi-with-slash Disconnected badge, and a centered voucher input field.
* **🛡️ Anti-Lost Coin & Refresh Recovery:** Built-in `"DO NOT REFRESH"` guards, automatic `/useVoucher` retries, serialized polling, and a local pending-claim auto-recovery banner (`CLAIM MY PHP NOW`) if a customer refreshes mid-transaction.
* **⏸️ Refresh-Safe Pause & Resume:** Preserves the remaining countdown timer across reloads, erases cookies on pause (`erase-cookie=true`) to prevent silent auto-relogin, displays a clean Paused UI, and forces fresh CHAP authentication on resume.
* **⏱️ Hardened Extend Time:** Verifies live session status on stale tabs, blocks unsafe final-20-second lockups, and prevents auto-logout during active coin drops.
* **🔊 Lazy-Loaded Audio Ready:** MP3 files are omitted from the release to keep the archive lean. Drop your own `insertcoinbg.mp3` and `coin-received.mp3` into `hotspot/assets/` anytime with zero initial load lag.
* **⚙️ Readable `config.js`:** Easy setup for Single/Multi-Vendo, MAC-as-Voucher, blank/voucher password (`loginOption`), voucher prefix rules (`NE`/`NP`/`XP`), marquee announcement, and optional Telegram admin alerts.

## 📁 Repository Structure

```text
.
├── hotspot/                  <-- Upload ONLY this folder to MikroTik
│   ├── assets/
│   │   ├── css/lite.css
│   │   └── js/
│   │       ├── config.js     <-- Editable configuration file
│   │       ├── core.js       <-- Minified ES5 core
│   │       └── md5.js        <-- CHAP MD5 helper
│   ├── alogin.html
│   ├── error.html
│   ├── errors.txt
│   ├── login.html
│   ├── logout.html
│   ├── redirect.html
│   ├── rlogin.html
│   └── status.html
├── LICENSE.txt               <-- Do NOT upload to MikroTik
└── README.md                 <-- Do NOT upload to MikroTik
```

> **Note:** `hotspot/data/` is intentionally omitted from this repository so no private customer records are distributed. If you are upgrading an active vendo, follow **Step 4** below to preserve your existing `data/` folder.

## 🚀 Step-by-Step Installation & Upgrade Guide

### Step 1: Back Up Your Existing Portal

1. Open **WinBox** and go to **Files**.
2. Drag your existing `hotspot` (or `flash/hotspot` on routers with a `flash/` directory) folder to your computer as a full backup before making any changes.

### Step 2: Configure `config.js`

Open `hotspot/assets/js/config.js` in any text editor (Notepad, VS Code, etc.) and update these essential settings:

```javascript
var brandtitle = "PISOWIFI";           // Your Wi-Fi brand name
var vendorIpAddress = "10.0.0.2";      // Your NodeMCU / ESP IP address
var loginOption = 0;                   // 0 = Blank password | 1 = Password matches voucher code
```

* **Multi-Vendo Users:** Set `isMultiVendo = true`, choose your `multiVendoOption` (`0`, `1`, or `2`), and fill in `multiVendoAddresses`.
* **Announcement Banner:** Customize `annoucement` or set `EnableAnnouncement = false` to hide it.

### Step 3: Add Audio Files (Optional)

If you want sound effects during coin insertion:

1. Copy your existing `insertcoinbg.mp3` and `coin-received.mp3` into `hotspot/assets/`.
2. *(Optional)* If you prefer a silent portal, leave them out—the portal runs cleanly with zero errors.

### Step 4: ⚠️ Preserve `hotspot/data/` (Upgrading Without Affecting Existing Users)

The `hotspot/data/` folder on your MikroTik stores active and paused customers' MAC-to-voucher records and expiration dates. **Do not delete `hotspot/data/` when upgrading**, or existing users will lose automatic MAC login and see `Not Available` for their expiration time.

Choose either of these two safe methods:

* **Option A (Safest — In-Place Replacement):**
  1. In **WinBox → Files**, expand your existing `hotspot/` (or `flash/hotspot/`) folder.
  2. Delete **only** the old `.html` files and old asset folders (`assets/`, `css/`, `js/`, `img/`) while leaving **`hotspot/data/`** untouched.
  3. Upload the new Lite v8 files (`login.html`, `status.html`, `logout.html`, `alogin.html`, `error.html`, `errors.txt`, `redirect.html`, `rlogin.html`, and `assets/`) directly into `hotspot/`.
* **Option B (Pre-Merged Folder on PC):**
  1. Copy the entire `data/` folder from your Step 1 backup and paste it into the extracted Lite v8 `hotspot/` folder on your PC (right alongside `login.html`, `status.html`, and `assets/`).
  2. Upload the merged `hotspot/` folder to WinBox.

### Step 5: Verify Hotspot Directory & Active Sessions

1. Go to **IP → Hotspot → Server Profiles**, open your active profile, and confirm **HTML Directory** is set to `hotspot` (or `flash/hotspot` if your router uses a `flash/` directory).
2. *(Do not upload `README.md` or `LICENSE.txt` to MikroTik to save router flash space.)*
3. Open the status page on an already-connected device and verify that the remaining time and **Expiration** date still display normally.

## ⚠️ Important MikroTik Settings (Required)

To prevent login loops, silent auto-relogins, and coin-slot connection errors, verify these three settings in WinBox:

1. **Disable MAC Cookie (Critical for Pause/Resume):**
   * Go to **IP → Hotspot → Server Profiles → [Your Profile] → Login** tab.
   * **Uncheck `MAC Cookie`**.
   * Keep **HTTP CHAP** (and/or **HTTP PAP**) checked.
2. **Allow NodeMCU IP in Walled Garden:**
   * Go to **IP → Hotspot → Walled Garden IP List**.
   * Click **`+`**, set **Dst. Address** to your NodeMCU IP (e.g., `10.0.0.2`), and set **Action** to `accept`.
3. **Optional Telegram Portal Alerts:**
   * If you enable `EnableTelegram = true` in `config.js`, use a **dedicated bot token** (since `config.js` is readable by connected Wi-Fi clients) and add `*telegram.org*` to **IP → Hotspot → Walled Garden**.

## 🛠️ Quick Troubleshooting

* **"Invalid username or password" on login:** Check `loginOption` in `config.js`. Set it to `0` if your MikroTik Hotspot Users have blank passwords, or `1` if the password equals the voucher code.
* **Expiration shows "Not Available" after upgrading:** Confirm your existing `hotspot/data/` folder is still intact inside `hotspot/` (or `flash/hotspot/`) on MikroTik.
* **Session auto-resumes right after tapping Pause:** Make sure **MAC Cookie** is unchecked in **IP → Hotspot → Server Profiles → Login**.
* **Old design still showing after upload:** Clear your phone browser cache or disconnect and reconnect to the Wi-Fi to force a fresh captive portal load.

## 📜 License & Disclaimer

**Proprietary Freeware — All Rights Reserved** (see [`LICENSE.txt`](LICENSE.txt) for full terms).

* ✅ **Free to use** on your own personal or commercial Piso Wi-Fi / MikroTik vendos.
* ✅ **Permitted edits:** You may edit `hotspot/assets/js/config.js` and add your own MP3 files inside `hotspot/assets/`.
* ❌ **Strictly prohibited:** Reselling, rebranding, modifying core files (`HTML`, `core.js`, `lite.css`), or redistributing unofficial rebuilds/updates without written permission from the author.

> **Disclaimer:** This is an unofficial, community-built portal and is not affiliated with or endorsed by JuanFi. Provided **"as-is"** without warranty of any kind—use at your own risk. Always test on one machine before deploying to live vendos.

## ☕ Support & Contact

This portal is shared **100% free** with no strings attached. If it helped your setup and you would like to support future updates, voluntary donations of any amount are greatly appreciated:

* **GCash:** `[09XX-XXX-XXXX / Name]`
* **Maya:** `[09XX-XXX-XXXX / Name]`
* **Facebook / Updates:** [facebook.com/mark.fbacc](https://www.facebook.com/mark.fbacc)