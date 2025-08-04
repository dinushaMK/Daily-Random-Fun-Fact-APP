import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Define color palette with matching darker shades
export const colors = {
  pink: '#ffe4e1',
  lightblue: '#add8e6',
  lightgreen: '#90ee90',
  white: '#ffffff',
};

// Darker shades for tabs and headers
export const darkShades = {
  pink: '#d8a0a6',
  lightblue: '#6698b0',
  lightgreen: '#50a050',
  white: '#d0d0d0',
};

// Create context
const ThemeContext = createContext();

// Provider component
export const ThemeProvider = ({ children }) => {
  const [themeColor, setThemeColor] = useState('white');

  useEffect(() => {
    // Load saved theme color
    const loadTheme = async () => {
      const savedColor = await AsyncStorage.getItem('bgColor');
      if (savedColor && colors[savedColor]) {
        setThemeColor(savedColor);
      }
    };
    loadTheme();
  }, []);

  const changeTheme = async (color) => {
    if (colors[color]) {
      setThemeColor(color);
      await AsyncStorage.setItem('bgColor', color);
    }
  };

  return (
    <ThemeContext.Provider value={{ themeColor, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use the theme
export const useTheme = () => useContext(ThemeContext); 