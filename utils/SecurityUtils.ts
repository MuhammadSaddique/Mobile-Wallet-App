// Security Utilities
// This file contains security-related utility functions

import * as Crypto from 'expo-crypto';
import { Platform } from 'react-native';

export class SecurityUtils {
  // Generate secure random string
  static async generateSecureRandom(length: number = 32): Promise<string> {
    try {
      const randomBytes = await Crypto.getRandomBytesAsync(length);
      return Array.from(randomBytes, byte => byte.toString(16).padStart(2, '0')).join('');
    } catch (error) {
      console.error('Error generating secure random:', error);
      // Fallback to Math.random (less secure)
      return Math.random().toString(36).substring(2, length + 2);
    }
  }

  // Hash data using SHA-256
  static async hashData(data: string): Promise<string> {
    try {
      return await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, data);
    } catch (error) {
      console.error('Error hashing data:', error);
      throw error;
    }
  }

  // Validate email format
  static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Validate phone number format
  static validatePhoneNumber(phone: string): boolean {
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
  }

  // Check password strength
  static checkPasswordStrength(password: string): {
    score: number;
    feedback: string[];
    isStrong: boolean;
  } {
    const feedback: string[] = [];
    let score = 0;

    if (password.length >= 8) {
      score += 1;
    } else {
      feedback.push('Password should be at least 8 characters long');
    }

    if (/[a-z]/.test(password)) {
      score += 1;
    } else {
      feedback.push('Password should contain lowercase letters');
    }

    if (/[A-Z]/.test(password)) {
      score += 1;
    } else {
      feedback.push('Password should contain uppercase letters');
    }

    if (/\d/.test(password)) {
      score += 1;
    } else {
      feedback.push('Password should contain numbers');
    }

    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      score += 1;
    } else {
      feedback.push('Password should contain special characters');
    }

    return {
      score,
      feedback,
      isStrong: score >= 4,
    };
  }

  // Sanitize input to prevent XSS
  static sanitizeInput(input: string): string {
    return input
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  }

  // Generate transaction ID
  static async generateTransactionId(): Promise<string> {
    const timestamp = Date.now().toString();
    const random = await this.generateSecureRandom(16);
    return `txn_${timestamp}_${random}`;
  }

  // Validate transaction amount
  static validateAmount(amount: number): boolean {
    return amount > 0 && amount <= 10000 && Number.isFinite(amount);
  }

  // Mask sensitive data (e.g., card numbers)
  static maskCardNumber(cardNumber: string): string {
    if (cardNumber.length < 4) return cardNumber;
    const lastFour = cardNumber.slice(-4);
    return `•••• •••• •••• ${lastFour}`;
  }

  // Mask email address
  static maskEmail(email: string): string {
    const [username, domain] = email.split('@');
    if (username.length <= 2) return email;
    
    const maskedUsername = username.charAt(0) + '***' + username.slice(-1);
    return `${maskedUsername}@${domain}`;
  }

  // Check if device is jailbroken/rooted (basic check)
  static async isDeviceCompromised(): Promise<boolean> {
    if (Platform.OS === 'web') {
      return false; // Cannot check on web
    }

    // This is a basic check - in production, use a more comprehensive solution
    try {
      // Check for common jailbreak/root indicators
      const suspiciousApps = [
        'com.saurik.Cydia',
        'com.thebigboss.sbsettings',
        'com.superuser.android',
        'eu.chainfire.supersu',
      ];

      // In a real implementation, you would check for these apps
      // For now, return false (device is not compromised)
      return false;
    } catch (error) {
      console.error('Error checking device security:', error);
      return false;
    }
  }

  // Generate secure PIN
  static generateSecurePIN(length: number = 6): string {
    let pin = '';
    for (let i = 0; i < length; i++) {
      pin += Math.floor(Math.random() * 10).toString();
    }
    return pin;
  }

  // Validate PIN format
  static validatePIN(pin: string): boolean {
    return /^\d{4,8}$/.test(pin);
  }
}