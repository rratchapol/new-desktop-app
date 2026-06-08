# 🐉 Drake Focus Timer

A beautiful Pomodoro timer desktop application with pixel dragon theme.

![Drake Focus Timer](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Electron](https://img.shields.io/badge/Electron-42.3.3-47848f.svg)
![React](https://img.shields.io/badge/React-18.3.1-61dafb.svg)

## ✨ Features

- 🎯 **Pomodoro Technique** - 25min focus, 5min short break, 15min long break
- 🐉 **Pixel Dragon** - Cute animated pixel art dragon companion
- 🌅 **Dynamic Themes** - Morning, Noon, Evening, Night themes (changes with cycles)
- 🎨 **Beautiful UI** - Pixel art landscape with animated clouds and scenery
- 🔊 **Sound Alerts** - Audio notification when timer completes
- ⏸️ **Timer Controls** - Play, Pause, Reset functionality
- 📊 **Progress Tracking** - Track completed focus cycles (up to 4)
- 🖥️ **Desktop App** - Native Windows, macOS, and Linux support

## 🚀 Quick Start

### For Users

**Download the latest release:**

1. Go to [Releases](../../releases)
2. Download for your platform:
   - **Windows:** `Drake Focus Timer Setup 1.0.0.exe`
   - **macOS:** `Drake Focus Timer-1.0.0.dmg`
   - **Linux:** `drake-pomodoro-1.0.0.AppImage`
3. Install and run!

### For Developers

```bash
# Clone the repository
git clone https://github.com/yourusername/drake-pomodoro.git
cd drake-pomodoro

# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build:win     # Windows
npm run build:mac     # macOS
npm run build:linux   # Linux
```

See [BUILD.md](BUILD.md) for detailed build instructions.

## 🎮 How to Use

1. **Select Mode:**
   - **Focus** - 25 minutes of focused work
   - **Short** - 5 minutes break
   - **Long** - 15 minutes break

2. **Start Timer:** Click the Play button

3. **Track Progress:** Complete 4 focus cycles to unlock the long break

4. **Enjoy Themes:** Watch the scenery change as you progress through cycles

## 🛠️ Tech Stack

- **Electron** - Desktop framework
- **React** - UI library
- **Vite** - Build tool
- **electron-vite** - Electron + Vite integration
- **Lucide React** - Icons
- **Pure CSS** - Pixel art animations

## 📁 Project Structure

```
App-Desktop/
├── src/
│   ├── main/           # Electron main process
│   │   └── index.js
│   ├── preload/        # Preload scripts
│   │   └── index.js
│   └── renderer/       # React app
│       ├── App.jsx     # Main component
│       ├── main.jsx    # React entry
│       ├── styles.css  # Styles & animations
│       └── index.html
├── electron.vite.config.js
├── package.json
└── BUILD.md
```

## 🎨 Themes

The app features 4 beautiful themes that change based on completed cycles:

- 🌅 **Morning** - Fresh start (0 cycles)
- 🌞 **Noon** - Peak productivity (1 cycle)
- 🌇 **Evening** - Winding down (2 cycles)
- 🌙 **Night** - Rest time (3 cycles)

## ⚙️ Configuration

Default timer durations (in `App.jsx`):

```javascript
const MODES = {
  pomodoro: { minutes: 25 },  // Focus time
  short:    { minutes: 5 },   // Short break
  long:     { minutes: 15 }   // Long break
};
```

Modify these values to customize timer lengths.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by the Pomodoro Technique by Francesco Cirillo
- Pixel art design inspired by retro gaming aesthetics
- Built with ❤️ using modern web technologies

## 📧 Contact

Your Name - [@yourhandle](https://twitter.com/yourhandle)

Project Link: [https://github.com/yourusername/drake-pomodoro](https://github.com/yourusername/drake-pomodoro)

---

⭐ Star this repo if you find it helpful!
