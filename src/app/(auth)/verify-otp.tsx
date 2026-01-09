import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/ui';
import { useVerifyOTPMutation, useSendOTPMutation, useRegisterMutation } from '@/store/api/authApi';
import { authStorage } from '@/services/storage';
import { useAppDispatch } from '@/hooks';
import { setUser } from '@/store/slices/authSlice';
import { APP_CONSTANTS } from '@/constants';

export default function VerifyOTPScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const params = useLocalSearchParams();
  
  const email = params.email as string;
  const type = (params.type as string) || 'REGISTRATION';
  const userData = params.userData ? JSON.parse(params.userData as string) : null;

  const [verifyOTP, { isLoading: isVerifying }] = useVerifyOTPMutation();
  const [sendOTP, { isLoading: isResending }] = useSendOTPMutation();
  const [register] = useRegisterMutation();

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState<number>(APP_CONSTANTS.OTP_RESEND_COOLDOWN_SECONDS);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleOtpChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join('');
    
    if (otpCode.length !== APP_CONSTANTS.OTP_LENGTH) {
      Alert.alert('Error', 'Please enter complete OTP');
      return;
    }

    try {
      if (type === 'REGISTRATION' && userData) {
        // For registration, first register then verify
        const response = await register(userData).unwrap();
        
        // Store tokens
        await authStorage.storeTokens(response.tokens);
        await authStorage.storeUserId(response.user.id);
        
        // Update Redux state
        dispatch(setUser(response.user));
        
        Alert.alert('Success', 'Account created successfully!');
        router.replace('/(tabs)/home');
      } else {
        // For login or password reset
        const response = await verifyOTP({
          email,
          otp: otpCode,
          type: type as any,
        }).unwrap();

        if (type === 'PASSWORD_RESET') {
          router.push({
            pathname: '/(auth)/reset-password',
            params: { email, otp: otpCode },
          });
        } else {
          // Login with OTP
          await authStorage.storeTokens(response.tokens);
          await authStorage.storeUserId(response.user.id);
          dispatch(setUser(response.user));
          router.replace('/(tabs)/home');
        }
      }
    } catch (error: any) {
      Alert.alert(
        'Verification Failed',
        error?.data?.error?.message || 'Invalid OTP. Please try again.'
      );
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;

    try {
      await sendOTP({ email, type: type as any }).unwrap();
      setTimer(APP_CONSTANTS.OTP_RESEND_COOLDOWN_SECONDS);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
      Alert.alert('Success', 'OTP sent successfully');
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.data?.error?.message || 'Failed to resend OTP'
      );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6 justify-center">
        {/* Header */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute top-8 left-6"
        >
          <Text className="text-2xl">←</Text>
        </TouchableOpacity>

        <View className="items-center mb-8">
          <View className="w-20 h-20 bg-primary/10 rounded-full items-center justify-center mb-4">
            <Text className="text-4xl">📱</Text>
          </View>
          <Text className="text-2xl font-bold text-gray-900 mb-2">Verify OTP</Text>
          <Text className="text-base text-gray-600 text-center">
            Enter the 6-digit code sent to{'\n'}
            <Text className="font-semibold">{email}</Text>
          </Text>
        </View>

        {/* OTP Input */}
        <View className="flex-row justify-between mb-8">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => { inputRefs.current[index] = ref; }}
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              className="w-12 h-14 border-2 border-gray-300 rounded-lg text-center text-xl font-bold text-gray-900 focus:border-primary"
              autoFocus={index === 0}
            />
          ))}
        </View>

        {/* Verify Button */}
        <Button
          title="Verify"
          onPress={handleVerify}
          isLoading={isVerifying}
          fullWidth
          className="mb-4"
        />

        {/* Resend OTP */}
        <View className="flex-row justify-center items-center">
          <Text className="text-gray-600">Didn't receive code? </Text>
          <TouchableOpacity
            onPress={handleResend}
            disabled={timer > 0 || isResending}
          >
            <Text className={timer > 0 ? 'text-gray-400' : 'text-primary font-semibold'}>
              {timer > 0 ? `Resend in ${timer}s` : 'Resend'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
