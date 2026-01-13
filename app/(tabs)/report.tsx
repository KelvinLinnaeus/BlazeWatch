import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '@/contexts/ThemeContext';
import { reportsService } from '@/services/reportsService';
import { aiService } from '@/services/aiService';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { MediaPicker } from '@/components/MediaPicker';
import { LocationPicker } from '@/components/LocationPicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, Camera, Mic, Flame } from 'lucide-react-native';
import { SafeContainer } from '@/components/SafeContainer';

const reportSchema = z.object({
  description: z.string().min(10, 'Description must be at least 10 characters'),
  location: z.string().min(5, 'Please provide a location'),
  severity: z.enum(['low', 'medium', 'high', 'critical']),
});

type ReportForm = z.infer<typeof reportSchema>;

export default function ReportScreen() {
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [media, setMedia] = useState<string[]>([]);
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
    address: string;
  } | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  const form = useForm<ReportForm>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      description: '',
      location: '',
      severity: 'medium',
    },
  });

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission denied',
          'Location permission is required to report incidents'
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const address = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      const addressString = address[0]
        ? `${address[0].street || ''} ${address[0].city || ''} ${
            address[0].region || ''
          }`.trim()
        : 'Current Location';

      setCurrentLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        address: addressString,
      });

      form.setValue('location', addressString);
    } catch (error) {
      console.error('Error getting location:', error);
    }
  };

  const handleAIAnalysis = async () => {
    const description = form.getValues('description');
    if (!description.trim()) return;

    try {
      const analysis = await aiService.analyzeText(description);
      setAiSummary(analysis.summary);

      if (analysis.suggestedSeverity) {
        form.setValue('severity', analysis.suggestedSeverity);
      }
    } catch (error) {
      console.error('AI analysis error:', error);
    }
  };

  const onSubmit = async (data: ReportForm) => {
    setIsLoading(true);

    try {
      const reportData = {
        ...data,
        media,
        location: currentLocation,
        aiSummary,
        timestamp: new Date().toISOString(),
      };

      await reportsService.createReport(reportData);

      Alert.alert(
        'Report Submitted',
        'Your fire report has been submitted successfully. Emergency services have been notified.',
        [
          {
            text: 'OK',
            onPress: () => {
              form.reset();
              setMedia([]);
              setAiSummary(null);
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to submit report. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeContainer>
      <ScrollView  contentContainerStyle={{ paddingBottom: 40 }} style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Report Fire Emergency
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Provide details about the fire incident
          </Text>
        </View>

        <View style={[styles.form, { backgroundColor: colors.surface }]}>
          <Controller
            control={form.control}
            name="description"
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <Input
                placeholder="Describe what you see (e.g., smoke, flames, size)..."
                value={value}
                onChangeText={onChange}
                error={error?.message}
                multiline
                numberOfLines={4}
                style={styles.textArea}
              />
            )}
          />

          <Button
            title="Get AI Assistance"
            variant="outline"
            onPress={handleAIAnalysis}
            icon={<Mic size={16} color={colors.primary} />}
            style={styles.aiButton}
          />

          {aiSummary && (
            <View
              style={[
                styles.aiSummary,
                {
                  backgroundColor: colors.info + '20',
                  borderColor: colors.info,
                },
              ]}
            >
              <Text style={[styles.aiLabel, { color: colors.info }]}>
                AI Analysis:
              </Text>
              <Text style={[styles.aiText, { color: colors.text }]}>
                {aiSummary}
              </Text>
            </View>
          )}

          <LocationPicker
            currentLocation={currentLocation}
            onLocationSelect={(location) => {
              setCurrentLocation(location);
              form.setValue('location', location.address);
            }}
          />

          <Controller
            control={form.control}
            name="location"
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <Input
                placeholder="Location details"
                value={value}
                onChangeText={onChange}
                error={error?.message}
                icon={<MapPin size={20} color={colors.textSecondary} />}
              />
            )}
          />

          <View style={styles.severityContainer}>
            <Text style={[styles.label, { color: colors.text }]}>
              Severity Level
            </Text>
            <Controller
              control={form.control}
              name="severity"
              render={({ field: { onChange, value } }) => (
                <View style={styles.severityButtons}>
                  {[
                    { value: 'low', label: 'Low', color: colors.success },
                    { value: 'medium', label: 'Medium', color: colors.warning },
                    { value: 'high', label: 'High', color: colors.secondary },
                    {
                      value: 'critical',
                      label: 'Critical',
                      color: colors.error,
                    },
                  ].map((option) => (
                    <Button
                      key={option.value}
                      title={option.label}
                      variant={value === option.value ? 'primary' : 'outline'}
                      onPress={() => onChange(option.value)}
                      style={[
                        styles.severityButton,
                        value === option.value && {
                          backgroundColor: option.color,
                        },
                      ]}
                    />
                  ))}
                </View>
              )}
            />
          </View>

          <MediaPicker media={media} onMediaChange={setMedia} />

          <Button
            title="Submit Emergency Report"
            onPress={form.handleSubmit(onSubmit)}
            loading={isLoading}
            style={styles.submitButton}
            icon={<Flame size={20} color="white" />}
          />
        </View>
      </ScrollView>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 15,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    marginTop: 4,
  },
  form: {
    borderRadius: 16,
    padding: 20,
    gap: 16,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  aiButton: {
    marginTop: -8,
  },
  aiSummary: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  aiLabel: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 4,
  },
  aiText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  severityContainer: {
    marginTop: 8,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 12,
  },
  severityButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  severityButton: {
    width: '48%',
    marginBottom: 8,
  },
  submitButton: {
    marginTop: 24,
  },
});
