import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGetOrdersQuery } from '@/store/api/orderApi';
import { Loading, EmptyState, Card, Badge } from '@/components/ui';
import { formatCurrency, formatDateTime, getOrderStatusColor } from '@/utils';

export default function OrdersScreen() {
  const router = useRouter();
  const { data: orders, isLoading } = useGetOrdersQuery({ page: 0, size: 20 });

  if (isLoading) {
    return <Loading fullScreen text="Loading orders..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-4 border-b border-gray-200">
        <Text className="text-2xl font-bold text-gray-900">My Orders</Text>
        <Text className="text-sm text-gray-600">
          {orders?.totalElements || 0} orders
        </Text>
      </View>

      {!orders || orders.content.length === 0 ? (
        <EmptyState
          icon={<Text className="text-6xl">📦</Text>}
          title="No orders yet"
          description="Your completed bid requests will appear here as orders"
          action={{
            label: 'Browse Menu',
            onPress: () => router.push('/(tabs)/explore'),
          }}
        />
      ) : (
        <ScrollView className="flex-1 px-4 py-4">
          {orders.content.map((order) => (
            <Card
              key={order.id}
              onPress={() => router.push(`/orders/${order.id}`)}
              variant="elevated"
              className="mb-4"
            >
              <View className="p-4">
                {/* Header */}
                <View className="flex-row items-center justify-between mb-3">
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-gray-900 mb-1">
                      {order.eventName}
                    </Text>
                    <Text className="text-sm text-gray-600">
                      Order #{order.orderNumber}
                    </Text>
                  </View>
                  <Badge
                    label={order.status}
                    variant={getOrderStatusColor(order.status)}
                  />
                </View>

                {/* Vendor */}
                <View className="bg-gray-50 rounded-lg p-3 mb-3">
                  <Text className="text-sm font-medium text-gray-900 mb-1">
                    {order.vendorName}
                  </Text>
                  <Text className="text-xs text-gray-600">
                    {order.itemCount} items • {formatDateTime(order.eventDate)}
                  </Text>
                </View>

                {/* Amount */}
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-xs text-gray-500 mb-1">Total Amount</Text>
                    <Text className="text-lg font-bold text-primary">
                      {formatCurrency(order.totalAmount)}
                    </Text>
                  </View>
                  
                  {order.paymentStatus && (
                    <Badge
                      label={order.paymentStatus}
                      variant={order.paymentStatus === 'PAID' ? 'success' : 'warning'}
                      size="sm"
                    />
                  )}
                </View>

                {/* Timeline */}
                {order.status === 'CONFIRMED' && (
                  <View className="mt-3 pt-3 border-t border-gray-200">
                    <Text className="text-xs text-green-600">
                      ✓ Order confirmed • Expected on {formatDateTime(order.eventDate)}
                    </Text>
                  </View>
                )}
              </View>
            </Card>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
