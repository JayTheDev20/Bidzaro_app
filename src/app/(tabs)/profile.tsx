import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppSelector } from '@/hooks';
import { Card } from '@/components/ui';

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);

  const menuItems = [
    { icon: '📍', label: 'Addresses', route: '/profile/addresses' },
    { icon: '💳', label: 'Payment Methods', route: '/profile/payments' },
    { icon: '⭐', label: 'Loyalty & Rewards', route: '/profile/loyalty' },
    { icon: '🎁', label: 'Referrals', route: '/profile/referral' },
    { icon: '🔔', label: 'Notifications', route: '/profile/notifications' },
    { icon: '❓', label: 'Support', route: '/profile/support' },
    { icon: '⚙️', label: 'Settings', route: '/profile/settings' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView>
        {/* Header */}
        <View className="bg-primary px-4 py-6">
          <View className="items-center">
            <View className="w-20 h-20 rounded-full bg-white items-center justify-center mb-3">
              <Text className="text-3xl">👤</Text>
            </View>
            <Text className="text-white text-xl font-bold">
              {user?.firstName} {user?.lastName}
            </Text>
            <Text className="text-white/80 text-sm">{user?.email}</Text>
          </View>
          
          <TouchableOpacity
            onPress={() => router.push('/profile/edit')}
            className="bg-white/20 rounded-lg px-4 py-2 mt-4"
          >
            <Text className="text-white text-center font-medium">Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Menu */}
        <View className="px-4 py-4">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => router.push(item.route as any)}
            >
              <Card variant="outlined" className="mb-2">
                <View className="flex-row items-center p-4">
                  <Text className="text-2xl mr-3">{item.icon}</Text>
                  <Text className="flex-1 text-base font-medium text-gray-900">
                    {item.label}
                  </Text>
                  <Text className="text-gray-400">›</Text>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <View className="px-4 pb-6">
          <TouchableOpacity
            onPress={() => {
              // Handle logout
              router.replace('/(auth)/login');
            }}
            className="bg-red-500 rounded-lg py-3"
          >
            <Text className="text-white text-center font-semibold">Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
