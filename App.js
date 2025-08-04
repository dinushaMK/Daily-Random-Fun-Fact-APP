import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TabNavigator from './navigation/TabNavigator';
import WelcomeScreen from './screens/WelcomeScreen';
import { ThemeProvider } from './utils/ThemeContext';

export default function App() {
  const [isFirstLaunch, setIsFirstLaunch] = useState(null);
  const [forceReloadKey, setForceReloadKey] = useState('0');

  useEffect(() => {
    checkFirstLaunch();
    
    // Set up a listener to detect changes to the _forceReload key
    const checkForReload = async () => {
      const reloadFlag = await AsyncStorage.getItem('_forceReload');
      if (reloadFlag) {
        setForceReloadKey(reloadFlag);
        checkFirstLaunch();
        // Clear the flag
        await AsyncStorage.removeItem('_forceReload');
      }
    };
    
    const interval = setInterval(checkForReload, 1000);
    return () => clearInterval(interval);
  }, []);

  const checkFirstLaunch = async () => {
    const userName = await AsyncStorage.getItem('userName');
    setIsFirstLaunch(!userName);
  };

  if (isFirstLaunch === null) return null;

  return (
    <ThemeProvider>
      <NavigationContainer key={forceReloadKey}>
        {isFirstLaunch ? <WelcomeScreen setIsFirstLaunch={setIsFirstLaunch} /> : <TabNavigator />}
      </NavigationContainer>
    </ThemeProvider>
  );
}