import React from 'react';
import { View, Text, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#F59E0B', '#FBBF24']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="absolute top-0 left-0 right-0 h-72"
      />
      
      <SafeAreaView edges={['top', 'bottom']} className="flex-1">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <View className="flex-1 px-6 justify-center">
            {/* Back Button */}
            <TouchableOpacity
              onPress={() => router.back()}
              className="absolute top-8 left-6 bg-white/20 backdrop-blur-md w-12 h-12 rounded-2xl items-center justify-center"
            >
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>

            {/* Header */}
            <View className="items-center mb-8">
              <View className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-3xl items-center justify-center mb-6 shadow-2xl">
                <Ionicons name="key" size={48} color="white" />
              </View>
              <Text className="text-white text-3xl font-bold mb-3">Forgot Password?</Text>
              <Text className="text-white/90 text-base text-center px-4">
                Enter your email and we'll send you a code to reset your password
              </Text>
            </View>

            {/* Form Container */}
            <View className="bg-white rounded-3xl p-6 shadow-2xl mb-6">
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

              <Button
                title="Send Reset Code"
                onPress={handleSubmit(onSubmit)}
                isLoading={isLoading}
                fullWidth
              />
            </View>

            {/* Back to Login */}
            <View className="flex-row justify-center items-center">
              <Text className="text-white/90">Remember your password? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-white font-bold">Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
