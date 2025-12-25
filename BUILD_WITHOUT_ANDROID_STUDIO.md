# Build Android App WITHOUT Android Studio

This guide shows you how to build your Spendee Modern app for Google Play **without installing Android Studio**.

## Prerequisites

### 1. Install Java JDK

**Check if you have Java:**
```bash
java -version
```

If not installed, download **Java JDK 11 or higher**:
- [Download from Oracle](https://www.oracle.com/java/technologies/downloads/)
- Or use [OpenJDK](https://adoptium.net/)

### 2. Install Android Command Line Tools (Lightweight)

**Option A: Download SDK Command Line Tools**
1. Go to: https://developer.android.com/studio#command-tools
2. Download "Command line tools only" for Windows
3. Extract to: `C:\Android\cmdline-tools`
4. Create folder structure: `C:\Android\cmdline-tools\latest\`
5. Move contents into the `latest` folder

**Option B: Use Existing SDK (if you have it)**
If you previously had Android Studio, the SDK might still be at:
`C:\Users\YourUsername\AppData\Local\Android\Sdk`

### 3. Set Environment Variables

**Add to System PATH:**
1. Press `Win + X` → System → Advanced system settings
2. Click "Environment Variables"
3. Under "System variables", click "New":
   - Variable name: `ANDROID_HOME`
   - Variable value: `C:\Android` (or your SDK location)
4. Edit "Path" variable, add:
   - `%ANDROID_HOME%\cmdline-tools\latest\bin`
   - `%ANDROID_HOME%\platform-tools`

**Or set temporarily in PowerShell:**
```powershell
$env:ANDROID_HOME = "C:\Android"
$env:PATH += ";$env:ANDROID_HOME\cmdline-tools\latest\bin;$env:ANDROID_HOME\platform-tools"
```

### 4. Install Required SDK Components

```bash
# Accept licenses
sdkmanager --licenses

# Install required components
sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0"
```

## Building Your App

### Step 1: Configure Signing

Create a keystore file (one-time setup):

```bash
# Navigate to your project
cd c:\Users\HP\Downloads\spendee-modern---fintech-dashboard

# Generate keystore
keytool -genkey -v -keystore spendee-release-key.keystore -alias spendee -keyalg RSA -keysize 2048 -validity 10000
```

**Important:** Remember your passwords! You'll need them for every build.

### Step 2: Configure Gradle Signing

Create file: `android/keystore.properties`

```properties
storePassword=YOUR_KEYSTORE_PASSWORD
keyPassword=YOUR_KEY_PASSWORD
keyAlias=spendee
storeFile=../spendee-release-key.keystore
```

**⚠️ IMPORTANT:** Add this to `.gitignore` to keep passwords secure!

### Step 3: Update build.gradle

Edit: `android/app/build.gradle`

Add this **before** the `android {` block:

```gradle
def keystorePropertiesFile = rootProject.file("keystore.properties")
def keystoreProperties = new Properties()
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}
```

Inside `android {` block, add:

```gradle
signingConfigs {
    release {
        keyAlias keystoreProperties['keyAlias']
        keyPassword keystoreProperties['keyPassword']
        storeFile file(keystoreProperties['storeFile'])
        storePassword keystoreProperties['storePassword']
    }
}

buildTypes {
    release {
        signingConfig signingConfigs.release
        minifyEnabled false
        proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
    }
}
```

### Step 4: Build the App

**For Google Play (AAB - Recommended):**
```bash
cd android
.\gradlew bundleRelease
```

**For Direct Install (APK):**
```bash
cd android
.\gradlew assembleRelease
```

**Output locations:**
- AAB: `android\app\build\outputs\bundle\release\app-release.aab`
- APK: `android\app\build\outputs\apk\release\app-release.apk`

### Step 5: Verify the Build

```bash
# Check if AAB was created
ls android\app\build\outputs\bundle\release\

# Check file size (should be several MB)
```

## Testing Without Android Studio

### Option 1: Install APK on Your Phone

1. **Enable Developer Options** on your Android phone:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
   - Go back → Developer Options → Enable "USB Debugging"

2. **Install via ADB:**
```bash
# Connect phone via USB
adb devices

# Install the APK
adb install android\app\build\outputs\apk\release\app-release.apk
```

### Option 2: Use Play Store Internal Testing

1. Build the AAB (not APK)
2. Upload to Google Play Console → Internal Testing
3. Add yourself as a tester
4. Install from Play Store link on your phone

## Updating Your App

When you make changes:

```bash
# 1. Build web app
npm run build

# 2. Sync to Android
npx cap sync android

# 3. Build new AAB (increment version first!)
cd android
.\gradlew bundleRelease
```

**Don't forget to update version in `android/app/build.gradle`:**
```gradle
versionCode 2  // Increment this
versionName "1.0.1"  // Update this
```

## Troubleshooting

### "ANDROID_HOME not set"
```bash
# Set it in current session
$env:ANDROID_HOME = "C:\Android"
```

### "SDK not found"
```bash
# Install SDK components
sdkmanager "platforms;android-34" "build-tools;34.0.0"
```

### "Gradle build failed"
```bash
# Clean and rebuild
cd android
.\gradlew clean
.\gradlew bundleRelease
```

### "Keystore not found"
- Verify the path in `keystore.properties`
- Make sure `storeFile` path is relative to `android/` folder

### Build is slow
- First build takes longer (downloads dependencies)
- Subsequent builds are faster
- Close other applications to free RAM

## Publishing to Google Play

Once you have your `app-release.aab`:

1. Go to [Google Play Console](https://play.google.com/console)
2. Create new app
3. Complete store listing (screenshots, description, icon)
4. Go to Release → Production → Create new release
5. Upload your AAB file
6. Fill in release notes
7. Review and publish

## Quick Reference Commands

```bash
# Build AAB for Play Store
cd android && .\gradlew bundleRelease

# Build APK for testing
cd android && .\gradlew assembleRelease

# Install APK on connected phone
adb install android\app\build\outputs\apk\release\app-release.apk

# Check connected devices
adb devices

# View app logs
adb logcat | Select-String "Capacitor"
```

## Advantages of This Method

✅ No Android Studio needed (saves 1GB+ disk space)
✅ Faster on low-spec laptops
✅ Works entirely from command line
✅ Same output as Android Studio
✅ Can be automated with scripts

## Need Help?

If you encounter issues:
1. Check Java version: `java -version`
2. Check Gradle version: `cd android && .\gradlew --version`
3. Check Android SDK: `sdkmanager --list`
4. View detailed error logs during build

---

**You're all set!** You can now build your Android app without Android Studio. 🚀
