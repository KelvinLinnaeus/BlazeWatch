import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { SettingsItem } from '@/components/SettingsItem';
import { Button } from '@/components/Button';
import {
  User,
  Bell,
  Moon,
  Shield,
  Globe,
  Info,
  LogOut,
  ChevronRight,
} from 'lucide-react-native';
import { SafeContainer } from '@/components/SafeContainer';

export default function SettingsScreen() {
  const { colors, theme, setTheme } = useTheme();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/auth');
        },
      },
    ]);
  };

  const themeOptions = [
    { label: 'Light', value: 'light' },
    { label: 'Dark', value: 'dark' },
    { label: 'System', value: 'system' },
  ];

  return (
    <SafeContainer>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Profile
          </Text>

          <SettingsItem
            icon={<User size={20} color={colors.textSecondary} />}
            title="Profile Information"
            subtitle={user?.name}
            onPress={() => router.push('/settings/profile')}
            rightElement={
              <ChevronRight size={20} color={colors.textSecondary} />
            }
          />
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Preferences
          </Text>

          <SettingsItem
            icon={<Bell size={20} color={colors.textSecondary} />}
            title="Notifications"
            subtitle="Emergency alerts and updates"
            onPress={() => router.push('/settings/notifications')}
            rightElement={
              <ChevronRight size={20} color={colors.textSecondary} />
            }
          />

          <SettingsItem
            icon={<Moon size={20} color={colors.textSecondary} />}
            title="Theme"
            subtitle={`Currently: ${theme}`}
            onPress={() => {
              Alert.alert(
                'Select Theme',
                'Choose your preferred theme',
                themeOptions.map((option) => ({
                  text: option.label,
                  onPress: () => setTheme(option.value as any),
                }))
              );
            }}
            rightElement={
              <ChevronRight size={20} color={colors.textSecondary} />
            }
          />

          <SettingsItem
            icon={<Globe size={20} color={colors.textSecondary} />}
            title="Language"
            subtitle="English"
            onPress={() => router.push('/settings/language')}
            rightElement={
              <ChevronRight size={20} color={colors.textSecondary} />
            }
          />
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Privacy & Security
          </Text>

          <SettingsItem
            icon={<Shield size={20} color={colors.textSecondary} />}
            title="Privacy Settings"
            subtitle="Location and data permissions"
            onPress={() => router.push('/settings/privacy')}
            rightElement={
              <ChevronRight size={20} color={colors.textSecondary} />
            }
          />
        </View>

        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            About
          </Text>

          <SettingsItem
            icon={<Info size={20} color={colors.textSecondary} />}
            title="About BlazeWatch"
            subtitle="Version 1.0.0"
            onPress={() => router.push('/settings/about')}
            rightElement={
              <ChevronRight size={20} color={colors.textSecondary} />
            }
          />
        </View>

        <Button
          title="Logout"
          variant="outline"
          onPress={handleLogout}
          icon={<LogOut size={16} color={colors.error} />}
          style={[styles.logoutButton, { borderColor: colors.error }]}
          titleStyle={{ color: colors.error }}
        />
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
  logoutButton: {
    marginTop: 24,
  },
});
