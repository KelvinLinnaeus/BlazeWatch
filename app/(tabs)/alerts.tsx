import { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/contexts/ThemeContext';
import { alertsService } from '@/services/alertsService';
import { AlertCard } from '@/components/AlertCard';
import { EmptyState } from '@/components/EmptyState';
import { Bell } from 'lucide-react-native';
import { SafeContainer } from '@/components/SafeContainer';

interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  distance: number;
  timestamp: string;
  status: 'active' | 'contained' | 'resolved';
}

export default function AlertsScreen() {
  const { colors } = useTheme();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      const data = await alertsService.getNearbyAlerts();
      setAlerts(data);
    } catch (error) {
      console.error('Error loading alerts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadAlerts();
    setRefreshing(false);
  };

  const renderAlert = ({ item }: { item: Alert }) => <AlertCard alert={item} />;

  return (
    <SafeContainer>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Emergency Alerts
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Fire incidents near your location
        </Text>
      </View>

      {alerts.length === 0 && !isLoading ? (
        <EmptyState
          icon={<Bell size={60} color={colors.textSecondary} />}
          title="No Alerts"
          description="There are no active fire alerts in your area"
        />
      ) : (
        <FlatList
          data={alerts}
          renderItem={renderAlert}
          keyExtractor={(item) => item.id}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
            />
          }
        />
      )}
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    padding: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    marginTop: 4,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 20,
    paddingTop: 0,
    gap: 12,
  },
});
