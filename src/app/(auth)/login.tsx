import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@/components/ui';
import { useLoginMutation } from '@/store/api/authApi';
import { loginSchema, type LoginFormData } from '@/schemas/authSchemas';
import { authStorage } from '@/services/storage';
import { useAppDispatch } from '@/hooks';
import { setUser } from '@/store/slices/authSlice';
import { useBiometricAuth } from '@/hooks/useBiometricAuth';

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const { isAvailable: isBiometricAvailable, authenticate } = useBiometricAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await login(data).unwrap();
      
      // Store tokens
      await authStorage.storeTokens(response.tokens);
      await authStorage.storeUserId(response.user.id);
      
      // Update Redux state
      dispatch(setUser(response.user));
      
      // Navigate to home
      router.replace('/(tabs)/home');
    } catch (error: any) {
      Alert.alert(
        'Login Failed',
        error?.data?.error?.message || 'Invalid email or password'
      );
    }
  };

  const handleBiometricLogin = async () => {
    const success = await authenticate();
    if (success) {
      // In a real app, you'd retrieve stored credentials and auto-login
      Alert.alert('Success', 'Biometric authentication successful');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 px-6 justify-center">
            {/* Logo/Header */}
            <View className="items-center mb-8">
              <View className="w-24 h-24 bg-primary rounded-full items-center justify-center mb-4">
                <Text className="text-5xl">🍽️</Text>
              </View>
              <Text className="text-3xl font-bold text-gray-900">Welcome Back</Text>
              <Text className="text-base text-gray-600 mt-2">Sign in to continue</Text>
            </View>

            {/* Form */}
            <View className="mb-6">
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Email"
                    placeholder="Enter your email"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.email?.message}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    leftIcon={<Text className="text-xl">📧</Text>}
                  />
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Password"
                    placeholder="Enter your password"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.password?.message}
                    secureTextEntry={!showPassword}
                    leftIcon={<Text className="text-xl">🔒</Text>}
                    rightIcon={
                      <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Text className="text-xl">{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                      </TouchableOpacity>
                    }
                  />
                )}
              />

              <TouchableOpacity
                onPress={() => router.push('/(auth)/forgot-password')}
                className="self-end mb-6"
              >
                <Text className="text-primary font-medium">Forgot Password?</Text>
              </TouchableOpacity>

              <Button
                title="Login"
                onPress={handleSubmit(onSubmit)}
                isLoading={isLoading}
                fullWidth
              />

              {isBiometricAvailable && (
                <Button
                  title="Login with Biometrics"
                  onPress={handleBiometricLogin}
                  variant="outline"
                  fullWidth
                  className="mt-3"
                  leftIcon={<Text className="text-xl">👆</Text>}
                />
              )}
            </View>

            {/* Divider */}
            <View className="flex-row items-center my-6">
              <View className="flex-1 h-px bg-gray-300" />
              <Text className="mx-4 text-gray-500">OR</Text>
              <View className="flex-1 h-px bg-gray-300" />
            </View>

            {/* Register Link */}
            <View className="flex-row justify-center items-center">
              <Text className="text-gray-600">Don't have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                <Text className="text-primary font-semibold">Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
