import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function OrdersScreen() {
  return (
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#10B981', '#34D399']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="absolute top-0 left-0 right-0 h-48"
      />
      
      <SafeAreaView edges={['top']} className="flex-1">
        <View className="px-6 pt-6 pb-4">
          <Text className="text-white text-3xl font-bold">Orders</Text>
          <Text className="text-white/90 text-base mt-1">View your order history</Text>
        </View>
        
        <View className="flex-1 items-center justify-center px-6">
          <View className="bg-white rounded-3xl p-8 w-full items-center shadow-lg">
            <View className="bg-green-50 w-20 h-20 rounded-full items-center justify-center mb-4">
              <Ionicons name="receipt-outline" size={40} color="#10B981" />
            </View>
            <Text className="text-gray-900 text-xl font-bold mb-2">No Orders Yet</Text>
            <Text className="text-gray-600 text-center">Your order history will appear here</Text>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
