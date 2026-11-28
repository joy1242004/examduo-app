# ExamDuo – App Developer Intern Task (React Native / Expo)

1. **Home tab** – `src/screens/HomeScreen.tsx`, `src/components/CourseCard.tsx`, hard-coded data in `src/data/courses.ts`. Design tokens (colors, radii, spacing) live in `src/theme.ts`.
2. **Enroll** – opens `https://examduo.ai/cat/practice` in an in-app WebView (`src/screens/PracticeWebViewScreen.tsx`) with a back arrow and Android hardware-back support.
3. **Wi-Fi pop-up** – `src/hooks/useWifiStatus.ts` (NetInfo) + `src/components/WifiPopup.tsx`.

## Run
```bash
npm install
npx expo start          # dev (Expo Go / emulator)
```

## Build the APK (EAS, cloud)
```bash
npm i -g eas-cli
eas login
eas build -p android --profile preview   # outputs an installable .apk
```

## Build the APK (local)
```bash
npx expo prebuild -p android
cd android && ./gradlew assembleRelease
# APK: android/app/build/outputs/apk/release/app-release.apk
```
