import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/ui';

export default function PaymentSuccessScreen() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-4">
        <View className="items-center mb-8">
          <Text className="text-8xl mb-4">✓</Text>
          <Text className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Payment Successful!
          </Text>
          <Text className="text-base text-gray-600 text-center">
            Your order has been confirmed
          </Text>
        </View>

        <View className="w-full max-w-xs gap-3">
          <Button
            title="View Order"
            onPress={() => router.replace(`/orders/${orderId}`)}
            fullWidth
          />
          <Button
            title="Back to Home"
            onPress={() => router.replace('/(tabs)/home')}
            variant="outline"
            fullWidth
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
