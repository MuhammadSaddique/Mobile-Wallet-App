// Biometric Authentication Service
// This service handles biometric authentication using Expo LocalAuthentication

import * as LocalAuthentication from 'expo-local-authentication';
import { Platform } from 'react-native';

export class BiometricService {
  // Check if biometric authentication is available
  static async isAvailable(): Promise<boolean> {
    try {
      if (Platform.OS === 'web') {
        return false; // Biometrics not available on web
      }
      
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      
      return hasHardware && isEnrolled;
    } catch (error) {
      console.error('Error checking biometric availability:', error);
      return false;
    }
  }

  // Get available biometric types
  static async getSupportedTypes(): Promise<LocalAuthentication.AuthenticationType[]> {
    try {
      if (Platform.OS === 'web') {
        return [];
      }
      
      return await LocalAuthentication.supportedAuthenticationTypesAsync();
    } catch (error) {
      console.error('Error getting supported biometric types:', error);
      return [];
    }
  }

  // Authenticate using biometrics
  static async authenticate(reason: string = 'Authenticate to access your wallet'): Promise<boolean> {
    try {
      if (Platform.OS === 'web') {
        // Simulate biometric authentication on web
        return new Promise((resolve) => {
          setTimeout(() => resolve(true), 1000);
        });
      }
      
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: reason,
        cancelLabel: 'Cancel',
        fallbackLabel: 'Use Password',
        disableDeviceFallback: false,
      });

      return result.success;
    } catch (error) {
      console.error('Biometric authentication error:', error);
      return false;
    }
  }

  // Check if device has biometric hardware
  static async hasHardware(): Promise<boolean> {
    try {
      if (Platform.OS === 'web') {
        return false;
      }
      
      return await LocalAuthentication.hasHardwareAsync();
    } catch (error) {
      console.error('Error checking biometric hardware:', error);
      return false;
    }
  }

  // Check if user has enrolled biometrics
  static async isEnrolled(): Promise<boolean> {
    try {
      if (Platform.OS === 'web') {
        return false;
      }
      
      return await LocalAuthentication.isEnrolledAsync();
    } catch (error) {
      console.error('Error checking biometric enrollment:', error);
      return false;
    }
  }

  // Get security level
  static async getSecurityLevel(): Promise<LocalAuthentication.SecurityLevel> {
    try {
      if (Platform.OS === 'web') {
        return LocalAuthentication.SecurityLevel.NONE;
      }
      
      return await LocalAuthentication.getEnrolledLevelAsync();
    } catch (error) {
      console.error('Error getting security level:', error);
      return LocalAuthentication.SecurityLevel.NONE;
    }
  }
}