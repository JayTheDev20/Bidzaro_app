import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useGetMenuItemsQuery } from '@/store/api/menuApi';
import { useAddToCartMutation } from '@/store/api/cartApi';
import { Loading, Button, Card } from '@/components/ui';
import { formatCurrency } from '@/utils';

export default function MenuItemScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { data, isLoading } = useGetMenuItemsQuery({ page: 0, size: 50 });
  const item = data?.content.find((i) => i.id === (id as string));
  const [addToCart, { isLoading: adding }] = useAddToCartMutation();

  const handleAddToCart = async () => {
    if (!item) return;
    try {
      // Backend expects a vendorItemId; use the menu item id as a fallback vendorItemId
      await addToCart({
        vendorItemId: item.id,
        quantity: 1,
      }).unwrap();
      router.push('/cart');
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  if (isLoading) {
    return <Loading fullScreen text="Loading..." />;
  }

  if (!item) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text className="text-gray-500">Item not found</Text>
      </SafeAreaView>
    );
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
          <Text className="text-xl font-bold text-gray-900">Menu Item</Text>
        </View>
      </View>

      <ScrollView className="flex-1">
        {/* Item Image */}
        {item?.imageUrl && (
          <View className="w-full h-64 bg-gray-200">
            <Image 
              source={{ uri: item.imageUrl }}
              className="w-full h-full"
              resizeMode="cover"
            />
          </View>
        )}

        <View className="p-4">
          {/* Title and Price */}
          <View className="mb-4">
            <Text className="text-2xl font-bold text-gray-900 mb-2">
              {item?.name}
            </Text>
          </View>

          {/* Description */}
          {item?.description && (
            <Card variant="outlined" className="p-4 mb-4">
              <Text className="text-sm font-semibold text-gray-700 mb-2">
                Description
              </Text>
              <Text className="text-gray-600 leading-5">
                {item.description}
              </Text>
            </Card>
          )}

          {/* Category */}
          {item?.categoryName && (
            <View className="mb-4">
              <Text className="text-sm text-gray-500">
                Category: <Text className="text-gray-700 font-medium">{item.categoryName}</Text>
              </Text>
            </View>
          )}

          {/* Vendor */}
          {/* Vendor info is not part of MenuItem type; vendor-specific flow requires vendor item data */}
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <View className="p-4 border-t border-gray-200 bg-white">
        <Button
          title="Add to Cart"
          onPress={handleAddToCart}
          isLoading={adding}
          fullWidth
        />
      </View>
    </SafeAreaView>
  );
}
