import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  useGetWishlistQuery,
  useRemoveFromWishlistMutation,
  useClearWishlistMutation,
} from '@/store/api/wishlistApi';
import { useAddToCartMutation } from '@/store/api/cartApi';
import { Loading, EmptyState, Card, Button } from '@/components/ui';
import { formatCurrency } from '@/utils';

export default function WishlistScreen() {
  const router = useRouter();
  const { data: wishlist, isLoading } = useGetWishlistQuery();
  const [removeFromWishlist] = useRemoveFromWishlistMutation();
  const [clearWishlist] = useClearWishlistMutation();
  const [addToCart] = useAddToCartMutation();

  const handleRemoveItem = async (id: string) => {
    try {
      await removeFromWishlist(id).unwrap();
    } catch (error) {
      Alert.alert('Error', 'Failed to remove item');
    }
  };

  const handleClearWishlist = () => {
    Alert.alert(
      'Clear Wishlist',
      'Are you sure you want to remove all items?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearWishlist().unwrap();
            } catch (error) {
              Alert.alert('Error', 'Failed to clear wishlist');
            }
          },
        },
      ]
    );
  };

  const handleAddToCart = async (vendorItemId: string, wishlistItemId: string) => {
    try {
      await addToCart({ vendorItemId, quantity: 1 }).unwrap();
      await removeFromWishlist(wishlistItemId).unwrap();
      Alert.alert('Success', 'Item added to cart');
    } catch (error) {
      Alert.alert('Error', 'Failed to add to cart');
    }
  };

  if (isLoading) {
    return <Loading fullScreen text="Loading wishlist..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-4 py-4 border-b border-gray-200">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Wishlist</Text>
            <Text className="text-sm text-gray-600">
              {wishlist?.length || 0} items
            </Text>
          </View>
          
          {wishlist && wishlist.length > 0 && (
            <TouchableOpacity onPress={handleClearWishlist}>
              <Text className="text-red-500 font-medium">Clear All</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {!wishlist || wishlist.length === 0 ? (
        <EmptyState
          icon={<Text className="text-6xl">❤️</Text>}
          title="No items in wishlist"
          description="Save your favorite items here for later"
          action={{
            label: 'Browse Menu',
            onPress: () => router.push('/(tabs)/explore'),
          }}
        />
      ) : (
        <ScrollView className="flex-1 px-4 py-4">
          {wishlist.map((item) => (
            <Card key={item.id} variant="elevated" className="mb-4">
              <View className="p-4">
                <View className="flex-row">
                  {item.vendorItem.menuItem.imageUrl ? (
                    <Image
                      source={{ uri: item.vendorItem.menuItem.imageUrl }}
                      className="w-24 h-24 rounded-lg"
                      resizeMode="cover"
                    />
                  ) : (
                    <View className="w-24 h-24 bg-gray-200 rounded-lg items-center justify-center">
                      <Text className="text-4xl">🍽️</Text>
                    </View>
                  )}

                  <View className="flex-1 ml-3">
                    <Text className="text-base font-semibold text-gray-900 mb-1" numberOfLines={2}>
                      {item.vendorItem.menuItem.name}
                    </Text>
                    
                    <Text className="text-sm text-gray-600 mb-1">
                      {item.vendorItem.menuItem.categoryName}
                    </Text>

                    <Text className="text-lg font-bold text-primary mb-3">
                      {formatCurrency(item.vendorItem.pricePerUnit)}
                    </Text>

                    <View className="flex-row gap-2">
                      <TouchableOpacity
                        onPress={() => handleAddToCart(item.vendorItemId, item.id)}
                        className="flex-1 bg-primary rounded-lg py-2 items-center"
                      >
                        <Text className="text-white font-semibold">Add to Cart</Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity
                        onPress={() => handleRemoveItem(item.id)}
                        className="bg-gray-100 rounded-lg px-3 py-2 items-center justify-center"
                      >
                        <Text className="text-xl">🗑️</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            </Card>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
