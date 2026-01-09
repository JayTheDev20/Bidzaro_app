import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGetBidRequestsQuery } from '@/store/api/bidApi';
import { Loading, EmptyState, Card, Badge } from '@/components/ui';
import { formatDate, formatCurrency } from '@/utils';
import { getBidStatusConfig, getTimeRemaining } from '@/utils/status';

export default function BidsScreen() {
  const router = useRouter();
  const { data: bidRequests, isLoading } = useGetBidRequestsQuery({ page: 0, size: 20 });

  if (isLoading) {
    return <Loading fullScreen text="Loading bids..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 py-4 border-b border-gray-200">
        <View className="flex-row items-center justify-between">
          <Text className="text-2xl font-bold text-gray-900">My Bids</Text>
          <TouchableOpacity
            onPress={() => router.push('/bids/create')}
            className="bg-primary px-4 py-2 rounded-lg"
          >
            <Text className="text-white font-semibold">+ Create Bid</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-4">
        {!bidRequests || bidRequests.content.length === 0 ? (
          <EmptyState
            icon={<Text className="text-6xl">📋</Text>}
            title="No bids yet"
            description="Create your first bid request to get quotes from vendors"
            action={{
              label: 'Create Bid',
              onPress: () => router.push('/bids/create'),
            }}
          />
        ) : (
          bidRequests.content.map((bid) => {
            const statusConfig = getBidStatusConfig(bid.status);
            const timeRemaining = getTimeRemaining(bid.expiresAt);

            return (
              <Card
                key={bid.id}
                onPress={() => router.push(`/bids/${bid.id}`)}
                variant="elevated"
                className="mb-4"
              >
                <View className="p-4">
                  <View className="flex-row items-start justify-between mb-2">
                    <View className="flex-1 mr-2">
                      <Text className="text-lg font-semibold text-gray-900 mb-1">
                        {bid.eventName}
                      </Text>
                      <Text className="text-sm text-gray-600">
                        {formatDate(bid.eventDate)} at {bid.eventTime}
                      </Text>
                    </View>
                    <Badge
                      label={statusConfig.label}
                      variant={
                        bid.status === 'OPEN' ? 'success' :
                        bid.status === 'ACCEPTED' ? 'info' :
                        bid.status === 'EXPIRED' ? 'default' : 'error'
                      }
                    />
                  </View>

                  <View className="flex-row items-center mb-2">
                    <Text className="text-sm text-gray-600 mr-4">
                      👥 {bid.guestCount} guests
                    </Text>
                    <Text className="text-sm text-gray-600">
                      📍 {bid.venue.city}
                    </Text>
                  </View>

                  {bid.status === 'OPEN' && !timeRemaining.isExpired && (
                    <View className="bg-yellow-50 px-3 py-2 rounded-lg mt-2">
                      <Text className="text-yellow-800 text-sm font-medium">
                        ⏱️ {timeRemaining.formatted}
                      </Text>
                    </View>
                  )}
                </View>
              </Card>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
