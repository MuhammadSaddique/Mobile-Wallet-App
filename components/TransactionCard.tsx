import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ArrowUpRight, ArrowDownLeft, Plus } from 'lucide-react-native';
import { Transaction } from '@/types/Transaction';

interface TransactionCardProps {
  transaction: Transaction;
  detailed?: boolean;
}

export const TransactionCard: React.FC<TransactionCardProps> = ({ transaction, detailed = false }) => {
  const getTransactionIcon = () => {
    switch (transaction.type) {
      case 'sent':
        return <ArrowUpRight size={20} color="#EF4444" />;
      case 'received':
        return <ArrowDownLeft size={20} color="#10B981" />;
      case 'deposit':
        return <Plus size={20} color="#2563EB" />;
      default:
        return <ArrowUpRight size={20} color="#6B7280" />;
    }
  };

  const getTransactionColor = () => {
    switch (transaction.type) {
      case 'sent':
        return '#EF4444';
      case 'received':
        return '#10B981';
      case 'deposit':
        return '#2563EB';
      default:
        return '#6B7280';
    }
  };

  const formatAmount = (amount: number, type: string) => {
    const prefix = type === 'sent' ? '-' : '+';
    return `${prefix}$${amount.toFixed(2)}`;
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    if (detailed) {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.iconContainer}>
        {getTransactionIcon()}
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title}>{transaction.description}</Text>
        <Text style={styles.subtitle}>
          {transaction.recipient || 'Internal Transfer'}
        </Text>
        {detailed && transaction.note && (
          <Text style={styles.note}>{transaction.note}</Text>
        )}
        <Text style={styles.timestamp}>{formatDate(transaction.timestamp)}</Text>
      </View>
      
      <View style={styles.amountContainer}>
        <Text style={[styles.amount, { color: getTransactionColor() }]}>
          {formatAmount(transaction.amount, transaction.type)}
        </Text>
        <View style={[styles.statusBadge, { backgroundColor: `${getTransactionColor()}20` }]}>
          <Text style={[styles.statusText, { color: getTransactionColor() }]}>
            {transaction.status}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  note: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
    fontStyle: 'italic',
  },
  timestamp: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
});