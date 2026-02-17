/**
 * Mobile App Configuration
 * 
 * @team Mobile Developer
 */

const AppConfig = {
  // App metadata
  name: 'Fluent English',
  version: '1.0.0',
  bundleId: 'com.fluentenglish.app',
  
  // Platform specific settings
  ios: {
    deploymentTarget: '13.0',
    permissions: {
      microphone: 'Required for pronunciation practice',
      notifications: 'For daily learning reminders'
    }
  },
  
  android: {
    minSdkVersion: 21,
    targetSdkVersion: 33,
    permissions: {
      RECORD_AUDIO: 'Required for speech recognition',
      POST_NOTIFICATIONS: 'For learning reminders'
    }
  },
  
  // Performance optimization
  performance: {
    enableHermes: true,
    ramBundle: true,
    inlineRequires: true
  },
  
  // Feature flags
  features: {
    voiceRecognition: true,
    pronunciationAssessment: true,
    offlineMode: true,
    darkMode: true
  }
};

module.exports = AppConfig;