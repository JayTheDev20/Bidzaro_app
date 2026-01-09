import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OrdersScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 py-4">
        <Text className="text-2xl font-bold text-gray-900">Orders</Text>
      </View>
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-500">Orders screen - To be implemented</Text>
      </View>
    </SafeAreaView>
  );
}
