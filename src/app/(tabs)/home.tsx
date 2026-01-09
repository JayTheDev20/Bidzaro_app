import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useGetCategoriesQuery, useGetMenuItemsQuery } from '@/store/api/menuApi';
import { useGetCartCountQuery } from '@/store/api/cartApi';
import { Loading, EmptyState, Card } from '@/components/ui';
import { MenuItemCard } from '@/components/menu/MenuItemCard';

export default function HomeScreen() {
  const router = useRouter();
  const { data: categories, isLoading: categoriesLoading } = useGetCategoriesQuery();
  const { data: menuItems, isLoading: itemsLoading } = useGetMenuItemsQuery({ page: 0, size: 10 });
  const { data: cartCount } = useGetCartCountQuery();

  if (categoriesLoading || itemsLoading) {
    return <Loading fullScreen text="Loading..." />;
  }

  return (
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#FF6B00', '#FF8E3C', '#FFB68B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="absolute top-0 left-0 right-0 h-64"
      />
      
      <SafeAreaView edges={['top']} className="flex-1">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View className="px-6 pt-4 pb-6">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white text-3xl font-bold tracking-tight">Bidzaro</Text>
                <Text className="text-white/90 text-base mt-1">Find your perfect catering</Text>
              </View>
              <TouchableOpacity 
                onPress={() => router.push('/cart')}
                className="bg-white/20 backdrop-blur-md rounded-2xl p-3 relative shadow-lg"
                activeOpacity={0.8}
              >
                <Ionicons name="cart-outline" size={24} color="white" />
                {cartCount && cartCount > 0 && (
                  <View className="absolute -top-1 -right-1 bg-red-500 rounded-full w-6 h-6 items-center justify-center shadow-md">
                    <Text className="text-white text-xs font-bold">{cartCount}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Search Bar */}
          <View className="px-6 pb-4">
            <TouchableOpacity 
              onPress={() => router.push('/(tabs)/explore')}
              className="bg-white rounded-2xl px-5 py-4 flex-row items-center shadow-lg shadow-black/10"
              activeOpacity={0.7}
            >
              <Ionicons name="search-outline" size={20} color="#9CA3AF" />
              <Text className="text-gray-500 ml-3 text-base">Search menu items, vendors...</Text>
            </TouchableOpacity>
          </View>

          {/* Categories */}
          <View className="px-6 py-6 bg-gray-50">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-xl font-bold text-gray-900">Categories</Text>
              <TouchableOpacity onPress={() => router.push('/vendors')}>
                <Text className="text-primary font-semibold">See All</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-1">
              {categories?.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  onPress={() => router.push('/vendors')}
                  className="mx-1"
                  activeOpacity={0.7}
                >
                  <View className="bg-white rounded-2xl shadow-md shadow-black/5 w-28 h-28 items-center justify-center p-3">
                    <View className="bg-orange-50 w-14 h-14 rounded-full items-center justify-center mb-2">
                      <Ionicons name="restaurant-outline" size={24} color="#FF8C42" />
                    </View>
                    <Text className="text-xs text-center font-semibold text-gray-800" numberOfLines={2}>
                      {category.name}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Quick Actions */}
          <View className="px-6 py-4">
            <View className="flex-row gap-3">
              <TouchableOpacity 
                onPress={() => router.push('/bids/create')}
                className="flex-1"
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#FF6B00', '#FF8E3C']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="rounded-2xl p-5 items-center shadow-lg shadow-black/10"
                >
                  <View className="bg-white/20 rounded-full p-3 mb-2">
                    <Ionicons name="create-outline" size={28} color="white" />
                  </View>
                  <Text className="text-white font-bold text-base">Create Bid</Text>
                  <Text className="text-white/80 text-xs mt-1">Get quotes</Text>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity 
                onPress={() => router.push('/(tabs)/explore')}
                className="flex-1"
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={['#3B82F6', '#60A5FA']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="rounded-2xl p-5 items-center shadow-lg shadow-black/10"
                >
                  <View className="bg-white/20 rounded-full p-3 mb-2">
                    <Ionicons name="storefront-outline" size={28} color="white" />
                  </View>
                  <Text className="text-white font-bold text-base">Find Vendors</Text>
                  <Text className="text-white/80 text-xs mt-1">Explore</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>

          {/* Popular Items */}
          <View className="px-6 py-6 bg-gray-50">
            <View className="flex-row items-center justify-between mb-4">
              <View>
                <Text className="text-xl font-bold text-gray-900">Popular Items</Text>
                <Text className="text-sm text-gray-600 mt-1">Trending this week</Text>
              </View>
              <TouchableOpacity 
                onPress={() => router.push('/(tabs)/explore')}
                className="flex-row items-center"
              >
                <Text className="text-primary font-semibold mr-1">View All</Text>
                <Ionicons name="arrow-forward" size={16} color="#FF8C42" />
              </TouchableOpacity>
            </View>
            
            {menuItems?.content.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onPress={() => router.push('/vendors')}
              />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
