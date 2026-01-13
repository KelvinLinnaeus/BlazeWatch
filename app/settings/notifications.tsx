import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Switch } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useNotification } from '@/contexts/NotificationContext';
import { Button } from '@/components/Button';
import { SafeContainer } from '@/components/SafeContainer';
import { ArrowLeft, Bell, TriangleAlert as AlertTriangle, MapPin, Bot } from 'lucide-react-native';

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  enabled: boolean;
}

export default function NotificationsScreen() {
  const { colors } = useTheme();
  const { hasPermission, requestPermission } = useNotification();
  const [settings, setSettings] = useState<NotificationSetting[]>([
    {
      id: 'emergency_alerts',
      title: 'Emergency Alerts',
      description: 'Critical fire alerts in your area',
      icon: <AlertTriangle size={20} color={colors.error} />,
      enabled: true,
    },
    {
      id: 'nearby_incidents',
      title: 'Nearby Incidents',
      description: 'Fire reports within 10km of your location',
      icon: <MapPin size={20} color={colors.warning} />,
      enabled: true,
    },
    {
      id: 'report_updates',
      title: 'Report Updates',
      description: 'Status updates on your submitted reports',
      icon: <Bell size={20} color={colors.info} />,
      enabled: true,
    },
    {
      id: 'ai_suggestions',
      title: 'AI Suggestions',
      description: 'Smart recommendations and tips',
      icon: <Bot size={20} color={colors.primary} />,
      enabled: false,
    },
  ]);

  const toggleSetting = (id: string) => {
    setSettings(prev => prev.map(setting => 
      setting.id === id ? { ...setting, enabled: !setting.enabled } : setting
    ));
  };

  const handlePermissionRequest = async () => {
    const granted = await requestPermission();
    if (granted) {
      // Update UI or show success message
    }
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
          <Text style={[styles.title, { color: colors.text }]}>Notifications</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {!hasPermission && (
            <View style={[styles.permissionCard, { backgroundColor: colors.warning + '20', borderColor: colors.warning }]}>
              <Bell size={24} color={colors.warning} />
              <View style={styles.permissionContent}>
                <Text style={[styles.permissionTitle, { color: colors.text }]}>
                  Enable Notifications
                </Text>
                <Text style={[styles.permissionDescription, { color: colors.textSecondary }]}>
                  Allow notifications to receive emergency alerts and updates
                </Text>
              </View>
              <Button
                title="Enable"
                size="small"
                onPress={handlePermissionRequest}
                style={styles.enableButton}
              />
            </View>
          )}

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Alert Types
            </Text>
            
            {settings.map((setting) => (
              <View key={setting.id} style={[styles.settingItem, { borderBottomColor: colors.border }]}>
                <View style={styles.settingLeft}>
                  <View style={styles.settingIcon}>
                    {setting.icon}
                  </View>
                  <View style={styles.settingContent}>
                    <Text style={[styles.settingTitle, { color: colors.text }]}>
                      {setting.title}
                    </Text>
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
              Delivery Settings
            </Text>
            
            <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
              <View style={styles.settingLeft}>
                <View style={styles.settingContent}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>
                    Sound
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    Play sound for notifications
                  </Text>
                </View>
              </View>
              <Switch
                value={true}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={colors.primary}
              />
            </View>

            <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
              <View style={styles.settingLeft}>
                <View style={styles.settingContent}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>
                    Vibration
                  </Text>
                  <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                    Vibrate for emergency alerts
                  </Text>
                </View>
              </View>
              <Switch
                value={true}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={colors.primary}
              />
            </View>
          </View>

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Quiet Hours
            </Text>
            <Text style={[styles.sectionDescription, { color: colors.textSecondary }]}>
              Emergency alerts will always come through, but other notifications will be silenced during quiet hours.
            </Text>
            
            <View style={styles.quietHours}>
              <Button
                title="Set Quiet Hours"
                variant="outline"
                onPress={() => {}}
              />
            </View>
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
  permissionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
    gap: 12,
  },
  permissionContent: {
    flex: 1,
  },
  permissionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 4,
  },
  permissionDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  enableButton: {
    paddingHorizontal: 16,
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
  sectionDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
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
  settingTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  },
  quietHours: {
    marginTop: 8,
  },
});