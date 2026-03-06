# Memory Match Game

A classic memory matching game built with React Native and Expo.

## Features
- 8x8 grid with 32 pairs to match
- 2 flips per turn
- Move counter
- Auto-detection of game completion
- Responsive design

## Getting Started

1. Install dependencies:
   ```
   cd memory-game
   npm install
   ```

2. Start the development server:
   ```
   npm start
   ```

3. Run on your device:
   - iOS: Press 'i' or scan QR code with Camera app
   - Android: Press 'a' or scan QR code with Expo Go app

## Building for App Store

### iOS (App Store)
1. Create an Expo account at expo.dev
2. Install EAS CLI: `npm install -g eas-cli`
3. Login: `eas login`
4. Configure build: `eas build:configure`
5. Build for iOS: `eas build --platform ios`
6. Submit to App Store: `eas submit --platform ios`

### Android (Google Play)
1. Build for Android: `eas build --platform android`
2. Submit to Google Play: `eas submit --platform android`

## Customization
- Change bundle identifier in app.json (ios.bundleIdentifier and android.package)
- Add your own icon and splash screen in the assets folder
- Modify colors and styling in App.js
