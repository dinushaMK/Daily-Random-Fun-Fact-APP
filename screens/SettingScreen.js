import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, TouchableOpacity, Switch, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { requestNotificationPermissions, scheduleDailyNotification, cancelDailyNotification } from '../utils/notifications';
import { useTheme, colors, darkShades } from '../utils/ThemeContext';
import DateTimePicker from '@react-native-community/datetimepicker';

{/* settings screen */}
const SettingsScreen = () => {
  const [userName, setUserName] = useState('');
  const [notification, setNotification] = useState(true);
  const { themeColor, changeTheme } = useTheme();
  const [notificationTime, setNotificationTime] = useState(new Date(new Date().setHours(9, 0, 0, 0)));
  const [showTimePicker, setShowTimePicker] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      const name = await AsyncStorage.getItem('userName');
      const notif = await AsyncStorage.getItem('notifications');
      const timeStr = await AsyncStorage.getItem('notificationTime');

      if (name) setUserName(name);
      if (notif) setNotification(JSON.parse(notif));
      if (timeStr) setNotificationTime(new Date(JSON.parse(timeStr)));

      await requestNotificationPermissions(); // Ask for permission on load
    };

    loadSettings();
  }, []);
{/* toggle notification */}
  const toggleNotification = async () => {
    const newValue = !notification;
    setNotification(newValue);
    await AsyncStorage.setItem('notifications', JSON.stringify(newValue));

    if (newValue) {
      await scheduleDailyNotification(notificationTime.getHours(), notificationTime.getMinutes());
    } else {
      await cancelDailyNotification();
    }
  };
{/* change theme color */}
  const handleColorChange = async (color) => {
    await changeTheme(color);
  };

  const handleTimeChange = async (event, selectedTime) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (selectedTime) {
      setNotificationTime(selectedTime);
      await AsyncStorage.setItem('notificationTime', JSON.stringify(selectedTime.toString()));
      if (notification) {
        await scheduleDailyNotification(selectedTime.getHours(), selectedTime.getMinutes());
      }
    }
  };

  const showTimepicker = () => {
    setShowTimePicker(true);
  };
{/* render settings screen */}

  return (
    <View style={[styles.container, { backgroundColor: colors[themeColor] }]}>
      <Text style={styles.title}>Hello, {userName}!</Text>
      
      <Text style={styles.sectionTitle}>Theme Settings</Text>
      <Text style={styles.subTitle}>Choose Theme Color:</Text>
      <View style={styles.colorRow}>
        {Object.keys(colors).map(color => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorBox, 
              { backgroundColor: colors[color] },
              color === themeColor && styles.selectedColor
            ]}
            onPress={() => handleColorChange(color)}
          />
        ))}
      </View>
      {/* notification settings */}
      <Text style={styles.sectionTitle}>Notification Settings</Text>
      <View style={styles.notificationRow}>
        <View style={styles.notificationTextContainer}>
          <Text style={styles.notificationTitle}>Daily Fact Notifications</Text>
          <Text style={styles.notificationSubtitle}>
            Get a new interesting fact every day at {notificationTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </Text>
        </View>
        <Switch
          value={notification}
          onValueChange={toggleNotification}
          trackColor={{ false: '#767577', true: darkShades[themeColor] }}
          thumbColor={notification ? colors[themeColor] : '#f4f3f4'}
        />
      </View>
      {/* change notification time */}
      {notification && (
        <TouchableOpacity style={styles.timeButton} onPress={showTimepicker}>
          <Text style={styles.timeButtonText}>Change Notification Time</Text>
        </TouchableOpacity>
      )}
      {/* time picker */}
      {showTimePicker && (
        <DateTimePicker
          value={notificationTime}
          mode="time"
          is24Hour={true}
          display="default"
          onChange={handleTimeChange}
        />
      )}
    </View>
  );
};
{/* styles for settings screen */}
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    justifyContent: 'flex-start' 
  },
  title: { 
    fontSize: 24, 
    marginBottom: 20, 
    marginTop: 20 
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10
  },
  subTitle: { 
    fontSize: 18,
    marginBottom: 5
  },
  colorRow: { 
    flexDirection: 'row', 
    marginVertical: 15 
  },
  colorBox: {
    width: 40, 
    height: 40, 
    marginHorizontal: 5,
    borderRadius: 6, 
    borderWidth: 1, 
    borderColor: '#000',
  },
  selectedColor: {
    borderWidth: 3,
    borderColor: '#000',
  },
  notificationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    padding: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 10
  },
  notificationTextContainer: {
    flex: 1,
    paddingRight: 10
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  notificationSubtitle: {
    fontSize: 14,
    color: '#555'
  },
  timeButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10
  },
  timeButtonText: {
    fontSize: 16,
    color: '#333'
  }
});

export default SettingsScreen;
