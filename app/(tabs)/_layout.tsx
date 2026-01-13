import { Tabs } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import {
  Flame,
  Bell,
  FileText,
  Bot,
  Settings as SettingsIcon,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';

export default function TabLayout() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const ICON_SIZE_ACTIVE = 24;
  const ICON_SIZE_INACTIVE = 22;

  const BASE_TAB_BAR_CONTENT_HEIGHT = 60;

  const HapticTabButton = (props: any) => (
    <Pressable
      {...props}
      onPress={(e) => {
        if (Platform.OS === 'ios') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        props.onPress?.(e);
      }}
      android_ripple={{ color: 'transparent' }}
      style={({ pressed }) => [
        props.style,
        Platform.OS === 'android' ? { opacity: 1 } : {},
      ]}
    >
      {props.children}
    </Pressable>
  );

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          height: BASE_TAB_BAR_CONTENT_HEIGHT + insets.bottom,
          paddingTop: 2,
          paddingBottom: insets.bottom,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        },
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
        },
      }}
    >
      <Tabs.Screen
        name="report"
        options={{
          title: 'Report',
          tabBarIcon: ({ size, color }) => (
            <Flame size={size ?? ICON_SIZE_INACTIVE} color={color} />
          ),
          tabBarButton: (props) => <HapticTabButton {...props} />,
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          tabBarIcon: ({ size, color }) => (
            <Bell size={size ?? ICON_SIZE_INACTIVE} color={color} />
          ),
          tabBarButton: (props) => <HapticTabButton {...props} />,
        }}
      />
      <Tabs.Screen
        name="my-reports"
        options={{
          title: 'My Reports',
          tabBarIcon: ({ size, color }) => (
            <FileText size={size ?? ICON_SIZE_INACTIVE} color={color} />
          ),
          tabBarButton: (props) => <HapticTabButton {...props} />,
        }}
      />
      <Tabs.Screen
        name="ai-assist"
        options={{
          title: 'AI Assist',
          tabBarIcon: ({ size, color }) => (
            <Bot size={size ?? ICON_SIZE_INACTIVE} color={color} />
          ),
          tabBarButton: (props) => <HapticTabButton {...props} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ size, color }) => (
            <SettingsIcon size={size ?? ICON_SIZE_INACTIVE} color={color} />
          ),
          tabBarButton: (props) => <HapticTabButton {...props} />,
        }}
      />
    </Tabs>
  );
}
