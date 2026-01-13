import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Switch, Alert } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/Button';
import { SafeContainer } from '@/components/SafeContainer';
import { ArrowLeft, Shield, MapPin, Camera, Mic, Eye } from 'lucide-react-native';

interface PrivacySetting {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  enabled: boolean;
  critical?: boolean;
}

export default function PrivacyScreen() {
  const { colors } = useTheme();
  const [settings, setSettings] = useState<PrivacySetting[]>([
    {
      id: 'location_sharing',
      title: 'Location Sharing',
      description: 'Share your location for emergency reporting',
      icon: <MapPin size={20} color={colors.primary} />,
      enabled: true,
      critical: true,
    },
    {
      id: 'camera_access',
      title: 'Camera Access',
      description: 'Allow camera access for incident photos',
      icon: <Camera size={20} color={colors.secondary} />,
      enabled: true,
    },
    {
      id: 'microphone_access',
      title: 'Microphone Access',
      description: 'Allow microphone for voice reports',
      icon: <Mic size={20} color={colors.info} />,
      enabled: false,
    },
    {
      id: 'analytics',
      title: 'Usage Analytics',
      description: 'Help improve the app with anonymous usage data',
      icon: <Eye size={20} color={colors.textSecondary} />,
      enabled: true,
    },
  ]);

  const toggleSetting = (id: string) => {
    const setting = settings.find(s => s.id === id);
    
    if (setting?.critical && setting.enabled) {
      Alert.alert(
        'Critical Permission',
        'This permission is required for emergency reporting. Disabling it may affect app functionality.',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Disable', 
            style: 'destructive',
            onPress: () => updateSetting(id)
          },
        ]
      );
    } else {
      updateSetting(id);
    }
  };

  const updateSetting = (id: string) => {
    setSettings(prev => prev.map(setting => 
      setting.id === id ? { ...setting, enabled: !setting.enabled } : setting
    ));
  };

  const clearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your reports, settings, and cached data. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear Data', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Success', 'All data has been cleared');
          }
        },
      ]
    );
  };

  return (
    <SafeContainer>
      <View style={styles.container}>
        <View style={styles.header}>
          <Button
            title=""
            variant="ghost"
            onPress={() => router.back()}
            icon={<ArrowLeft size={24} color={colors.text} />}
            style={styles.backButton}
          />
          <Text style={[styles.title, { color: colors.text }]}>Privacy Settings</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={[styles.infoCard, { backgroundColor: colors.success + '20', borderColor: colors.success }]}>
            <Shield size={24} color={colors.success} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoTitle, { color: colors.text }]}>
                Your Privacy Matters
              </Text>
              <Text style={[styles.infoDescription, { color: colors.textSecondary }]}>
                We only collect data necessary for emergency reporting. Your location and personal information are never shared without your consent.
              </Text>
            </View>
          </View>

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Permissions
            </Text>
            
            {settings.map((setting) => (
              <View key={setting.id} style={[styles.settingItem, { borderBottomColor: colors.border }]}>
                <View style={styles.settingLeft}>
                  <View style={styles.settingIcon}>
                    {setting.icon}
                  </View>
                  <View style={styles.settingContent}>
                    <View style={styles.settingTitleRow}>
                      <Text style={[styles.settingTitle, { color: colors.text }]}>
                        {setting.title}
                      </Text>
                      {setting.critical && (
                        <View style={[styles.criticalBadge, { backgroundColor: colors.error + '20' }]}>
                          <Text style={[styles.criticalText, { color: colors.error }]}>
                            Required
                          </Text>
                        </View>
                      )}
                    </View>
                    <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                      {setting.description}
                    </Text>
                  </View>
                </View>
                <Switch
                  value={setting.enabled}
                  onValueChange={() => toggleSetting(setting.id)}
                  trackColor={{ false: colors.border, true: colors.primary + '40' }}
                  thumbColor={setting.enabled ? colors.primary : colors.textSecondary}
                />
              </View>
            ))}
          </View>

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Data Management
            </Text>
            
            <View style={[styles.dataItem, { borderBottomColor: colors.border }]}>
              <Text style={[styles.dataTitle, { color: colors.text }]}>
                Export My Data
              </Text>
              <Text style={[styles.dataDescription, { color: colors.textSecondary }]}>
                Download a copy of all your data
              </Text>
              <Button
                title="Export"
                variant="outline"
                size="small"
                onPress={() => Alert.alert('Coming Soon', 'Data export feature will be available soon')}
                style={styles.dataButton}
              />
            </View>

            <View style={[styles.dataItem, { borderBottomColor: colors.border }]}>
              <Text style={[styles.dataTitle, { color: colors.text }]}>
                Delete Account
              </Text>
              <Text style={[styles.dataDescription, { color: colors.textSecondary }]}>
                Permanently delete your account and all data
              </Text>
              <Button
                title="Delete"
                variant="outline"
                size="small"
                onPress={() => Alert.alert('Coming Soon', 'Account deletion feature will be available soon')}
                style={[styles.dataButton, { borderColor: colors.error }]}
                titleStyle={{ color: colors.error }}
              />
            </View>
          </View>

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Cache & Storage
            </Text>
            
            <View style={styles.storageInfo}>
              <Text style={[styles.storageText, { color: colors.textSecondary }]}>
                App data: 12.3 MB
              </Text>
              <Text style={[styles.storageText, { color: colors.textSecondary }]}>
                Media cache: 45.7 MB
              </Text>
              <Text style={[styles.storageText, { color: colors.textSecondary }]}>
                Total: 58.0 MB
              </Text>
            </View>

            <Button
              title="Clear All Data"
              variant="outline"
              onPress={clearData}
              style={[styles.clearButton, { borderColor: colors.error }]}
              titleStyle={{ color: colors.error }}
            />
          </View>
        </ScrollView>
      </View>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 16,
  },
  backButton: {
    paddingHorizontal: 0,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 0,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
    gap: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
  },
  section: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  settingTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    marginRight: 8,
  },
  criticalBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  criticalText: {
    fontSize: 10,
    fontFamily: 'Inter-SemiBold',
  },
  settingDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  dataItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  dataTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    marginBottom: 4,
  },
  dataDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    marginBottom: 12,
  },
  dataButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
  },
  storageInfo: {
    marginBottom: 16,
  },
  storageText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    marginBottom: 4,
  },
  clearButton: {
    marginTop: 8,
  },
});