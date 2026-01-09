import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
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
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="px-4 py-4 bg-primary">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-white text-2xl font-bold">Bidzaro</Text>
              <Text className="text-white/80 text-sm">Find your perfect catering</Text>
            </View>
            <TouchableOpacity 
              onPress={() => router.push('/(tabs)/cart')}
              className="bg-white/20 rounded-full p-2 relative"
            >
              <Text className="text-2xl">🛒</Text>
              {cartCount && cartCount > 0 && (
                <View className="absolute -top-1 -right-1 bg-red-500 rounded-full w-5 h-5 items-center justify-center">
                  <Text className="text-white text-xs font-bold">{cartCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View className="px-4 py-3 bg-gray-50">
          <TouchableOpacity 
            onPress={() => router.push('/(tabs)/explore')}
            className="bg-white rounded-lg px-4 py-3 flex-row items-center border border-gray-200"
          >
            <Text className="text-2xl mr-2">🔍</Text>
            <Text className="text-gray-500">Search menu items, vendors...</Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View className="px-4 py-4">
          <Text className="text-lg font-semibold text-gray-900 mb-3">Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories?.map((category) => (
              <TouchableOpacity
                key={category.id}
                onPress={() => router.push(`/menu/category/${category.id}`)}
                className="mr-3"
              >
                <Card variant="outlined" className="w-24 h-24 items-center justify-center">
                  <Text className="text-3xl mb-1">🍽️</Text>
                  <Text className="text-xs text-center font-medium text-gray-700" numberOfLines={2}>
                    {category.name}
                  </Text>
                </Card>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Quick Actions */}
        <View className="px-4 py-2">
          <View className="flex-row justify-between">
            <TouchableOpacity 
              onPress={() => router.push('/bids/create')}
              className="flex-1 mr-2"
            >
              <Card variant="elevated" className="bg-primary p-4 items-center">
                <Text className="text-3xl mb-2">📝</Text>
                <Text className="text-white font-semibold">Create Bid</Text>
              </Card>
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={() => router.push('/(tabs)/explore')}
              className="flex-1 ml-2"
            >
              <Card variant="elevated" className="bg-blue-500 p-4 items-center">
                <Text className="text-3xl mb-2">👨‍🍳</Text>
                <Text className="text-white font-semibold">Find Vendors</Text>
              </Card>
            </TouchableOpacity>
          </View>
        </View>

        {/* Popular Items */}
        <View className="px-4 py-4">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-semibold text-gray-900">Popular Items</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/explore')}>
              <Text className="text-primary font-medium">View All</Text>
            </TouchableOpacity>
          </View>
          
          {menuItems?.content.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onPress={() => router.push(`/menu/item/${item.id}`)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
