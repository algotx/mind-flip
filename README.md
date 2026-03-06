# 🧠 Mind Flip - Memory Match Game

<div align="center">

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A beautiful memory matching game with stunning animations and two game modes!

[Features](#-features) • [Getting Started](#-getting-started) • [Game Modes](#-game-modes) • [Building](#-building-for-app-stores)

</div>

---

## ✨ Features

- 🎮 **Two Game Modes**: Single player and multiplayer
- 🎯 **8x8 Grid**: 64 cards with 32 unique emoji pairs
- 💫 **Smooth Animations**: 3D flip effects and bounce animations
- 🎨 **Beautiful UI**: Gradient backgrounds and modern design
- 📱 **Responsive**: Works on all screen sizes
- 🏆 **Score Tracking**: Move counter for single player, score tracking for multiplayer
- ⚡ **Fast Performance**: Optimized animations with native driver

## 🎮 Game Modes

### 👤 Single Player
- Match all pairs in the fewest moves possible
- Track your progress with move counter
- Challenge yourself to beat your best score

### 👥 Two Players
- Take turns flipping cards
- Match a pair to earn a point and go again
- Miss a match and it's the other player's turn
- Player with most pairs wins!

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/algotx/mind-flip.git
   cd mind-flip
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - 📱 **iOS**: Press `i` or scan QR code with Camera app
   - 🤖 **Android**: Press `a` or scan QR code with Expo Go app
   - 🌐 **Web**: Press `w` or open http://localhost:8082

### 📱 Test on Phone (Without App Installation)

1. Make sure your phone and computer are on the same Wi-Fi network
2. Start the web server:
   ```bash
   npm run web
   ```
3. On your phone's browser, go to: `http://YOUR_COMPUTER_IP:8082`

## 📦 Building for App Stores

### 🍎 iOS (App Store)

1. Create an Expo account at [expo.dev](https://expo.dev)
2. Install EAS CLI:
   ```bash
   npm install -g eas-cli
   ```
3. Login to Expo:
   ```bash
   eas login
   ```
4. Configure build:
   ```bash
   eas build:configure
   ```
5. Build for iOS:
   ```bash
   eas build --platform ios
   ```
6. Submit to App Store:
   ```bash
   eas submit --platform ios
   ```

### 🤖 Android (Google Play)

1. Build for Android:
   ```bash
   eas build --platform android
   ```
2. Submit to Google Play:
   ```bash
   eas submit --platform android
   ```

## 🎨 Customization

- **Bundle Identifier**: Update in `app.json` (`ios.bundleIdentifier` and `android.package`)
- **App Icon**: Replace files in the `assets` folder
- **Colors & Styling**: Modify gradient colors and styles in `App.js`
- **Grid Size**: Change `GRID_SIZE` constant in `App.js`

## 🛠️ Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **Expo Linear Gradient** - Beautiful gradient effects
- **React Native Animated API** - Smooth animations

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**algotx**
- GitHub: [@algotx](https://github.com/algotx)
- Email: ukashasyed15@gmail.com

---

<div align="center">

Made with ❤️ and ☕

⭐ Star this repo if you like it!

</div>
