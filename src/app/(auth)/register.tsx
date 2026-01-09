import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#10B981', '#34D399']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="absolute top-0 left-0 right-0 h-64"
      />
      
      <SafeAreaView edges={['top', 'bottom']} className="flex-1">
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
            {/* Header */}
            <View className="px-6 pt-6 pb-4">
              <TouchableOpacity
                onPress={() => router.back()}
                className="bg-white/20 backdrop-blur-md w-12 h-12 rounded-2xl items-center justify-center mb-6"
              >
                <Ionicons name="arrow-back" size={24} color="white" />
              </TouchableOpacity>

              <Text className="text-white text-4xl font-bold mb-2">Create Account</Text>
              <Text className="text-white/90 text-base">Sign up to get started</Text>
            </View>

            {/* Form Container */}
            <View className="flex-1 bg-gray-50 rounded-t-3xl px-6 pt-8 shadow-2xl">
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
                    leftIcon={<Ionicons name="mail-outline" size={20} color="#9CA3AF" />}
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
                    leftIcon={<Ionicons name="call-outline" size={20} color="#9CA3AF" />}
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
                    leftIcon={<Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />}
                    rightIcon={
                      <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                        <Ionicons 
                          name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'} 
                          size={20} 
                          color="#9CA3AF" 
                        />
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
                    leftIcon={<Ionicons name="gift-outline" size={20} color="#9CA3AF" />}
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
            <View className="flex-row justify-center items-center mt-6 py-4">
              <Text className="text-gray-600">Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                <Text className="text-green-600 font-bold">Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}