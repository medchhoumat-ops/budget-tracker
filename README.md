<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Spendee Modern - Fintech Dashboard

A high-fidelity, pixel-perfect fintech dashboard featuring wallet management, spending analytics, and AI-powered financial insights. Now available as a native Android app!

View your app in AI Studio: https://ai.studio/apps/drive/194MZhQvmCjza4HH9whVh7pMrRGYwVVXl

## 📱 Android App

This app has been converted to a native Android app using Capacitor and is ready for Google Play Store publishing!

**Package Name:** `com.spendee.modern`  
**App Name:** Spendee Modern

### Build Android App

```bash
# 1. Install dependencies
npm install

# 2. Build web app and sync to Android
npm run build

# 3. Open in Android Studio
npm run android
```

**Build Options:**
- **🌐 Online (Easiest - No Installation!):** See [BUILD_ONLINE.md](./BUILD_ONLINE.md) ⭐⭐ **RECOMMENDED**
- **💻 Command Line (No Android Studio):** See [BUILD_WITHOUT_ANDROID_STUDIO.md](./BUILD_WITHOUT_ANDROID_STUDIO.md)
- **🛠️ With Android Studio:** See [ANDROID_BUILD.md](./ANDROID_BUILD.md)

## 🌐 Run Web Version Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   ```bash
   npm run dev
   ```

## 🚀 Available Scripts

- `npm run dev` - Start development server (web version)
- `npm run build` - Build web app and sync to Android
- `npm run android` - Open Android project in Android Studio
- `npm run preview` - Preview production build

## 📦 Tech Stack

- **Frontend:** React 19 with TypeScript
- **Routing:** React Router DOM (HashRouter for mobile compatibility)
- **Styling:** Tailwind CSS
- **Build Tool:** Vite
- **Mobile:** Capacitor (Android)
- **AI:** Google Gemini API for financial insights

## 📄 License

This project was created with AI Studio.
