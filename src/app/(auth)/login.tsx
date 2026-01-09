import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#FF6B00', '#FF8E3C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="absolute top-0 left-0 right-0 h-80"
      />
      
      <SafeAreaView edges={['top', 'bottom']} className="flex-1">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <ScrollView
            className="flex-1"
            contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Logo/Header */}
            <View className="items-center pt-12 pb-8">
              <View className="w-28 h-28 bg-white/20 backdrop-blur-md rounded-3xl items-center justify-center mb-4 shadow-2xl">
                <Ionicons name="restaurant" size={48} color="white" />
              </View>
              <Text className="text-white text-4xl font-bold tracking-tight">Welcome Back</Text>
              <Text className="text-white/90 text-base mt-2">Sign in to continue</Text>
            </View>

            {/* Form Container */}
            <View className="flex-1 bg-gray-50 rounded-t-3xl px-6 pt-8 shadow-2xl">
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
                      leftIcon={<Ionicons name="mail-outline" size={20} color="#9CA3AF" />}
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
                      leftIcon={<Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />}
                      rightIcon={
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                          <Ionicons 
                            name={showPassword ? 'eye-outline' : 'eye-off-outline'} 
                            size={20} 
                            color="#9CA3AF" 
                          />
                        </TouchableOpacity>
                      }
                    />
                  )}
                />

                <TouchableOpacity
                  onPress={() => router.push('/(auth)/forgot-password')}
                  className="self-end mb-6"
                >
                  <Text className="text-primary font-semibold">Forgot Password?</Text>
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
                    leftIcon={<Ionicons name="finger-print-outline" size={20} color="#FF8C42" />}
                  />
                )}
              </View>

              {/* Divider */}
              <View className="flex-row items-center my-6">
                <View className="flex-1 h-px bg-gray-300" />
                <Text className="mx-4 text-gray-500 font-medium">OR</Text>
                <View className="flex-1 h-px bg-gray-300" />
              </View>

              {/* Register Link */}
              <View className="flex-row justify-center items-center py-4">
                <Text className="text-gray-600">Don't have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                  <Text className="text-primary font-bold">Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
