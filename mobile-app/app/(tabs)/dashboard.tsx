import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Barangay Kalunasan</Text>
        <Text style={styles.headerGreeting}>Good day, Resident</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.billCard}>
          <View style={styles.billCardHeader}>
            <Text style={styles.billCardTitle}>Current Water Bill</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Unpaid</Text>
            </View>
          </View>
          <Text style={styles.billingMonth}>January 2026</Text>
          <Text style={styles.amountDue}>₱450.00</Text>
          <Text style={styles.dueDate}>Due: February 15, 2026</Text>
          <TouchableOpacity style={styles.payButton}>
            <Text style={styles.payButtonText}>Pay Now</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionCard}>
            <View style={styles.actionIconContainer}>
              <Text style={styles.actionIcon}>📄</Text>
            </View>
            <Text style={styles.actionText}>View Bills</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <View style={styles.actionIconContainer}>
              <Text style={styles.actionIcon}>💧</Text>
            </View>
            <Text style={styles.actionText}>Water Schedule</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <View style={styles.actionIconContainer}>
              <Text style={styles.actionIcon}>⚠️</Text>
            </View>
            <Text style={styles.actionText}>Report Issue</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <View style={styles.actionIconContainer}>
              <Text style={styles.actionIcon}>🔔</Text>
            </View>
            <Text style={styles.actionText}>Notifications</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Service Announcements</Text>
        </View>

        <View style={styles.announcementCard}>
          <View style={styles.announcementHeader}>
            <Text style={styles.announcementDate}>February 5, 2026</Text>
          </View>
          <Text style={styles.announcementTitle}>Scheduled Water Interruption</Text>
          <Text style={styles.announcementText}>
            Water supply will be temporarily interrupted on February 10, 2026 from 8:00 AM to 4:00 PM 
            for pipeline maintenance and system upgrade. Please store enough water for your needs. 
            We apologize for any inconvenience.
          </Text>
        </View>

        <View style={styles.announcementCard}>
          <View style={styles.announcementHeader}>
            <Text style={styles.announcementDate}>January 28, 2026</Text>
          </View>
          <Text style={styles.announcementTitle}>Payment Deadline Reminder</Text>
          <Text style={styles.announcementText}>
            Please settle your water bills on or before the 15th of each month to avoid disconnection. 
            Payment can be made at the Barangay Hall or through authorized payment centers.
          </Text>
        </View>
      </View>
    </ScrollView>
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
  headerGreeting: {
    fontSize: 16,
    color: '#e0f2ff',
  },
  content: {
    padding: 20,
  },
  billCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 25,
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
    marginBottom: 15,
  },
  billCardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  statusBadge: {
    backgroundColor: '#ff6b6b',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  billingMonth: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  amountDue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e6091',
    marginBottom: 5,
  },
  dueDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  payButton: {
    backgroundColor: '#2c7a9f',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionHeader: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  actionCard: {
    backgroundColor: '#fff',
    width: '48%',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIconContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#e0f2ff',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionIcon: {
    fontSize: 28,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  announcementCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#2c7a9f',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  announcementHeader: {
    marginBottom: 8,
  },
  announcementDate: {
    fontSize: 12,
    color: '#999',
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  announcementText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});