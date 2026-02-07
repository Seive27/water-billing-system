import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

type BillStatus = 'paid' | 'unpaid' | 'overdue';

interface Bill {
  id: string;
  month: string;
  amount: number;
  dueDate: string;
  status: BillStatus;
  paymentDate?: string;
}

export default function BillsScreen() {
  const [activeTab, setActiveTab] = useState<'current' | 'history'>('current');

  const currentBill: Bill = {
    id: '2026-02',
    month: 'February 2026',
    amount: 450.00,
    dueDate: 'February 15, 2026',
    status: 'unpaid',
  };

  const billHistory: Bill[] = [
    {
      id: '2026-01',
      month: 'January 2026',
      amount: 425.00,
      dueDate: 'January 15, 2026',
      status: 'paid',
      paymentDate: 'January 12, 2026',
    },
    {
      id: '2025-12',
      month: 'December 2025',
      amount: 480.00,
      dueDate: 'December 15, 2025',
      status: 'paid',
      paymentDate: 'December 14, 2025',
    },
    {
      id: '2025-11',
      month: 'November 2025',
      amount: 435.00,
      dueDate: 'November 15, 2025',
      status: 'paid',
      paymentDate: 'November 10, 2025',
    },
    {
      id: '2025-10',
      month: 'October 2025',
      amount: 460.00,
      dueDate: 'October 15, 2025',
      status: 'paid',
      paymentDate: 'October 13, 2025',
    },
  ];

  const getStatusColor = (status: BillStatus): string => {
    switch (status) {
      case 'paid':
        return '#4caf50';
      case 'unpaid':
        return '#ff9800';
      case 'overdue':
        return '#f44336';
      default:
        return '#999';
    }
  };

  const getStatusText = (status: BillStatus): string => {
    switch (status) {
      case 'paid':
        return 'Paid';
      case 'unpaid':
        return 'Unpaid';
      case 'overdue':
        return 'Overdue';
      default:
        return '';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Water Bills</Text>
        <Text style={styles.headerSubtitle}>Billing statements and payment history</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'current' && styles.activeTab]}
          onPress={() => setActiveTab('current')}
        >
          <Text style={[styles.tabText, activeTab === 'current' && styles.activeTabText]}>
            Current Bill
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'history' && styles.activeTab]}
          onPress={() => setActiveTab('history')}
        >
          <Text style={[styles.tabText, activeTab === 'history' && styles.activeTabText]}>
            Billing History
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {activeTab === 'current' ? (
          <View style={styles.currentBillSection}>
            <View style={styles.billCard}>
              <View style={styles.billCardHeader}>
                <Text style={styles.billMonth}>{currentBill.month}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(currentBill.status) }]}>
                  <Text style={styles.statusText}>{getStatusText(currentBill.status)}</Text>
                </View>
              </View>

              <View style={styles.amountSection}>
                <Text style={styles.amountLabel}>Amount Due</Text>
                <Text style={styles.amountValue}>₱{currentBill.amount.toFixed(2)}</Text>
              </View>

              <View style={styles.detailsSection}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Billing Period:</Text>
                  <Text style={styles.detailValue}>{currentBill.month}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Due Date:</Text>
                  <Text style={styles.detailValue}>{currentBill.dueDate}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Account Number:</Text>
                  <Text style={styles.detailValue}>KLN-2024-1234</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.payButton}>
                <Text style={styles.payButtonText}>Pay Now</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.viewDetailsButton}>
                <Text style={styles.viewDetailsButtonText}>View Bill Details</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>Payment Options</Text>
              <Text style={styles.infoText}>• Barangay Hall (Mon-Fri, 8AM-5PM)</Text>
              <Text style={styles.infoText}>• Authorized Payment Centers</Text>
              <Text style={styles.infoText}>• Online Banking (GCash, PayMaya)</Text>
            </View>
          </View>
        ) : (
          <View style={styles.historySection}>
            {billHistory.map((bill) => (
              <View key={bill.id} style={styles.historyCard}>
                <View style={styles.historyCardHeader}>
                  <Text style={styles.historyMonth}>{bill.month}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(bill.status) }]}>
                    <Text style={styles.statusText}>{getStatusText(bill.status)}</Text>
                  </View>
                </View>

                <View style={styles.historyDetails}>
                  <View style={styles.historyRow}>
                    <Text style={styles.historyLabel}>Amount:</Text>
                    <Text style={styles.historyValue}>₱{bill.amount.toFixed(2)}</Text>
                  </View>
                  {bill.paymentDate && (
                    <View style={styles.historyRow}>
                      <Text style={styles.historyLabel}>Paid on:</Text>
                      <Text style={styles.historyValue}>{bill.paymentDate}</Text>
                    </View>
                  )}
                </View>

                <TouchableOpacity style={styles.viewReceiptButton}>
                  <Text style={styles.viewReceiptButtonText}>View Receipt</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1e6091',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e0f2ff',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#1e6091',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#999',
  },
  activeTabText: {
    color: '#1e6091',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  currentBillSection: {
    padding: 20,
  },
  billCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  billCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  billMonth: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  amountSection: {
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    marginBottom: 20,
  },
  amountLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  amountValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1e6091',
  },
  detailsSection: {
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  payButton: {
    backgroundColor: '#2c7a9f',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  viewDetailsButton: {
    backgroundColor: 'transparent',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2c7a9f',
  },
  viewDetailsButtonText: {
    color: '#2c7a9f',
    fontSize: 15,
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#e3f2fd',
    borderRadius: 12,
    padding: 18,
    borderLeftWidth: 4,
    borderLeftColor: '#2c7a9f',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e6091',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
    lineHeight: 20,
  },
  historySection: {
    padding: 20,
  },
  historyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  historyCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  historyMonth: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  historyDetails: {
    marginBottom: 15,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  historyLabel: {
    fontSize: 14,
    color: '#666',
  },
  historyValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  viewReceiptButton: {
    backgroundColor: 'transparent',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  viewReceiptButtonText: {
    color: '#2c7a9f',
    fontSize: 14,
    fontWeight: '500',
  },
});