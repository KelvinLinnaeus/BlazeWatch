import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { router } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { SafeContainer } from '@/components/SafeContainer';
import { ArrowLeft, User, Mail, Phone, Camera } from 'lucide-react-native';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { user, updateProfile } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    },
  });

  const onSubmit = async (data: ProfileForm) => {
    setIsLoading(true);

    try {
      await updateProfile(data);
      Alert.alert('Success', 'Profile updated successfully');
      router.back();
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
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
          <Text style={[styles.title, { color: colors.text }]}>
            Profile Information
          </Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.avatarSection}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: colors.primary + '20' },
              ]}
            >
              <User size={40} color={colors.primary} />
            </View>
            <Button
              title="Change Photo"
              variant="outline"
              size="small"
              icon={<Camera size={16} color={colors.primary} />}
              onPress={() =>
                Alert.alert(
                  'Coming Soon',
                  'Photo upload feature will be available soon'
                )
              }
              style={styles.changePhotoButton}
            />
          </View>

          <View style={[styles.form]}>
            <Controller
              control={form.control}
              name="name"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Input
                  placeholder="Full Name"
                  value={value}
                  onChangeText={onChange}
                  error={error?.message}
                  icon={<User size={20} color={colors.textSecondary} />}
                />
              )}
            />

            <Controller
              control={form.control}
              name="email"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Input
                  placeholder="Email"
                  value={value}
                  onChangeText={onChange}
                  error={error?.message}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  icon={<Mail size={20} color={colors.textSecondary} />}
                />
              )}
            />

            <Controller
              control={form.control}
              name="phone"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Input
                  placeholder="Phone Number"
                  value={value}
                  onChangeText={onChange}
                  error={error?.message}
                  keyboardType="phone-pad"
                  icon={<Phone size={20} color={colors.textSecondary} />}
                />
              )}
            />

            <Button
              title="Save Changes"
              onPress={form.handleSubmit(onSubmit)}
              loading={isLoading}
              style={styles.saveButton}
            />
          </View>

          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Account Security
            </Text>
            <Button
              title="Change Password"
              variant="outline"
              onPress={() =>
                Alert.alert(
                  'Coming Soon',
                  'Password change feature will be available soon'
                )
              }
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
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  changePhotoButton: {
    paddingHorizontal: 16,
  },
  form: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  saveButton: {
    marginTop: 8,
  },
  section: {
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 16,
  },
});
