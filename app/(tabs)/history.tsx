import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

type Transaction = {
  id: string;
  amount: number;
  timestamp: string; // stored as ISO string
  description?: string;
};

const dummyData: Transaction[] = [
  {
    id: "1",
    amount: 25.5,
    timestamp: new Date().toISOString(),
    description: "Coffee Shop",
  },
  {
    id: "2",
    amount: 120.0,
    timestamp: new Date().toISOString(),
    description: "Grocery Store",
  },
  {
    id: "3",
    amount: 15.75,
    timestamp: new Date(
      new Date().setDate(new Date().getDate() - 5)
    ).toISOString(),
    description: "Taxi",
  },
  {
    id: "4",
    amount: 200.0,
    timestamp: new Date(
      new Date().setMonth(new Date().getMonth() - 1)
    ).toISOString(),
    description: "Electric Bill (Last Month)",
  },
];

export default function HistoryScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    // simulate fetching data
    setTransactions(dummyData);
  }, []);

  const monthlyTotal = transactions
    .filter(
      (t) =>
        new Date(t.timestamp).getMonth() === new Date().getMonth() &&
        new Date(t.timestamp).getFullYear() === new Date().getFullYear()
    )
    .reduce((sum, t) => sum + t.amount, 0)
    .toFixed(2);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Transaction History</Text>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>This Month’s Total:</Text>
        <Text style={styles.summaryAmount}>${monthlyTotal}</Text>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.transaction}>
            <Text style={styles.description}>
              {item.description || "Transaction"}
            </Text>
            <Text style={styles.amount}>${item.amount.toFixed(2)}</Text>
            <Text style={styles.date}>
              {new Date(item.timestamp).toLocaleDateString()}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No transactions yet</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    padding: 12,
    backgroundColor: "#f2f2f2",
    borderRadius: 8,
  },
  summaryText: {
    fontSize: 16,
    fontWeight: "600",
  },
  summaryAmount: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1e90ff",
  },
  transaction: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  description: {
    fontSize: 16,
    fontWeight: "500",
  },
  amount: {
    fontSize: 14,
    color: "#333",
  },
  date: {
    fontSize: 12,
    color: "#666",
  },
  empty: {
    textAlign: "center",
    marginTop: 32,
    fontSize: 16,
    color: "#666",
  },
});
