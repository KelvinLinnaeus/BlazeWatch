import { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { router } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { authService } from '@/services/authService';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { SafeContainer } from '@/components/SafeContainer';
import { ArrowLeft, Mail } from 'lucide-react-native';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email'),
});

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordScreen() {
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordForm) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await authService.forgotPassword(data.email);
      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send reset email');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <SafeContainer>
        <View style={styles.container}>
          <View style={styles.header}>
            <Mail size={60} color={colors.primary} />
            <Text style={[styles.title, { color: colors.text }]}>Check Your Email</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              We've sent a password reset link to your email address
            </Text>
          </View>

          <View style={styles.actions}>
            <Button
              title="Back to Login"
              onPress={() => router.replace('/auth')}
              style={styles.button}
            />
            <Button
              title="Resend Email"
              variant="outline"
              onPress={() => {
                setIsSuccess(false);
                form.handleSubmit(onSubmit)();
              }}
              style={styles.button}
            />
          </View>
        </View>
      </SafeContainer>
    );
  }

  return (
    <SafeContainer>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        
        <View style={styles.headerNav}>
          <Button
            title=""
            variant="ghost"
            onPress={() => router.back()}
            icon={<ArrowLeft size={24} color={colors.text} />}
            style={styles.backButton}
          />
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Forgot Password</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Enter your email address and we'll send you a link to reset your password
            </Text>
          </View>

          <View style={[styles.form, { backgroundColor: colors.surface }]}>
            {error && (
              <Text style={[styles.error, { color: colors.error }]}>{error}</Text>
            )}

            <Controller
              control={form.control}
              name="email"
              render={({ field: { onChange, value }, fieldState: { error } }) => (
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

            <Button
              title="Send Reset Link"
              onPress={form.handleSubmit(onSubmit)}
              loading={isLoading}
              style={styles.submitButton}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  headerNav: {
    marginBottom: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 0,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    lineHeight: 24,
  },
  form: {
    borderRadius: 16,
    padding: 24,
  },
  error: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
    marginBottom: 16,
  },
  submitButton: {
    marginTop: 16,
  },
  actions: {
    gap: 12,
    marginTop: 40,
  },
  button: {
    marginBottom: 8,
  },
});