import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#EF4444', '#F87171']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView edges={['top']}>
          <View className="px-4 py-4">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-2xl font-bold text-white">Wishlist</Text>
                <Text className="text-white/90 text-sm">
                  {wishlist?.length || 0} items saved
                </Text>
              </View>
              
              {wishlist && wishlist.length > 0 && (
                <TouchableOpacity 
                  onPress={handleClearWishlist}
                  className="bg-white/20 px-4 py-2 rounded-full"
                >
                  <Text className="text-white font-semibold">Clear All</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {!wishlist || wishlist.length === 0 ? (
        <View className="flex-1">
          <EmptyState
            icon={<Ionicons name="heart-outline" size={64} color="#9CA3AF" />}
            title="No items in wishlist"
            description="Save your favorite items here for later"
            action={{
              label: 'Browse Menu',
              onPress: () => router.push('/(tabs)/explore'),
            }}
          />
        </View>
      ) : (
        <ScrollView className="flex-1 px-4 py-4">
          {wishlist.map((item) => (
            <View key={item.id} className="bg-white rounded-2xl mb-4 overflow-hidden shadow-sm border border-gray-100">
              <View className="p-4">
                <View className="flex-row">
                  {item.vendorItem.menuItem.imageUrl ? (
                    <Image
                      source={{ uri: item.vendorItem.menuItem.imageUrl }}
                      className="w-24 h-24 rounded-xl"
                      resizeMode="cover"
                    />
                  ) : (
                    <View className="w-24 h-24 bg-gray-100 rounded-xl items-center justify-center">
                      <Ionicons name="restaurant" size={32} color="#D1D5DB" />
                    </View>
                  )}

                  <View className="flex-1 ml-4">
                    <Text className="text-base font-bold text-gray-900 mb-1" numberOfLines={2}>
                      {item.vendorItem.menuItem.name}
                    </Text>
                    
                    <View className="flex-row items-center mb-2">
                      <View className="bg-gray-100 px-2 py-1 rounded-lg">
                        <Text className="text-xs text-gray-600">
                          {item.vendorItem.menuItem.categoryName}
                        </Text>
                      </View>
                    </View>

                    <Text className="text-lg font-bold text-red-500 mb-3">
                      {formatCurrency(item.vendorItem.pricePerUnit)}
                    </Text>
                  </View>
                </View>

                <View className="flex-row gap-2 mt-3">
                  <TouchableOpacity
                    onPress={() => handleAddToCart(item.vendorItemId, item.id)}
                    className="flex-1 overflow-hidden rounded-xl shadow-sm"
                  >
                    <LinearGradient
                      colors={['#EF4444', '#F87171']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      className="py-3 items-center"
                    >
                      <Text className="text-white font-bold">Add to Cart</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    onPress={() => handleRemoveItem(item.id)}
                    className="bg-gray-100 rounded-xl px-4 py-3 items-center justify-center"
                  >
                    <Ionicons name="trash-outline" size={20} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
