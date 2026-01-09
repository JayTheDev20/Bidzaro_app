import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppSelector } from '@/hooks';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);

  const stats = [
    { label: 'Orders', value: '12', icon: 'receipt-outline' as const, route: '/orders' },
    { label: 'Wishlist', value: '5', icon: 'heart-outline' as const, route: '/wishlist' },
    { label: 'Points', value: '250', icon: 'star-outline' as const, route: '/profile/loyalty' },
  ];

  const menuGroups = [
    {
      title: 'Account',
      items: [
        { icon: 'person-outline', label: 'Edit Profile', route: '/profile/edit', color: '#3B82F6' },
        { icon: 'location-outline', label: 'Saved Addresses', route: '/profile/addresses', color: '#F59E0B' },
        { icon: 'card-outline', label: 'Payment Methods', route: '/profile/payments', color: '#10B981' },
      ]
    },
    {
      title: 'General',
      items: [
        { icon: 'notifications-outline', label: 'Notifications', route: '/profile/notifications', color: '#8B5CF6' },
        { icon: 'gift-outline', label: 'Refer & Earn', route: '/profile/referral', color: '#EC4899' },
        { icon: 'headset-outline', label: 'Help & Support', route: '/profile/support', color: '#06B6D4' },
      ]
    },
    {
      title: 'Settings',
      items: [
        { icon: 'settings-outline', label: 'Settings', route: '/profile/settings', color: '#6B7280' },
      ]
    }
  ];

  const handleLogout = () => {
    router.replace('/(auth)/login');
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Modern Gradient Header */}
      <LinearGradient
        colors={['#FF6B00', '#FF8E3C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="absolute top-0 left-0 right-0 h-80"
      />

      <SafeAreaView edges={['top']} className="flex-1">
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        >
          {/* Header Content */}
          <View className="items-center mt-8 mb-6">
              <View className="relative">
                <View className="w-28 h-28 rounded-full bg-white p-1 shadow-2xl elevation-10">
                  <View className="w-full h-full rounded-full bg-gray-100 items-center justify-center overflow-hidden">
                     {user?.profileImage ? (
                        <Image 
                            source={{ uri: user.profileImage }} 
                            className="w-full h-full"
                        />
                     ) : (
                        <Text className="text-4xl">👤</Text>
                     )}
                  </View>
                </View>
                <TouchableOpacity className="absolute bottom-0 right-0 bg-gray-900 w-8 h-8 rounded-full items-center justify-center border-2 border-white">
                  <Ionicons name="camera" size={14} color="white" />
                </TouchableOpacity>
              </View>
              
              <Text className="text-white text-2xl font-bold mt-4 shadow-sm">
                {user?.firstName ? `${user.firstName} ${user.lastName}` : 'Guest User'}
              </Text>
              <Text className="text-white/90 font-medium">
                {user?.email || 'Sign in to access your account'}
              </Text>
            </View>

            {/* Stats Cards - Floating overlapping the header */}
            <View className="flex-row justify-between px-6 -mb-6 relative z-10">
              {stats.map((stat, index) => (
                <TouchableOpacity 
                  key={index} 
                  activeOpacity={0.9}
                  onPress={() => router.push(stat.route as any)}
                  className="bg-white/95 backdrop-blur-md rounded-2xl p-4 w-[30%] items-center shadow-lg shadow-black/5 elevation-5"
                >
                  <View className="bg-orange-50 p-2 rounded-full mb-2">
                    <Ionicons name={stat.icon} size={20} color="#FF6B00" />
                  </View>
                  <Text className="font-bold text-lg text-gray-800">{stat.value}</Text>
                  <Text className="text-xs text-gray-500 font-medium">{stat.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Menu Sections */}
            <View className="px-6 pt-12 pb-6">
              {menuGroups.map((group, groupIndex) => (
                <View key={groupIndex} className="mb-6">
                  <Text className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-3 ml-2">
                    {group.title}
                  </Text>
                  <View className="bg-white rounded-3xl shadow-sm shadow-gray-100 overflow-hidden">
                    {group.items.map((item, itemIndex) => (
                      <TouchableOpacity
                        key={itemIndex}
                        onPress={() => router.push(item.route as any)}
                        activeOpacity={0.7}
                        className={`flex-row items-center p-4 pl-5 ${
                          itemIndex !== group.items.length - 1 ? 'border-b border-gray-50' : ''
                        }`}
                      >
                        <View 
                          className="w-10 h-10 rounded-full items-center justify-center mr-4"
                          style={{ backgroundColor: `${item.color}15` }}
                        >
                          <Ionicons name={item.icon as any} size={20} color={item.color} />
                        </View>
                        <Text className="flex-1 text-gray-800 font-semibold text-base">
                          {item.label}
                        </Text>
                        <View className="bg-gray-50 p-1 rounded-full">
                          <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ))}

              {/* Logout Button */}
              <TouchableOpacity
                onPress={handleLogout}
                className="flex-row items-center justify-center bg-red-50 p-4 rounded-3xl mt-2 border border-red-100"
              >
                <Ionicons name="log-out-outline" size={20} color="#EF4444" style={{ marginRight: 8 }} />
                <Text className="text-red-500 font-bold text-base">Log Out</Text>
              </TouchableOpacity>
              
              <Text className="text-center text-gray-300 text-xs mt-8">
                Version 1.0.0 • Made with ❤️ by Bidzaro
              </Text>
            </View>
          </ScrollView>
        </SafeAreaView>
    
    </View>
  );
}
