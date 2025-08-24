// Notification Service
// This service handles push notifications using Expo Notifications

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export class NotificationService {
  // Request notification permissions
  static async requestPermissions(): Promise<boolean> {
    try {
      if (Platform.OS === 'web') {
        return true; // Web notifications handled differently
      }

      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      return finalStatus === 'granted';
    } catch (error) {
      console.error('Error requesting notification permissions:', error);
      return false;
    }
  }

  // Get push notification token
  static async getPushToken(): Promise<string | null> {
    try {
      if (Platform.OS === 'web') {
        return null; // Push tokens not available on web
      }

      const token = await Notifications.getExpoPushTokenAsync();
      return token.data;
    } catch (error) {
      console.error('Error getting push token:', error);
      return null;
    }
  }

  // Send local notification
  static async sendLocalNotification(title: string, body: string, data?: any): Promise<void> {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
        },
        trigger: null, // Send immediately
      });
    } catch (error) {
      console.error('Error sending local notification:', error);
    }
  }

  // Schedule notification
  static async scheduleNotification(
    title: string,
    body: string,
    trigger: Notifications.NotificationTriggerInput,
    data?: any
  ): Promise<string | null> {
    try {
      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
        },
        trigger,
      });

      return identifier;
    } catch (error) {
      console.error('Error scheduling notification:', error);
      return null;
    }
  }

  // Cancel notification
  static async cancelNotification(identifier: string): Promise<void> {
    try {
      await Notifications.cancelScheduledNotificationAsync(identifier);
    } catch (error) {
      console.error('Error canceling notification:', error);
    }
  }

  // Cancel all notifications
  static async cancelAllNotifications(): Promise<void> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Error canceling all notifications:', error);
    }
  }

  // Send transaction notification
  static async sendTransactionNotification(
    type: 'sent' | 'received' | 'deposit',
    amount: number,
    recipient?: string
  ): Promise<void> {
    let title = '';
    let body = '';

    switch (type) {
      case 'sent':
        title = 'Payment Sent';
        body = `You sent $${amount.toFixed(2)}${recipient ? ` to ${recipient}` : ''}`;
        break;
      case 'received':
        title = 'Payment Received';
        body = `You received $${amount.toFixed(2)}${recipient ? ` from ${recipient}` : ''}`;
        break;
      case 'deposit':
        title = 'Funds Added';
        body = `$${amount.toFixed(2)} has been added to your wallet`;
        break;
    }

    await this.sendLocalNotification(title, body, { type, amount, recipient });
  }

  // Send security notification
  static async sendSecurityNotification(message: string): Promise<void> {
    await this.sendLocalNotification('Security Alert', message, { type: 'security' });
  }

  // Add notification listener
  static addNotificationListener(
    callback: (notification: Notifications.Notification) => void
  ): Notifications.Subscription {
    return Notifications.addNotificationReceivedListener(callback);
  }

  // Add notification response listener
  static addNotificationResponseListener(
    callback: (response: Notifications.NotificationResponse) => void
  ): Notifications.Subscription {
    return Notifications.addNotificationResponseReceivedListener(callback);
  }

  // Remove notification listener
  static removeNotificationListener(subscription: Notifications.Subscription): void {
    subscription.remove();
  }
}