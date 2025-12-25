import type { CapacitorConfig } from '@capacitor/core';

const config: CapacitorConfig = {
    appId: 'com.spendee.modern',
    appName: 'Spendee Modern',
    webDir: 'dist',
    server: {
        androidScheme: 'https'
    },
    plugins: {
        SplashScreen: {
            launchShowDuration: 2000,
            backgroundColor: '#F5F7FA',
            showSpinner: false,
            androidSpinnerStyle: 'small',
            spinnerColor: '#00D09C'
        },
        StatusBar: {
            style: 'light',
            backgroundColor: '#F5F7FA'
        }
    }
};

export default config;
