import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import HistoryScreen from '../screens/HistoryScreen';
import SettingScreen from '../screens/SettingScreen';
import AboutScreen from '../screens/AboutScreen';
import { useTheme, colors, darkShades } from '../utils/ThemeContext';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    const { themeColor } = useTheme();
    
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarLabelStyle: { fontSize: 12 },
                tabBarIconStyle: { display: 'none' },
                headerTitleStyle: { fontSize: 18 },
                tabBarActiveTintColor: '#ffffff',
                tabBarInactiveTintColor: '#f0f0f0',
                headerTitleAlign: 'center',
                tabBarStyle: {
                    height: 60,
                    paddingBottom: 10,
                    paddingTop: 10,
                    backgroundColor: darkShades[themeColor],
                },
                headerStyle: {
                    height: 60,
                    backgroundColor: darkShades[themeColor],
                },
                headerTintColor: '#ffffff',
            }}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Favorites" component={FavoritesScreen} />
            <Tab.Screen name="History" component={HistoryScreen} />
            <Tab.Screen name="Settings" component={SettingScreen} />
            <Tab.Screen name="About" component={AboutScreen} />
        </Tab.Navigator>
    );
}
