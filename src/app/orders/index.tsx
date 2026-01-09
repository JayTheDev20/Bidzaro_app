import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useGetOrdersQuery } from '@/store/api/orderApi';
import { Loading, EmptyState, Card, Badge } from '@/components/ui';
import { formatCurrency, formatDateTime, getOrderStatusConfig, getOrderStatusVariant, getPaymentStatusConfig } from '@/utils';

export default function OrdersScreen() {
  const router = useRouter();
  const { data: orders, isLoading } = useGetOrdersQuery({ page: 0, size: 20 });

  if (isLoading) {
    return <Loading fullScreen text="Loading orders..." />;
  }

  return (
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#059669', '#10B981']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView edges={['top']}>
          <View className="px-4 py-4">
            <Text className="text-2xl font-bold text-white mb-1">My Orders</Text>
            <Text className="text-white/90 text-sm">
              {orders?.totalElements || 0} orders placed
            </Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {!orders || orders.content.length === 0 ? (
        <View className="flex-1">
          <EmptyState
            icon={<Ionicons name="receipt-outline" size={64} color="#9CA3AF" />}
            title="No orders yet"
            description="Your completed bid requests will appear here as orders"
            action={{
              label: 'Browse Menu',
              onPress: () => router.push('/(tabs)/explore'),
            }}
          />
        </View>
      ) : (
        <ScrollView className="flex-1 px-4 py-4">
          {orders.content.map((order) => (
            <TouchableOpacity
              key={order.id}
              onPress={() => router.push(`/orders/${order.id}`)}
              activeOpacity={0.7}
              className="bg-white rounded-2xl mb-4 overflow-hidden shadow-sm border border-gray-100"
            >
              <View className="p-5">
                {/* Header */}
                <View className="flex-row items-start justify-between mb-4">
                  <View className="flex-1 mr-3">
                    <View className="flex-row items-center mb-2">
                      <View className="w-10 h-10 rounded-full bg-green-100 items-center justify-center mr-3">
                        <Ionicons name="restaurant" size={20} color="#059669" />
                      </View>
                      <View className="flex-1">
                        <Text className="text-base font-bold text-gray-900 mb-1">
                          {order.eventName}
                        </Text>
                        <Text className="text-xs text-gray-500">
                          Order #{order.orderNumber}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <Badge
                    label={getOrderStatusConfig(order.status).label}
                    variant={getOrderStatusVariant(order.status)}
                  />
                </View>

                {/* Vendor */}
                <View className="bg-gray-50 rounded-xl p-3 mb-4">
                  <View className="flex-row items-center mb-2">
                    <Ionicons name="storefront" size={16} color="#6B7280" />
                    <Text className="text-sm font-bold text-gray-900 ml-2">
                      {order.vendorName}
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Ionicons name="calendar-outline" size={14} color="#9CA3AF" />
                    <Text className="text-xs text-gray-600 ml-1">
                      {order.items.length} items • {formatDateTime(order.eventDate)}
                    </Text>
                  </View>
                </View>

                {/* Amount */}
                <View className="flex-row items-center justify-between pt-3 border-t border-gray-100">
                  <View>
                    <Text className="text-xs text-gray-500 mb-1">Total Amount</Text>
                    <Text className="text-xl font-bold text-green-600">
                      {formatCurrency(order.totalAmount)}
                    </Text>
                  </View>
                  
                  {order.paymentStatus && (
                    <View className={`px-3 py-1.5 rounded-full ${
                      order.paymentStatus === 'FULLY_PAID' ? 'bg-green-100' : 'bg-amber-100'
                    }`}>
                      <Text className={`text-xs font-semibold ${
                        order.paymentStatus === 'FULLY_PAID' ? 'text-green-700' : 'text-amber-700'
                      }`}>
                        {getPaymentStatusConfig(order.paymentStatus).label}
                      </Text>
                    </View>
                  )}
                </View>

                {/* Timeline */}
                {order.status === 'CONFIRMED' && (
                  <View className="mt-3 pt-3 border-t border-gray-100">
                    <View className="flex-row items-center">
                      <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                      <Text className="text-xs text-green-600 ml-2">
                        Order confirmed • Expected on {formatDateTime(order.eventDate)}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
