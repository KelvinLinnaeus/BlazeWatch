import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Flame } from 'lucide-react-native';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const registerSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email'),
    phone: z.string().min(10, 'Please enter a valid phone number'),
    password: z.string().min(7, 'Password must be at least 7 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

export default function AuthScreen() {
  const { colors } = useTheme();
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onLogin = async (data: LoginForm) => {
    setIsLoading(true);
    setError(null);

    try {
      await login(data.email, data.password);
      router.replace('/(tabs)/report');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const onRegister = async (data: RegisterForm) => {
    setIsLoading(true);
    setError(null);

    try {
      await register({
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: data.password,
      });
      router.push({
        pathname: '/otp-verification',
        params: { email: data.email },
      });
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyles = {
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 2,
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: Platform.OS == 'android' ? 1 : 12,
    },
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Flame size={60} color={colors.primary} />
        <Text style={[styles.title, { color: colors.text }]}>BlazeWatch</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Emergency Fire Reporting
        </Text>
      </View>

      <View style={[styles.form, { backgroundColor: colors.surface }]}>
        <View style={styles.tabs}>
          <Button
            title="Login"
            variant={isLogin ? 'primary' : 'ghost'}
            onPress={() => setIsLogin(true)}
            style={styles.tab}
          />
          <Button
            title="Register"
            variant={!isLogin ? 'primary' : 'ghost'}
            onPress={() => setIsLogin(false)}
            style={styles.tab}
          />
        </View>

        {error && (
          <Text style={[styles.error, { color: colors.error }]}>{error}</Text>
        )}

        {isLogin ? (
          <View key="login-form">
            <Controller
              control={loginForm.control}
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
                />
              )}
            />

            <Controller
              control={loginForm.control}
              name="password"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Input
                  placeholder="Password"
                  value={value}
                  onChangeText={onChange}
                  error={error?.message}
                  secureTextEntry
                />
              )}
            />

            <Text
              style={{
                color: colors.primary,
                fontFamily: 'Inter-Medium',
                marginTop: 8,
                textAlign: 'right',
              }}
              onPress={() => router.push('/forgot-password')}
            >
              Forgot Password?
            </Text>

            <Button
              title="Login"
              onPress={loginForm.handleSubmit(onLogin)}
              loading={isLoading}
              style={styles.submitButton}
            />
          </View>
        ) : (
          <View key="register-form">
            <Controller
              control={registerForm.control}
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
                />
              )}
            />

            <Controller
              control={registerForm.control}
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
                />
              )}
            />

            <Controller
              control={registerForm.control}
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
                />
              )}
            />

            <Controller
              control={registerForm.control}
              name="password"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Input
                  placeholder="Password"
                  value={value}
                  onChangeText={onChange}
                  error={error?.message}
                  secureTextEntry
                />
              )}
            />

            <Controller
              control={registerForm.control}
              name="confirmPassword"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Input
                  placeholder="Confirm Password"
                  value={value}
                  onChangeText={onChange}
                  error={error?.message}
                  secureTextEntry
                />
              )}
            />

            <Button
              title="Register"
              onPress={registerForm.handleSubmit(onRegister)}
              loading={isLoading}
              style={styles.submitButton}
            />
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Inter-Bold',
    marginTop: 16,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    marginTop: 8,
  },
  form: {
    borderRadius: 16,
    padding: 24,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 8,
  },
  tab: {
    flex: 1,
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
});
