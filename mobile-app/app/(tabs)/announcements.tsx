import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

type AnnouncementCategory = 'all' | 'schedule' | 'interruption' | 'maintenance' | 'advisory';

interface Announcement {
  id: string;
  title: string;
  category: AnnouncementCategory;
  date: string;
  content: string;
  priority: 'high' | 'normal' | 'low';
}

export default function AnnouncementsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<AnnouncementCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const announcements: Announcement[] = [
    {
      id: '1',
      title: 'Scheduled Water Interruption - Feb 10, 2026',
      category: 'interruption',
      date: 'February 5, 2026',
      content: 'Water supply will be temporarily interrupted on February 10, 2026 from 8:00 AM to 4:00 PM for pipeline maintenance and system upgrade in Zone 3 and Zone 4. Please store enough water for your needs. Normal water supply will resume by 5:00 PM. We apologize for any inconvenience this may cause.',
      priority: 'high',
    },
    {
      id: '2',
      title: 'Water Distribution Schedule - February 2026',
      category: 'schedule',
      date: 'February 1, 2026',
      content: 'Zone 1: Daily 6:00 AM - 12:00 PM\nZone 2: Daily 12:00 PM - 6:00 PM\nZone 3: Daily 6:00 PM - 12:00 AM\nZone 4: Daily 12:00 AM - 6:00 AM\n\nPlease note that schedules may vary depending on water availability and weather conditions.',
      priority: 'normal',
    },
    {
      id: '3',
      title: 'Payment Deadline Reminder',
      category: 'advisory',
      date: 'January 28, 2026',
      content: 'This is to remind all consumers to settle your water bills on or before the 15th of each month to avoid disconnection and additional charges. Payment can be made at the Barangay Hall (Mon-Fri, 8AM-5PM) or through authorized payment centers. For concerns, please contact the Barangay Water Office.',
      priority: 'normal',
    },
    {
      id: '4',
      title: 'Preventive Maintenance - Zone 2 Water Tank',
      category: 'maintenance',
      date: 'January 20, 2026',
      content: 'The water tank serving Zone 2 will undergo cleaning and preventive maintenance on January 25, 2026. Water supply to Zone 2 may experience low pressure from 7:00 AM to 2:00 PM. We recommend storing water in advance. Thank you for your patience and cooperation.',
      priority: 'normal',
    },
    {
      id: '5',
      title: 'New Payment Center Now Available',
      category: 'advisory',
      date: 'January 15, 2026',
      content: 'We are pleased to announce that water bill payments can now be made at ABC Bayad Center located at Purok 5, Kalunasan. This additional payment option is available from Monday to Saturday, 9:00 AM to 6:00 PM. This is in addition to our existing payment channels at the Barangay Hall.',
      priority: 'low',
    },
    {
      id: '6',
      title: 'Water Conservation Advisory',
      category: 'advisory',
      date: 'January 10, 2026',
      content: 'Due to the current dry season, we encourage all residents to practice water conservation. Simple measures include fixing leaks immediately, using water-saving fixtures, and reusing water when possible. Together, we can ensure sustainable water supply for our community.',
      priority: 'normal',
    },
  ];

  const categories = [
    { key: 'all' as AnnouncementCategory, label: 'All' },
    { key: 'schedule' as AnnouncementCategory, label: 'Schedule' },
    { key: 'interruption' as AnnouncementCategory, label: 'Interruption' },
    { key: 'maintenance' as AnnouncementCategory, label: 'Maintenance' },
    { key: 'advisory' as AnnouncementCategory, label: 'Advisory' },
  ];

  const filteredAnnouncements = selectedCategory === 'all'
    ? announcements
    : announcements.filter(a => a.category === selectedCategory);

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case 'high':
        return '#f44336';
      case 'normal':
        return '#2c7a9f';
      case 'low':
        return '#4caf50';
      default:
        return '#999';
    }
  };

  const getCategoryIcon = (category: AnnouncementCategory): string => {
    switch (category) {
      case 'schedule':
        return '📅';
      case 'interruption':
        return '⚠️';
      case 'maintenance':
        return '🔧';
      case 'advisory':
        return 'ℹ️';
      default:
        return '📢';
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Announcements</Text>
        <Text style={styles.headerSubtitle}>Latest updates and service notices</Text>
      </View>

      <View style={styles.categoryScrollContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.key}
              style={[
                styles.categoryChip,
                selectedCategory === category.key && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category.key)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  selectedCategory === category.key && styles.categoryChipTextActive,
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {filteredAnnouncements.length > 0 ? (
          filteredAnnouncements.map((announcement) => (
            <TouchableOpacity
              key={announcement.id}
              style={styles.announcementCard}
              onPress={() => toggleExpand(announcement.id)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.priorityIndicator,
                  { backgroundColor: getPriorityColor(announcement.priority) },
                ]}
              />
              
              <View style={styles.announcementContent}>
                <View style={styles.announcementHeader}>
                  <Text style={styles.categoryIcon}>
                    {getCategoryIcon(announcement.category)}
                  </Text>
                  <View style={styles.announcementHeaderText}>
                    <Text style={styles.announcementTitle}>{announcement.title}</Text>
                    <Text style={styles.announcementDate}>{announcement.date}</Text>
                  </View>
                </View>

                <Text
                  style={styles.announcementText}
                  numberOfLines={expandedId === announcement.id ? undefined : 2}
                >
                  {announcement.content}
                </Text>

                <TouchableOpacity style={styles.readMoreButton}>
                  <Text style={styles.readMoreText}>
                    {expandedId === announcement.id ? 'Show less' : 'Read more'}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>📭</Text>
            <Text style={styles.emptyStateText}>No announcements in this category</Text>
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
  categoryScrollContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingVertical: 12,
  },
  categoryContainer: {
    paddingHorizontal: 20,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: '#1e6091',
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666',
  },
  categoryChipTextActive: {
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 20,
  },
  announcementCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  priorityIndicator: {
    width: 4,
  },
  announcementContent: {
    flex: 1,
    padding: 16,
  },
  announcementHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  categoryIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  announcementHeaderText: {
    flex: 1,
  },
  announcementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
    lineHeight: 22,
  },
  announcementDate: {
    fontSize: 12,
    color: '#999',
  },
  announcementText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },
  readMoreButton: {
    alignSelf: 'flex-start',
  },
  readMoreText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c7a9f',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#999',
  },
});