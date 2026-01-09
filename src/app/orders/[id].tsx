import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  useGetOrderByIdQuery,
  useCancelOrderMutation,
} from '@/store/api/orderApi';
import { Loading, Card, Badge, Button } from '@/components/ui';
import { formatCurrency, formatDateTime, getOrderStatusConfig, getOrderStatusVariant, getPaymentStatusConfig } from '@/utils';

export default function OrderDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { data: order, isLoading } = useGetOrderByIdQuery(id as string);
  const [cancelOrder] = useCancelOrderMutation();

  const handleCancelOrder = () => {
    const confirmCancel = async () => {
      try {
        await cancelOrder({ id: id as string }).unwrap();
        Alert.alert('Success', 'Order cancelled');
        router.back();
      } catch (error) {
        Alert.alert('Error', 'Failed to cancel order');
      }
    };

    Alert.alert(
      'Cancel Order',
      'Are you sure you want to cancel this order?',
      [
        { text: 'No', style: 'cancel' },
        { text: 'Yes', style: 'destructive', onPress: confirmCancel },
      ]
    );
  };

  if (isLoading) {
    return <Loading fullScreen text="Loading order..." />;
  }

  if (!order) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text className="text-gray-600">Order not found</Text>
      </SafeAreaView>
    );
  }

  const canCancel = order.status === 'PENDING' || order.status === 'CONFIRMED';

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="bg-white px-4 py-4 border-b border-gray-200">
          <TouchableOpacity onPress={() => router.back()} className="mb-3">
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>

          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-2xl font-bold text-gray-900">{order.eventName}</Text>
            <Badge
              label={getOrderStatusConfig(order.status).label}
              variant={getOrderStatusVariant(order.status)}
            />
          </View>

          <Text className="text-sm text-gray-600">Order #{order.orderNumber}</Text>
        </View>

        <View className="px-4 py-4">
          {/* Status Timeline */}
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-4">Order Status</Text>
              
              <View className="space-y-3">
                <View className="flex-row items-center">
                  <View className="w-6 h-6 rounded-full bg-green-500 items-center justify-center mr-3">
                    <Text className="text-white text-xs font-bold">✓</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-medium text-gray-900">Order Placed</Text>
                    <Text className="text-xs text-gray-500">
                      {formatDateTime(order.createdAt)}
                    </Text>
                  </View>
                </View>

                {order.status !== 'PENDING' && (
                  <View className="flex-row items-center">
                    <View className={`w-6 h-6 rounded-full items-center justify-center mr-3 ${
                      order.status === 'CONFIRMED' || order.status === 'PREPARING' || 
                      order.status === 'READY' || order.status === 'DELIVERED'
                        ? 'bg-green-500'
                        : 'bg-gray-300'
                    }`}>
                      <Text className="text-white text-xs font-bold">✓</Text>
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-medium text-gray-900">Order Confirmed</Text>
                      <Text className="text-xs text-gray-500">
                        {formatDateTime(order.updatedAt)}
                      </Text>
                    </View>
                  </View>
                )}

                {(order.status === 'PREPARING' || order.status === 'READY' || order.status === 'DELIVERED') && (
                  <View className="flex-row items-center">
                    <View className="w-6 h-6 rounded-full bg-green-500 items-center justify-center mr-3">
                      <Text className="text-white text-xs font-bold">✓</Text>
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-medium text-gray-900">Preparing</Text>
                      <Text className="text-xs text-gray-500">In progress</Text>
                    </View>
                  </View>
                )}

                {(order.status === 'READY' || order.status === 'DELIVERED') && (
                  <View className="flex-row items-center">
                    <View className="w-6 h-6 rounded-full bg-green-500 items-center justify-center mr-3">
                      <Text className="text-white text-xs font-bold">✓</Text>
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-medium text-gray-900">Ready for Delivery</Text>
                      <Text className="text-xs text-gray-500">Ready</Text>
                    </View>
                  </View>
                )}

                {order.status === 'DELIVERED' && (
                  <View className="flex-row items-center">
                    <View className="w-6 h-6 rounded-full bg-green-500 items-center justify-center mr-3">
                      <Text className="text-white text-xs font-bold">✓</Text>
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-medium text-gray-900">Delivered</Text>
                      <Text className="text-xs text-gray-500">Completed</Text>
                    </View>
                  </View>
                )}
              </View>
            </View>
          </Card>

          {/* Event Details */}
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-3">Event Details</Text>
              
              <View className="mb-2">
                <Text className="text-xs text-gray-500 mb-1">Date & Time</Text>
                <Text className="text-sm text-gray-900">
                  {formatDateTime(order.eventDate)}
                </Text>
              </View>

              <View className="mb-2">
                <Text className="text-xs text-gray-500 mb-1">Guests</Text>
                <Text className="text-sm text-gray-900">{order.guestCount} people</Text>
              </View>

              <View className="mb-2">
                <Text className="text-xs text-gray-500 mb-1">Venue</Text>
                <Text className="text-sm text-gray-900">
                  {order.venue.addressLine1}
                  {order.venue.addressLine2 && `, ${order.venue.addressLine2}`}
                  {'\n'}
                  {order.venue.city}, {order.venue.state} - {order.venue.pincode}
                </Text>
              </View>
            </View>
          </Card>

          {/* Vendor */}
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-3">Vendor</Text>
              <Text className="text-base text-gray-900">{order.vendorName}</Text>
            </View>
          </Card>

          {/* Items */}
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-3">
                Items ({order.items.length})
              </Text>
              {order.items.map((item, index) => (
                <View key={index} className="mb-3 pb-3 border-b border-gray-100 last:border-0">
                  <View className="flex-row justify-between mb-1">
                    <Text className="text-sm font-medium text-gray-900 flex-1">
                      {item.menuItemName}
                    </Text>
                    <Text className="text-sm font-medium text-gray-900">
                      {formatCurrency(item.subtotal)}
                    </Text>
                  </View>
                  <Text className="text-xs text-gray-600">
                    {formatCurrency(item.pricePerUnit)} × {item.quantity}
                  </Text>
                </View>
              ))}
            </View>
          </Card>

          {/* Payment */}
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-3">Payment Details</Text>
              
              <View className="space-y-2">
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-600">Item Total</Text>
                  <Text className="text-sm text-gray-900">
                    {formatCurrency(order.itemTotal)}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-600">Service Charges</Text>
                  <Text className="text-sm text-gray-900">
                    {formatCurrency(order.serviceCharges)}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-600">Taxes</Text>
                  <Text className="text-sm text-gray-900">
                    {formatCurrency(order.taxes)}
                  </Text>
                </View>
                {(order.discount ?? 0) > 0 && (
                  <View className="flex-row justify-between">
                    <Text className="text-sm text-green-600">Discount</Text>
                    <Text className="text-sm text-green-600">
                      -{formatCurrency(order.discount)}
                    </Text>
                  </View>
                )}
                <View className="border-t border-gray-200 pt-2">
                  <View className="flex-row justify-between">
                    <Text className="text-base font-bold text-gray-900">Total Paid</Text>
                    <Text className="text-base font-bold text-primary">
                      {formatCurrency(order.totalAmount)}
                    </Text>
                  </View>
                </View>
              </View>

              {order.paymentStatus && (
                <View className="mt-3 pt-3 border-t border-gray-200">
                  <Text className="text-xs text-gray-500 mb-1">Payment Status</Text>
                  <Text className="text-sm text-gray-900">{getPaymentStatusConfig(order.paymentStatus).label}</Text>
                </View>
              )}
            </View>
          </Card>

          {canCancel && (
            <Button
              title="Cancel Order"
              onPress={handleCancelOrder}
              variant="outline"
              fullWidth
              className="mb-6"
            />
          )}

          {order.status === 'DELIVERED' && (
            <Button
              title="Rate & Review"
              onPress={() => router.push(`/orders/${id}/review`)}
              fullWidth
              className="mb-6"
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
