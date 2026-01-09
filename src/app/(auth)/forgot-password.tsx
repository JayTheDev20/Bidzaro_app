import React from 'react';
import { View, Text, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@/components/ui';
import { useForgotPasswordMutation } from '@/store/api/authApi';
import { forgotPasswordSchema, type ForgotPasswordFormData } from '@/schemas/authSchemas';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      await forgotPassword(data).unwrap();
      
      // Navigate to OTP verification
      router.push({
        pathname: '/(auth)/verify-otp',
        params: {
          email: data.email,
          type: 'PASSWORD_RESET',
        },
      });
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.data?.error?.message || 'Unable to send reset code. Please try again.'
      );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 px-6 justify-center">
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="absolute top-8 left-6"
          >
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>

          {/* Header */}
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-primary/10 rounded-full items-center justify-center mb-4">
              <Text className="text-4xl">🔑</Text>
            </View>
            <Text className="text-2xl font-bold text-gray-900 mb-2">Forgot Password?</Text>
            <Text className="text-base text-gray-600 text-center">
              Enter your email and we'll send you a code to reset your password
            </Text>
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

            <Button
              title="Send Reset Code"
              onPress={handleSubmit(onSubmit)}
              isLoading={isLoading}
              fullWidth
            />
          </View>

          {/* Back to Login */}
          <View className="flex-row justify-center items-center">
            <Text className="text-gray-600">Remember your password? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-primary font-semibold">Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
