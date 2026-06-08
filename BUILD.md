# 🏗️ Build Instructions - Drake Focus Timer

คู่มือการสร้าง installer/executable เพื่อ distribute แอป

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm หรือ yarn
- Git (optional)

## 🚀 Development

```bash
# ติดตั้ง dependencies
npm install

# รัน dev mode
npm run dev
```

## 📦 Building Installers

### Windows

สร้าง installer และ portable executable สำหรับ Windows:

```bash
npm run build:win
```

**Output ใน `dist/`:**
- `Drake Focus Timer Setup 1.0.0.exe` - NSIS Installer (recommended)
- `Drake Focus Timer 1.0.0.exe` - Portable (ไม่ต้อง install)

**ขนาดไฟล์:** ~150-200 MB

**System Requirements:**
- Windows 10/11 (64-bit)
- ~300 MB disk space

### macOS

```bash
npm run build:mac
```

**Output ใน `dist/`:**
- `Drake Focus Timer-1.0.0.dmg` - DMG installer
- `Drake Focus Timer-1.0.0-mac.zip` - Portable

**Note:** ต้อง build บน macOS เท่านั้น

### Linux

```bash
npm run build:linux
```

**Output ใน `dist/`:**
- `drake-pomodoro-1.0.0.AppImage` - Universal (recommended)
- `drake-pomodoro_1.0.0_amd64.deb` - Debian/Ubuntu

### Build All Platforms

```bash
npm run build:all
```

**Note:** Cross-platform build อาจต้อง setup เพิ่มเติม

## 🎨 Custom Icon (Optional)

ถ้าต้องการใช้ icon ของตัวเอง:

1. สร้างโฟลเดอร์ `build/` ใน root
2. ใส่ไฟล์ icon:
   - **Windows:** `build/icon.ico` (256x256 px)
   - **macOS:** `build/icon.icns` (512x512 px)
   - **Linux:** `build/icon.png` (512x512 px)

**Tools สำหรับสร้าง icon:**
- [icoconvert.com](https://icoconvert.com/) - สำหรับ .ico
- [cloudconvert.com](https://cloudconvert.com/) - สำหรับ .icns
- Photoshop, GIMP, หรือ Figma

## 📤 Distribution

### 1. GitHub Releases (แนะนำ)

```bash
# Create release
git tag v1.0.0
git push origin v1.0.0
```

จากนั้น upload ไฟล์จาก `dist/` ไปที่ GitHub Releases

### 2. Direct Download

Upload ไฟล์ไปที่:
- Google Drive
- Dropbox
- OneDrive
- Your website

### 3. Auto-Update (Advanced)

ติดตั้ง electron-updater:

```bash
npm install electron-updater
```

แก้ไข `src/main/index.js`:

```javascript
import { autoUpdater } from 'electron-updater';

app.whenReady().then(() => {
  createWindow();
  autoUpdater.checkForUpdatesAndNotify();
});
```

Host updates บน GitHub Releases หรือ custom server

## 🔐 Code Signing (Production)

สำหรับ production release ควร code sign:

### Windows

```bash
# ต้องมี Code Signing Certificate
set CSC_LINK=path/to/certificate.pfx
set CSC_KEY_PASSWORD=your_password
npm run build:win
```

### macOS

```bash
# ต้องมี Apple Developer Account
export APPLE_ID=your@email.com
export APPLE_ID_PASSWORD=app-specific-password
npm run build:mac
```

## 📊 Build Configuration

ดู config ใน [package.json](package.json) ส่วน `"build"`:

```json
{
  "build": {
    "appId": "com.drake.pomodoro",
    "productName": "Drake Focus Timer",
    "win": {...},
    "mac": {...},
    "linux": {...}
  }
}
```

แก้ไข `author`, `productName`, `appId` ตามต้องการ

## 🐛 Troubleshooting

### Build ล้มเหลว

```bash
# ลบ cache และ rebuild
rm -rf node_modules out dist
npm install
npm run build:win
```

### Icon ไม่แสดง

- ตรวจสอบว่าไฟล์ icon อยู่ใน `build/` folder
- ตรวจสอบขนาดและ format ให้ถูกต้อง

### Installer ใหญ่เกินไป

- Normal size: 150-200 MB (รวม Electron + Chromium)
- ใช้ `asar` packing (enabled by default)
- ไม่สามารถลดขนาดได้มากกว่านี้ (ลักษณะของ Electron)

## 📚 Resources

- [electron-builder docs](https://www.electron.build/)
- [Electron docs](https://www.electronjs.org/)
- [electron-vite docs](https://electron-vite.org/)

## 🎯 Quick Reference

```bash
# Development
npm run dev              # Run in development mode

# Building
npm run build            # Build code only
npm run build:win        # Build Windows installer
npm run build:mac        # Build macOS installer
npm run build:linux      # Build Linux installer
npm run build:all        # Build all platforms

# Preview
npm run preview          # Preview built app
```

---

Made with ❤️ using Electron + React + Vite
