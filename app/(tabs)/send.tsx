import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Send, Users, CreditCard, QrCode, X, Check } from 'lucide-react-native';
import { useWallet } from '@/contexts/WalletContext';
import { useRouter } from 'expo-router';

export default function SendMoneyScreen() {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const { balance, sendMoney } = useWallet();
  const router = useRouter();

  const handleSend = async () => {
    if (!recipient || !amount) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const sendAmount = parseFloat(amount);
    if (sendAmount > balance) {
      Alert.alert('Insufficient Funds', 'You don\'t have enough balance for this transaction');
      return;
    }

    try {
      setShowConfirmation(true);
    } catch (error) {
      Alert.alert('Error', 'Failed to send money. Please try again.');
    }
  };

  const quickAmounts = ['10', '25', '50', '100'];

  const confirmSend = async () => {
    try {
      await sendMoney(recipient, parseFloat(amount), note);
      setShowConfirmation(false);
      Alert.alert('Success', 'Money sent successfully!');
      setRecipient('');
      setAmount('');
      setNote('');
    } catch (error) {
      Alert.alert('Error', 'Failed to send money. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#2563EB', '#1D4ED8']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Send Money</Text>
        <Text style={styles.headerSubtitle}>Send money to friends and family</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Balance Display */}
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceAmount}>${balance.toFixed(2)}</Text>
        </View>

        {/* Send Form */}
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Recipient</Text>
            <View style={styles.inputContainer}>
              <Users size={20} color="#6B7280" />
              <TextInput
                style={styles.input}
                placeholder="Enter email or phone number"
                value={recipient}
                onChangeText={setRecipient}
                keyboardType="email-address"
              />
              <TouchableOpacity onPress={() => setShowQRScanner(true)}>
                <QrCode size={20} color="#2563EB" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Amount</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.currencySymbol}>$</Text>
              <TextInput
                style={styles.input}
                placeholder="0.00"
                value={amount}
                onChangeText={setAmount}
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          {/* Quick Amount Buttons */}
          <View style={styles.quickAmountContainer}>
            <Text style={styles.quickAmountLabel}>Quick Amount</Text>
            <View style={styles.quickAmountButtons}>
              {quickAmounts.map((quickAmount) => (
                <TouchableOpacity
                  key={quickAmount}
                  style={[
                    styles.quickAmountButton,
                    amount === quickAmount && styles.quickAmountButtonActive
                  ]}
                  onPress={() => setAmount(quickAmount)}
                >
                  <Text style={[
                    styles.quickAmountButtonText,
                    amount === quickAmount && styles.quickAmountButtonTextActive
                  ]}>
                    ${quickAmount}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Note (Optional)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Add a note..."
              value={note}
              onChangeText={setNote}
              multiline
              numberOfLines={3}
            />
          </View>
        </View>

        {/* Send Button */}
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <LinearGradient
            colors={['#2563EB', '#1D4ED8']}
            style={styles.sendButtonGradient}
          >
            <Send size={20} color="#FFFFFF" />
            <Text style={styles.sendButtonText}>Send Money</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Recent Recipients */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Recipients</Text>
          <View style={styles.recentRecipients}>
            {['Alice Johnson', 'Bob Smith', 'Carol Davis'].map((name) => (
              <TouchableOpacity
                key={name}
                style={styles.recentRecipient}
                onPress={() => setRecipient(name)}
              >
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarText}>{name.charAt(0)}</Text>
                </View>
                <Text style={styles.recipientName}>{name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* QR Scanner Modal */}
      <Modal visible={showQRScanner} animationType="slide" presentationStyle="fullScreen">
        <View style={styles.qrContainer}>
          <View style={styles.qrHeader}>
            <TouchableOpacity onPress={() => setShowQRScanner(false)}>
              <X size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.qrTitle}>Scan QR Code</Text>
            <View style={{ width: 24 }} />
          </View>
          
          <View style={styles.qrScanner}>
            <Text style={styles.qrText}>Point camera at QR code</Text>
            <TouchableOpacity 
              style={styles.qrButton}
              onPress={() => {
                setRecipient('scanned@example.com');
                setShowQRScanner(false);
              }}
            >
              <Text style={styles.qrButtonText}>Simulate Scan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Confirmation Modal */}
      <Modal visible={showConfirmation} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.confirmationContainer}>
          <View style={styles.confirmationHeader}>
            <TouchableOpacity onPress={() => setShowConfirmation(false)}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
            <Text style={styles.confirmationTitle}>Confirm Payment</Text>
            <View style={{ width: 24 }} />
          </View>
          
          <View style={styles.confirmationContent}>
            <View style={styles.confirmationCard}>
              <Text style={styles.confirmationAmount}>${amount}</Text>
              <Text style={styles.confirmationRecipient}>to {recipient}</Text>
              {note && <Text style={styles.confirmationNote}>"{note}"</Text>}
            </View>
            
            <View style={styles.confirmationDetails}>
              <View style={styles.confirmationRow}>
                <Text style={styles.confirmationLabel}>Amount</Text>
                <Text style={styles.confirmationValue}>${amount}</Text>
              </View>
              <View style={styles.confirmationRow}>
                <Text style={styles.confirmationLabel}>Fee</Text>
                <Text style={styles.confirmationValue}>$0.00</Text>
              </View>
              <View style={[styles.confirmationRow, styles.confirmationTotal]}>
                <Text style={styles.confirmationTotalLabel}>Total</Text>
                <Text style={styles.confirmationTotalValue}>${amount}</Text>
              </View>
            </View>
            
            <TouchableOpacity style={styles.confirmButton} onPress={confirmSend}>
              <LinearGradient
                colors={['#2563EB', '#1D4ED8']}
                style={styles.confirmButtonGradient}
              >
                <Check size={20} color="#FFFFFF" />
                <Text style={styles.confirmButtonText}>Confirm & Send</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.8,
    textAlign: 'center',
    marginTop: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  balanceContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginTop: -20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  balanceAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginTop: 4,
  },
  formContainer: {
    marginTop: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  textArea: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    textAlignVertical: 'top',
    minHeight: 80,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
  },
  quickAmountContainer: {
    marginBottom: 20,
  },
  quickAmountLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  quickAmountButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  quickAmountButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  quickAmountButtonActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  quickAmountButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  quickAmountButtonTextActive: {
    color: '#FFFFFF',
  },
  sendButton: {
    marginTop: 24,
    borderRadius: 12,
    overflow: 'hidden',
  },
  sendButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 8,
  },
  sendButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  section: {
    marginTop: 32,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  recentRecipients: {
    flexDirection: 'row',
    gap: 16,
  },
  recentRecipient: {
    alignItems: 'center',
    gap: 8,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  recipientName: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    maxWidth: 80,
  },
  qrContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  qrHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  qrTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  qrScanner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 40,
  },
  qrButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  qrButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmationContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  confirmationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  confirmationTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  confirmationContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  confirmationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  confirmationAmount: {
    fontSize: 48,
    fontWeight: '800',
    color: '#111827',
  },
  confirmationRecipient: {
    fontSize: 18,
    color: '#6B7280',
    marginTop: 8,
  },
  confirmationNote: {
    fontSize: 14,
    color: '#9CA3AF',
    fontStyle: 'italic',
    marginTop: 8,
  },
  confirmationDetails: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  confirmationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  confirmationLabel: {
    fontSize: 16,
    color: '#6B7280',
  },
  confirmationValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  confirmationTotal: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: 8,
    paddingTop: 16,
  },
  confirmationTotalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  confirmationTotalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  confirmButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  confirmButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 8,
  },
  confirmButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});