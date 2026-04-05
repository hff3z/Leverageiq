const config = {
  appId: 'com.leverageiq.app',
  appName: 'LeverageIQ',
  webDir: '.',
  bundledWebRuntime: false,
  android: {
    allowMixedContent: true,
    backgroundColor: '#09090f',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#09090f',
      androidSplashResourceName: 'splash',
      showSpinner: false,
    },
  },
};

module.exports = config;
