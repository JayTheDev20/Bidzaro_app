import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  useGetGroupedCartQuery,
  useUpdateCartItemMutation,
  useRemoveFromCartMutation,
  useClearCartMutation,
} from '@/store/api/cartApi';
import { Loading, EmptyState, Card, Button } from '@/components/ui';
import { CartItemCard } from '@/components/cart/CartItemCard';
import { formatCurrency } from '@/utils';

export default function CartScreen() {
  const router = useRouter();
  const { data: groupedCart, isLoading } = useGetGroupedCartQuery();
  const [updateCartItem] = useUpdateCartItemMutation();
  const [removeCartItem] = useRemoveFromCartMutation();
  const [clearCart] = useClearCartMutation();

  const totalAmount = groupedCart?.reduce((sum, group) => sum + group.subtotal, 0) || 0;
  const totalItems = groupedCart?.reduce((sum, group) => sum + group.itemCount, 0) || 0;

  const handleUpdateQuantity = async (id: string, quantity: number) => {
    try {
      await updateCartItem({ id, data: { quantity } }).unwrap();
    } catch (error) {
      Alert.alert('Error', 'Failed to update quantity');
    }
  };

  const handleRemoveItem = async (id: string) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              await removeCartItem(id).unwrap();
            } catch (error) {
              Alert.alert('Error', 'Failed to remove item');
            }
          },
        },
      ]
    );
  };

  const handleClearCart = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items from cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearCart().unwrap();
            } catch (error) {
              Alert.alert('Error', 'Failed to clear cart');
            }
          },
        },
      ]
    );
  };

  if (isLoading) {
    return <Loading fullScreen text="Loading cart..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-4 py-4 border-b border-gray-200">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Cart</Text>
            <Text className="text-sm text-gray-600">{totalItems} items</Text>
          </View>
          
          {totalItems > 0 && (
            <TouchableOpacity onPress={handleClearCart}>
              <Text className="text-red-500 font-medium">Clear All</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {!groupedCart || totalItems === 0 ? (
        <EmptyState
          icon={<Text className="text-6xl">🛒</Text>}
          title="Your cart is empty"
          description="Add items to your cart to create a bid or place an order"
          action={{
            label: 'Browse Menu',
            onPress: () => router.push('/(tabs)/explore'),
          }}
        />
      ) : (
        <>
          <ScrollView className="flex-1 px-4 py-4">
            {groupedCart.map((vendorGroup) => (
              <View key={vendorGroup.vendorId} className="mb-6">
                {/* Vendor Header */}
                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-1">
                    <Text className="text-lg font-semibold text-gray-900">
                      {vendorGroup.vendorName}
                    </Text>
                    <Text className="text-sm text-gray-600">
                      {vendorGroup.itemCount} items • {formatCurrency(vendorGroup.subtotal)}
                    </Text>
                  </View>
                </View>

                {/* Items */}
                {vendorGroup.items.map((item) => (
                  <CartItemCard
                    key={item.id}
                    item={item}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}
                  />
                ))}
              </View>
            ))}

            {/* Bill Summary */}
            <Card variant="outlined" className="mb-6">
              <View className="p-4">
                <Text className="text-lg font-semibold text-gray-900 mb-3">
                  Bill Summary
                </Text>

                <View className="flex-row justify-between mb-2">
                  <Text className="text-gray-600">Item Total</Text>
                  <Text className="text-gray-900 font-medium">
                    {formatCurrency(totalAmount)}
                  </Text>
                </View>

                <View className="flex-row justify-between mb-2">
                  <Text className="text-gray-600">Delivery Charges</Text>
                  <Text className="text-green-600 font-medium">FREE</Text>
                </View>

                <View className="border-t border-gray-200 mt-2 pt-2">
                  <View className="flex-row justify-between">
                    <Text className="text-lg font-bold text-gray-900">Total</Text>
                    <Text className="text-lg font-bold text-primary">
                      {formatCurrency(totalAmount)}
                    </Text>
                  </View>
                </View>
              </View>
            </Card>
          </ScrollView>

          {/* Footer */}
          <View className="bg-white border-t border-gray-200 px-4 py-4">
            <View className="flex-row items-center justify-between mb-3">
              <View>
                <Text className="text-sm text-gray-600">Total Amount</Text>
                <Text className="text-xl font-bold text-gray-900">
                  {formatCurrency(totalAmount)}
                </Text>
              </View>
              <Button
                title="Create Bid Request"
                onPress={() => router.push('/bids/create')}
                className="flex-1 ml-4"
              />
            </View>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
