import { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/contexts/ThemeContext';
import { reportsService } from '@/services/reportsService';
import { ReportCard } from '@/components/ReportCard';
import { EmptyState } from '@/components/EmptyState';
import { FileText } from 'lucide-react-native';
import { SafeContainer } from '@/components/SafeContainer';

interface Report {
  id: string;
  description: string;
  location: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'submitted' | 'verified' | 'responded' | 'resolved';
  timestamp: string;
  media: string[];
}

export default function MyReportsScreen() {
  const { colors } = useTheme();
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const data = await reportsService.getUserReports();
      setReports(data);
    } catch (error) {
      console.error('Error loading reports:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderReport = ({ item }: { item: Report }) => (
    <ReportCard report={item} onPress={() => {}} />
  );

  return (
    <SafeContainer>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>My Reports</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Track your submitted fire reports
        </Text>
      </View>

      {reports.length === 0 && !isLoading ? (
        <EmptyState
          icon={<FileText size={60} color={colors.textSecondary} />}
          title="No Reports Yet"
          description="You haven't submitted any fire reports yet"
        />
      ) : (
        <FlatList
          data={reports}
          renderItem={renderReport}
          keyExtractor={(item) => item.id}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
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
    padding: 15,
    paddingTop: 0,
    gap: 12,
  },
});
