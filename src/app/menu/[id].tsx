import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useGetMenuItemsQuery } from '@/store/api/menuApi';
import { Loading, EmptyState } from '@/components/ui';
import { MenuItemCard } from '@/components/menu/MenuItemCard';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { data, isLoading } = useGetMenuItemsQuery({ 
    page: 0, 
    size: 50,
    filters: { categoryId: id as string },
  });

  if (isLoading) {
    return <Loading fullScreen text="Loading items..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-4 border-b border-gray-200">
        <View className="flex-row items-center">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="mr-3"
          >
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-900">Category Items</Text>
        </View>
      </View>

      <ScrollView className="flex-1">
        <View className="px-4 py-4">
          {data?.content && data.content.length > 0 ? (
            data.content.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onPress={() => router.push(`/menu/item/${item.id}`)}
              />
            ))
          ) : (
            <EmptyState 
              title="No items found"
              description="No menu items available in this category"
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
