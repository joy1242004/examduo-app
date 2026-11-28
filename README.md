# ExamDuo – App Developer Intern Task

A React Native (Expo) Android app built for the ExamDuo App Developer Intern recruitment task.

## Download the APK

**[Download examduoapp.apk](https://drive.google.com/file/d/1QQ0XjzQXU4tpgn3TYvMYY9HwTfw_9QwH/view?usp=sharing)**

Install steps:
1. Open the link on your Android phone and download the file. Google Drive may say it can't scan the file for viruses. Tap **Download anyway**.
2. Open the downloaded APK. If Android asks, allow **Install from unknown sources** for your browser or file manager.
3. Tap **Install**, then open **ExamDuo**.

## Features

1. **Home tab UI** – Recreated from the provided Figma design using the Figma assets: auto-cycling hero cards, category chips, course cards, and the JEE selections section with year tabs and topper images. Course data is hard-coded, and the other tabs are placeholders.
2. **Enroll button** – Tapping **Enroll** on any course opens `https://examduo.ai/cat/practice` inside the app in a WebView (not an external browser). A back arrow returns to the home tab, and the Android back button first goes back within the page, then to Home. The screen also has a loading indicator, a reload button, and an error screen with retry.
3. **Wi-Fi pop-up** – When Wi-Fi is turned on or off, a pop-up shows **"Connected to Wi-Fi Network"** or **"Not Connected to Wi-Fi Network"**. It does not appear on app launch, only when the Wi-Fi state changes.

## Tech stack

- React Native with Expo, TypeScript
- React Navigation (bottom tabs and native stack)
- `react-native-webview` for the in-app browser
- `@react-native-community/netinfo` for Wi-Fi status

## Project structure

```
App.tsx                        App entry, navigation and Wi-Fi pop-up mounted here
src/
  components/
    CourseCard.tsx             Course card with Enroll button
    WifiPopup.tsx              Wi-Fi connected / not connected modal
  data/courses.ts              Hard-coded course and selection data
  hooks/useWifiStatus.ts       Listens for Wi-Fi on/off changes
  navigation/                  Tab and stack navigators, route types
  screens/
    HomeScreen.tsx             Home tab
    PracticeWebViewScreen.tsx  In-app WebView with back navigation
    PlaceholderScreen.tsx      Placeholder for the other tabs
  theme.ts                     Colors, spacing, radii, shadows
assets/                        Figma assets and app icons
```

## Run the project locally

```bash
npm install
npx expo start
```

Then press `a` to open it on an Android emulator, or scan the QR code with Expo Go on a phone.

## Build the APK

Cloud build with EAS:

```bash
npm i -g eas-cli
eas login
eas build -p android --profile preview
```

Local build (needs Android Studio and the Android SDK):

```bash
npx expo prebuild -p android
cd android
./gradlew assembleRelease
# APK: android/app/build/outputs/apk/release/app-release.apk
```
