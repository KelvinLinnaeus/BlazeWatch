import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { MapPin, Clock, Image as ImageIcon } from 'lucide-react-native';

interface Report {
  id: string;
  description: string;
  location: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'submitted' | 'verified' | 'responded' | 'resolved';
  timestamp: string;
  media: string[];
}

interface ReportCardProps {
  report: Report;
  onPress: () => void;
}

export function ReportCard({ report, onPress }: ReportCardProps) {
  const { colors } = useTheme();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return colors.success;
      case 'medium': return colors.warning;
      case 'high': return colors.secondary;
      case 'critical': return colors.error;
      default: return colors.textSecondary;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted': return colors.info;
      case 'verified': return colors.warning;
      case 'responded': return colors.secondary;
      case 'resolved': return colors.success;
      default: return colors.textSecondary;
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.8}>
      
      <View style={styles.header}>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(report.status) + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(report.status) }]}>
            {report.status.toUpperCase()}
          </Text>
        </View>
        
        <View style={styles.severityContainer}>
          <View style={[styles.severityDot, { backgroundColor: getSeverityColor(report.severity) }]} />
          <Text style={[styles.severityText, { color: colors.textSecondary }]}>
            {report.severity.toUpperCase()}
          </Text>
        </View>
      </View>

      <Text style={[styles.description, { color: colors.text }]} numberOfLines={2}>
        {report.description}
      </Text>

      <View style={styles.footer}>
        <View style={styles.locationContainer}>
          <MapPin size={14} color={colors.textSecondary} />
          <Text style={[styles.location, { color: colors.textSecondary }]} numberOfLines={1}>
            {report.location}
          </Text>
        </View>
        
        <View style={styles.metadata}>
          {report.media.length > 0 && (
            <View style={styles.mediaIndicator}>
              <ImageIcon size={14} color={colors.textSecondary} />
              <Text style={[styles.mediaCount, { color: colors.textSecondary }]}>
                {report.media.length}
              </Text>
            </View>
          )}
          
          <View style={styles.timeContainer}>
            <Clock size={14} color={colors.textSecondary} />
            <Text style={[styles.time, { color: colors.textSecondary }]}>
              {formatTime(report.timestamp)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 11,
    fontFamily: 'Inter-SemiBold',
  },
  severityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  severityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  severityText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
    marginRight: 12,
  },
  location: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    flex: 1,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mediaIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mediaCount: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  time: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
  },
});