export interface Transaction {
  id: string;
  type: 'sent' | 'received' | 'deposit';
  amount: number;
  description: string;
  recipient?: string;
  timestamp: string;
  status: 'pending' | 'completed' | 'failed';
  note?: string;
  stripePaymentId?: string;
  firebaseTransactionId?: string;
}