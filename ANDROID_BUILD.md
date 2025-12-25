# Android Build Guide for Spendee Modern

This guide will help you build and publish your Spendee Modern app to Google Play Store.

## Prerequisites

Before you begin, ensure you have:

1. **Android Studio** installed ([Download here](https://developer.android.com/studio))
2. **Java Development Kit (JDK)** 11 or higher
3. **Google Play Developer Account** ($25 one-time fee) - [Sign up here](https://play.google.com/console/signup)
4. **Node.js** and npm installed

## Project Structure

Your Android app is now located in the `android/` folder. The web app assets are in `dist/` and are automatically synced to the Android project.

## Building the App

### 1. Development Build (Testing)

To test your app on an emulator or physical device:

```bash
# Open the project in Android Studio
npm run android
# or
npx cap open android
```

Then click the "Run" button (green play icon) in Android Studio.

### 2. Production Build (For Google Play)

#### Step 1: Generate a Signing Key

You need a keystore file to sign your app. Run this command:

```bash
keytool -genkey -v -keystore spendee-release-key.keystore -alias spendee -keyalg RSA -keysize 2048 -validity 
```

**Important:** 
- Save this keystore file securely - you'll need it for all future updates
- Remember the passwords you set
- Store the keystore outside of your project directory

#### Step 2: Configure Signing in Android Studio

1. Open the project in Android Studio: `npm run android`
2. Go to **Build** → **Generate Signed Bundle / APK**
3. Select **Android App Bundle** (recommended for Play Store) or **APK**
4. Click **Next**
5. Click **Create new...** or **Choose existing...** to select your keystore
6. Enter your keystore password, key alias, and key password
7. Click **Next**
8. Select **release** build variant
9. Check both signature versions (V1 and V2)
10. Click **Finish**

The signed AAB/APK will be generated in:
- AAB: `android/app/release/app-release.aab`
- APK: `android/app/release/app-release.apk`

## App Configuration

### Package Name
- **Current:** `com.spendee.modern`
- **Location:** `android/app/build.gradle` (applicationId)

### App Version
- **Current:** 1.0.0
- **Location:** `android/app/build.gradle` (versionName and versionCode)

To update the version:
1. Open `android/app/build.gradle`
2. Update `versionCode` (integer, increment for each release)
3. Update `versionName` (string, e.g., "1.0.1")

### App Name
- **Current:** Spendee Modern
- **Location:** `android/app/src/main/res/values/strings.xml`

## Publishing to Google Play Store

### 1. Prepare Store Listing

You'll need:
- **App Icon** (512x512 PNG) - Use the generated icon in the resources folder
- **Feature Graphic** (1024x500 PNG)
- **Screenshots** (at least 2, recommended 4-8)
  - Phone: 16:9 or 9:16 aspect ratio
  - Minimum dimension: 320px
  - Maximum dimension: 3840px
- **App Description** (short and full)
- **Privacy Policy URL** (required if app collects user data)

### 2. Upload to Play Console

1. Go to [Google Play Console](https://play.google.com/console)
2. Click **Create app**
3. Fill in app details (name, language, type, category)
4. Complete the **Store listing** section:
   - Upload screenshots
   - Add app icon and feature graphic
   - Write description
5. Go to **Release** → **Production**
6. Click **Create new release**
7. Upload your AAB file (`app-release.aab`)
8. Add release notes
9. Review and roll out

### 3. Content Rating

1. Go to **Policy** → **App content**
2. Complete the content rating questionnaire
3. Submit for rating

### 4. Pricing & Distribution

1. Set your app as Free or Paid
2. Select countries for distribution
3. Accept the developer program policies

## Updating the App

When you make changes to your web app:

```bash
# 1. Build the web app
npm run build

# 2. Sync to Android
npx cap sync android

# 3. Open in Android Studio and build a new signed AAB
npm run android
```

Then upload the new AAB to Play Console as an update (remember to increment versionCode).

## Testing Before Release

### Internal Testing
1. In Play Console, go to **Release** → **Testing** → **Internal testing**
2. Create a release and upload your AAB
3. Add testers by email
4. Share the testing link with your testers

### Closed/Open Testing
- **Closed testing:** Test with a larger group before public release
- **Open testing:** Anyone can join and test your app

## Common Issues

### Build Fails
- Ensure Android SDK is properly installed
- Check that Gradle can download dependencies (internet connection)
- Try **Build** → **Clean Project** → **Rebuild Project**

### App Crashes on Launch
- Check Android Studio Logcat for error messages
- Ensure all Capacitor plugins are properly installed
- Verify the `dist` folder contains the built web app

### Signing Issues
- Verify keystore path and passwords are correct
- Ensure you're using the same keystore for updates

## Environment Variables

Your app uses the Gemini API. To configure:

1. Open `android/app/src/main/res/values/strings.xml`
2. Add your API key (or use build config for security)

**For production:** Consider using Android's BuildConfig or a secure key management solution.

## Resources

- [Capacitor Android Documentation](https://capacitorjs.com/docs/android)
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [Android App Bundle Guide](https://developer.android.com/guide/app-bundle)

## Support

If you encounter issues:
1. Check the Capacitor logs: `npx cap sync android --verbose`
2. Review Android Studio Logcat
3. Consult the Capacitor community forums

---

**Congratulations!** Your Spendee Modern app is ready for Google Play Store! 🎉
