import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#8B5CF6', '#A78BFA']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="absolute top-0 left-0 right-0 h-48"
      />
      
      <SafeAreaView edges={['top']} className="flex-1">
        <View className="px-6 pt-6 pb-4 flex-row items-center justify-between">
          <View>
            <Text className="text-white text-3xl font-bold">My Bids</Text>
            <Text className="text-white/90 text-base mt-1">Track your bid requests</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/bids/create')}
            activeOpacity={0.8}
            className="bg-white/20 backdrop-blur-md rounded-2xl px-5 py-3 shadow-lg"
          >
            <View className="flex-row items-center">
              <Ionicons name="add-circle-outline" size={20} color="white" />
              <Text className="text-white font-bold ml-2">Create</Text>
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1 px-6 pt-4" showsVerticalScrollIndicator={false}>
          {!bidRequests || bidRequests.content.length === 0 ? (
            <View className="bg-white rounded-3xl p-8 mt-4">
              <EmptyState
                icon={<Ionicons name="document-text-outline" size={64} color="#9CA3AF" />}
                title="No bids yet"
                description="Create your first bid request to get quotes from vendors"
                action={{
                  label: 'Create Bid',
                  onPress: () => router.push('/bids/create'),
                }}
              />
            </View>
          ) : (
            bidRequests.content.map((bid) => {
              const statusConfig = getBidStatusConfig(bid.status);
              const timeRemaining = getTimeRemaining(bid.expiresAt);

              return (
                <TouchableOpacity
                  key={bid.id}
                  onPress={() => router.push(`/bids/${bid.id}`)}
                  activeOpacity={0.7}
                  className="mb-4"
                >
                  <View className="bg-white rounded-2xl shadow-md shadow-black/5 overflow-hidden">
                    <View className="p-5">
                      <View className="flex-row items-start justify-between mb-3">
                        <View className="flex-1 mr-3">
                          <Text className="text-lg font-bold text-gray-900 mb-1">
                            {bid.eventName}
                          </Text>
                          <View className="flex-row items-center">
                            <Ionicons name="calendar-outline" size={14} color="#9CA3AF" />
                            <Text className="text-sm text-gray-600 ml-1">
                              {formatDate(bid.eventDate)} at {bid.eventTime}
                            </Text>
                          </View>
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

                      <View className="flex-row items-center mb-3">
                        <View className="flex-row items-center mr-4 bg-gray-50 px-3 py-2 rounded-lg">
                          <Ionicons name="people-outline" size={16} color="#6B7280" />
                          <Text className="text-sm text-gray-700 ml-1 font-medium">
                            {bid.guestCount} guests
                          </Text>
                        </View>
                        <View className="flex-row items-center bg-gray-50 px-3 py-2 rounded-lg">
                          <Ionicons name="location-outline" size={16} color="#6B7280" />
                          <Text className="text-sm text-gray-700 ml-1 font-medium">
                            {bid.venue.city}
                          </Text>
                        </View>
                      </View>

                      {bid.status === 'OPEN' && !timeRemaining.isExpired && (
                        <View className="bg-yellow-50 border border-yellow-100 px-4 py-3 rounded-xl">
                          <View className="flex-row items-center">
                            <Ionicons name="time-outline" size={16} color="#F59E0B" />
                            <Text className="text-yellow-800 text-sm font-semibold ml-2">
                              {timeRemaining.formatted}
                            </Text>
                          </View>
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
