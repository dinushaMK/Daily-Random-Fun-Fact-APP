import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configure how notifications behave when the app is in foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export const requestNotificationPermissions = async () => {
  const settings = await Notifications.getPermissionsAsync();
  if (!settings.granted) {
    await Notifications.requestPermissionsAsync();
  }
};
//schedule daily notification
export const scheduleDailyNotification = async (hour = 9, minute = 0) => {
  await Notifications.cancelAllScheduledNotificationsAsync(); // Cancel any existing

  await Notifications.scheduleNotificationAsync({ 
    content: {
      title: '📚 Daily Fact Time!',
      body: 'Check out your new fact for the day!',
      sound: true,
    },
    trigger: {
      hour: hour, 
      minute: minute,
      repeats: true,
    },
  });
};
//cancel daily notification
export const cancelDailyNotification = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};
