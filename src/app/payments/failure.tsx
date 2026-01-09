import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/ui';

export default function PaymentFailureScreen() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-4">
        <View className="items-center mb-8">
          <Text className="text-8xl mb-4">✗</Text>
          <Text className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Payment Failed
          </Text>
          <Text className="text-base text-gray-600 text-center">
            Something went wrong with your payment
          </Text>
        </View>

        <View className="w-full max-w-xs gap-3">
          <Button
            title="Retry Payment"
            onPress={() => router.replace(`/payments?orderId=${orderId}`)}
            fullWidth
          />
          <Button
            title="Back to Order"
            onPress={() => router.replace(`/orders/${orderId}`)}
            variant="outline"
            fullWidth
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
