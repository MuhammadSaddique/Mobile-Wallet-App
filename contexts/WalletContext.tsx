import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Transaction } from '@/types/Transaction';

interface WalletContextType {
  balance: number;
  transactions: Transaction[];
  isBalanceVisible: boolean;
  biometricsEnabled: boolean;
  notificationSettings: NotificationSettings;
  toggleBalanceVisibility: () => void;
  enableBiometrics: (enabled: boolean) => void;
  updateNotificationSettings: (settings: NotificationSettings) => Promise<void>;
  sendMoney: (recipient: string, amount: number, note?: string) => Promise<void>;
  addFunds: (amount: number) => Promise<void>;
  refreshBalance: () => Promise<void>;
  exportTransactions: () => Promise<string>;
  setSpendingLimit: (limit: number) => Promise<void>;
  freezeAccount: () => Promise<void>;
  unfreezeAccount: () => Promise<void>;
}

interface NotificationSettings {
  pushNotifications: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  transactionAlerts: boolean;
  securityAlerts: boolean;
  marketingEmails: boolean;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [balance, setBalance] = useState(1250.75);
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false,
    transactionAlerts: true,
    securityAlerts: true,
    marketingEmails: false,
  });
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'received',
      amount: 500.00,
      description: 'Payment from Alice',
      recipient: 'Alice Johnson',
      timestamp: new Date().toISOString(),
      status: 'completed',
    },
    {
      id: '2',
      type: 'sent',
      amount: 150.00,
      description: 'Dinner payment',
      recipient: 'Bob Smith',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      status: 'completed',
      note: 'Thanks for dinner!',
    },
    {
      id: '3',
      type: 'deposit',
      amount: 1000.00,
      description: 'Bank deposit',
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      status: 'completed',
    },
    {
      id: '4',
      type: 'sent',
      amount: 75.50,
      description: 'Coffee payment',
      recipient: 'Carol Davis',
      timestamp: new Date(Date.now() - 259200000).toISOString(),
      status: 'completed',
    },
    {
      id: '5',
      type: 'received',
      amount: 250.00,
      description: 'Freelance payment',
      recipient: 'Tech Corp',
      timestamp: new Date(Date.now() - 345600000).toISOString(),
      status: 'completed',
    },
  ]);

  const toggleBalanceVisibility = () => {
    setIsBalanceVisible(!isBalanceVisible);
  };

  const enableBiometrics = (enabled: boolean) => {
    setBiometricsEnabled(enabled);
    console.log('Biometrics', enabled ? 'enabled' : 'disabled');
  };

  const updateNotificationSettings = async (settings: NotificationSettings): Promise<void> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setNotificationSettings(settings);
    console.log('Notification settings updated:', settings);
  };

  const sendMoney = async (recipient: string, amount: number, note?: string): Promise<void> => {
    if (amount > balance) {
      throw new Error('Insufficient funds');
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'sent',
      amount,
      description: `Payment to ${recipient}`,
      recipient,
      timestamp: new Date().toISOString(),
      status: 'completed',
      note,
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setBalance(prev => prev - amount);

    // In a real app, this would integrate with Firebase and Stripe
    console.log('Money sent:', { recipient, amount, note });
  };

  const addFunds = async (amount: number): Promise<void> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'deposit',
      amount,
      description: 'Funds added',
      timestamp: new Date().toISOString(),
      status: 'completed',
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setBalance(prev => prev + amount);

    // In a real app, this would integrate with Stripe for deposits
    console.log('Funds added:', amount);
  };

  const refreshBalance = async (): Promise<void> => {
    // Simulate API call to refresh balance from Firebase
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Balance refreshed');
  };

  const exportTransactions = async (): Promise<string> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would generate and return a CSV or PDF file
    const csvData = transactions.map(t => 
      `${t.timestamp},${t.type},${t.amount},${t.description},${t.status}`
    ).join('\n');
    
    console.log('Transactions exported');
    return csvData;
  };

  const setSpendingLimit = async (limit: number): Promise<void> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log('Spending limit set to:', limit);
  };

  const freezeAccount = async (): Promise<void> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log('Account frozen');
  };

  const unfreezeAccount = async (): Promise<void> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log('Account unfrozen');
  };

  return (
    <WalletContext.Provider
      value={{
        balance,
        transactions,
        isBalanceVisible,
        biometricsEnabled,
        notificationSettings,
        toggleBalanceVisibility,
        enableBiometrics,
        updateNotificationSettings,
        sendMoney,
        addFunds,
        refreshBalance,
        exportTransactions,
        setSpendingLimit,
        freezeAccount,
        unfreezeAccount,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};