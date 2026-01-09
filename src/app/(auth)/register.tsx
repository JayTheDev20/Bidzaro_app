import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@/components/ui';
import { useRegisterMutation, useSendOTPMutation } from '@/store/api/authApi';
import { registerSchema, type RegisterFormData } from '@/schemas/authSchemas';

export default function RegisterScreen() {
  const router = useRouter();
  const [register, { isLoading }] = useRegisterMutation();
  const [sendOTP] = useSendOTPMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      firstName: '',
      lastName: '',
      referralCode: '',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      // Send OTP first
      await sendOTP({
        email: data.email,
        type: 'REGISTRATION',
      }).unwrap();

      // Navigate to OTP verification with registration data
      router.push({
        pathname: '/(auth)/verify-otp',
        params: {
          email: data.email,
          type: 'REGISTRATION',
          userData: JSON.stringify({
            email: data.email,
            password: data.password,
            phone: data.phone,
            firstName: data.firstName,
            lastName: data.lastName,
            referralCode: data.referralCode,
          }),
        },
      });
    } catch (error: any) {
      Alert.alert(
        'Registration Failed',
        error?.data?.error?.message || 'Unable to send OTP. Please try again.'
      );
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
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="px-6 pt-8">
            {/* Header */}
            <TouchableOpacity
              onPress={() => router.back()}
              className="mb-6"
            >
              <Text className="text-2xl">←</Text>
            </TouchableOpacity>

            <View className="mb-8">
              <Text className="text-3xl font-bold text-gray-900 mb-2">Create Account</Text>
              <Text className="text-base text-gray-600">Sign up to get started</Text>
            </View>

            {/* Form */}
            <View>
              <View className="flex-row gap-3">
                <Controller
                  control={control}
                  name="firstName"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View className="flex-1">
                      <Input
                        label="First Name"
                        placeholder="John"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        error={errors.firstName?.message}
                        containerClassName="mb-0"
                      />
                    </View>
                  )}
                />

                <Controller
                  control={control}
                  name="lastName"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <View className="flex-1">
                      <Input
                        label="Last Name"
                        placeholder="Doe"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        error={errors.lastName?.message}
                        containerClassName="mb-0"
                      />
                    </View>
                  )}
                />
              </View>

              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Email"
                    placeholder="john@example.com"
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
                name="phone"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Phone Number"
                    placeholder="9876543210"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.phone?.message}
                    keyboardType="phone-pad"
                    maxLength={10}
                    leftIcon={<Text className="text-xl">📱</Text>}
                  />
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Password"
                    placeholder="Enter password"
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

              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Confirm Password"
                    placeholder="Re-enter password"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.confirmPassword?.message}
                    secureTextEntry={!showConfirmPassword}
                    leftIcon={<Text className="text-xl">🔒</Text>}
                    rightIcon={
                      <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                        <Text className="text-xl">{showConfirmPassword ? '👁️' : '👁️‍🗨️'}</Text>
                      </TouchableOpacity>
                    }
                  />
                )}
              />

              <Controller
                control={control}
                name="referralCode"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    label="Referral Code (Optional)"
                    placeholder="Enter referral code"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.referralCode?.message}
                    autoCapitalize="characters"
                    leftIcon={<Text className="text-xl">🎁</Text>}
                  />
                )}
              />

              <Button
                title="Continue"
                onPress={handleSubmit(onSubmit)}
                isLoading={isLoading}
                fullWidth
                className="mt-2"
              />
            </View>

            {/* Login Link */}
            <View className="flex-row justify-center items-center mt-6">
              <Text className="text-gray-600">Already have an account? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-primary font-semibold">Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
