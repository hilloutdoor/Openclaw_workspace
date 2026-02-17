import React, { useState } from 'react';
import {
  NavigationContainer,
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { DefaultTheme as PaperDefaultTheme, DarkTheme as PaperDarkTheme } from 'react-native-paper';

// Screens
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import WordLearningScreen from './screens/WordLearningScreen';
import PhrasePracticeScreen from './screens/PhrasePracticeScreen';
import AIDialogScreen from './screens/AIDialogScreen';
import PronunciationAssessmentScreen from './screens/PronunciationAssessmentScreen';
import ProgressScreen from './screens/ProgressScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const CustomDefaultTheme = {
    ...NavigationDefaultTheme,
    colors: {
      ...NavigationDefaultTheme.colors,
      background: '#ffffff',
      text: '#333333'
    }
  };

  const CustomDarkTheme = {
    ...NavigationDarkTheme,
    colors: {
      ...NavigationDarkTheme.colors,
      background: '#333333',
      text: '#ffffff'
    }
  };

  const paperTheme = isDarkTheme ? PaperDarkTheme : PaperDefaultTheme;
  const navigationTheme = isDarkTheme ? CustomDarkTheme : CustomDefaultTheme;

  return (
    <PaperProvider theme={paperTheme}>
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="Register" 
            component={RegisterScreen} 
            options={{ title: 'Create Account' }}
          />
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'English Learning' }}
          />
          <Stack.Screen 
            name="Words" 
            component={WordLearningScreen} 
            options={{ title: 'Learn Words' }}
          />
          <Stack.Screen 
            name="Phrases" 
            component={PhrasePracticeScreen} 
            options={{ title: 'Practice Phrases' }}
          />
          <Stack.Screen 
            name="AIChat" 
            component={AIDialogScreen} 
            options={{ title: 'AI Conversation' }}
          />
          <Stack.Screen 
            name="Pronunciation" 
            component={PronunciationAssessmentScreen} 
            options={{ title: 'Pronunciation Check' }}
          />
          <Stack.Screen 
            name="Progress" 
            component={ProgressScreen} 
            options={{ title: 'Your Progress' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}