import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function NotificationsScreen() {
  const router = useRouter();
  const [settings, setSettings] = useState({
    orders: true,
    promotions: true,
    membership: false,
    email: true,
    sms: false
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <View className="flex-1 bg-gray-50">
      <Stack.Screen options={{ headerShown: false }} />
      
      <LinearGradient
        colors={['#8B5CF6', '#A78BFA']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView edges={['top']}>
          <View className="px-4 py-4 flex-row items-center">
            <TouchableOpacity 
              onPress={() => router.back()} 
              className="w-10 h-10 rounded-full bg-white/20 items-center justify-center mr-4"
            >
              <Ionicons name="arrow-back" size={20} color="white" />
            </TouchableOpacity>
            <Text className="text-xl font-bold text-white">Notifications</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
        <Text className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-4">Push Notifications</Text>
        
        <View className="bg-white rounded-3xl p-5 mb-6 shadow-sm">
          <View className="flex-row items-center justify-between pb-5 border-b border-gray-100">
            <View className="flex-1 mr-4">
              <View className="flex-row items-center mb-1">
                <Ionicons name="receipt-outline" size={16} color="#8B5CF6" style={{ marginRight: 6 }} />
                <Text className="text-gray-900 font-bold text-base">Order Updates</Text>
              </View>
              <Text className="text-gray-500 text-sm">Get notified about your order status</Text>
            </View>
            <Switch 
              value={settings.orders} 
              onValueChange={() => toggle('orders')} 
              trackColor={{ true: '#8B5CF6', false: '#E5E7EB' }}
              thumbColor="white"
            />
          </View>

          <View className="flex-row items-center justify-between pt-5">
            <View className="flex-1 mr-4">
              <View className="flex-row items-center mb-1">
                <Ionicons name="pricetag-outline" size={16} color="#EC4899" style={{ marginRight: 6 }} />
                <Text className="text-gray-900 font-bold text-base">Promotions & Offers</Text>
              </View>
              <Text className="text-gray-500 text-sm">Daily deals and special discounts</Text>
            </View>
            <Switch 
              value={settings.promotions} 
              onValueChange={() => toggle('promotions')} 
              trackColor={{ true: '#EC4899', false: '#E5E7EB' }}
              thumbColor="white"
            />
          </View>
        </View>

        <Text className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-4">Other Channels</Text>
        <View className="bg-white rounded-3xl p-5 shadow-sm">
          <View className="flex-row items-center justify-between pb-5 border-b border-gray-100">
            <View className="flex-1 mr-4">
              <View className="flex-row items-center mb-1">
                <Ionicons name="mail-outline" size={16} color="#3B82F6" style={{ marginRight: 6 }} />
                <Text className="text-gray-900 font-bold text-base">Email Newsletter</Text>
              </View>
              <Text className="text-gray-500 text-sm">Weekly updates & offers</Text>
            </View>
            <Switch 
              value={settings.email} 
              onValueChange={() => toggle('email')} 
              trackColor={{ true: '#3B82F6', false: '#E5E7EB' }}
              thumbColor="white"
            />
          </View>

          <View className="flex-row items-center justify-between pt-5">
            <View className="flex-1 mr-4">
              <View className="flex-row items-center mb-1">
                <Ionicons name="chatbubble-outline" size={16} color="#10B981" style={{ marginRight: 6 }} />
                <Text className="text-gray-900 font-bold text-base">SMS Notifications</Text>
              </View>
              <Text className="text-gray-500 text-sm">Important order alerts</Text>
            </View>
            <Switch 
              value={settings.sms} 
              onValueChange={() => toggle('sms')} 
              trackColor={{ true: '#10B981', false: '#E5E7EB' }}
              thumbColor="white"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
