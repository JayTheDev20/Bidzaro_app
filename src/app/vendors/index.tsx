import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGetVendorsQuery } from '@/store/api/vendorApi';
import { Loading, EmptyState, Card, Badge } from '@/components/ui';

export default function VendorsScreen() {
  const router = useRouter();
  const { data: vendors, isLoading } = useGetVendorsQuery({ page: 0, size: 20 });

  if (isLoading) {
    return <Loading fullScreen text="Loading vendors..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 py-4 border-b border-gray-200">
        <Text className="text-2xl font-bold text-gray-900">Vendors</Text>
        <Text className="text-sm text-gray-600">
          {vendors?.totalElements || 0} vendors available
        </Text>
      </View>

      {!vendors || vendors.content.length === 0 ? (
        <EmptyState
          icon={<Text className="text-6xl">👨‍🍳</Text>}
          title="No vendors found"
          description="Check back later for available vendors"
        />
      ) : (
        <ScrollView className="flex-1 px-4 py-4">
          {vendors.content.map((vendor) => (
            <Card
              key={vendor.id}
              onPress={() => router.push(`/vendors/${vendor.id}`)}
              variant="elevated"
              className="mb-4"
            >
              <View className="p-4">
                <View className="flex-row">
                  {vendor.logoUrl ? (
                    <Image
                      source={{ uri: vendor.logoUrl }}
                      className="w-20 h-20 rounded-lg"
                      resizeMode="cover"
                    />
                  ) : (
                    <View className="w-20 h-20 bg-primary/10 rounded-lg items-center justify-center">
                      <Text className="text-3xl">👨‍🍳</Text>
                    </View>
                  )}

                  <View className="flex-1 ml-3">
                    <Text className="text-lg font-semibold text-gray-900 mb-1">
                      {vendor.businessName}
                    </Text>
                    
                    <View className="flex-row items-center mb-2">
                      <Text className="text-yellow-500 mr-1">⭐</Text>
                      <Text className="text-sm font-medium text-gray-900 mr-1">
                        {vendor.averageRating.toFixed(1)}
                      </Text>
                      <Text className="text-sm text-gray-500">
                        ({vendor.totalReviews} reviews)
                      </Text>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {vendor.cuisineTypes.map((cuisine, index) => (
                        <Badge
                          key={index}
                          label={cuisine}
                          variant="default"
                          size="sm"
                        />
                      ))}
                    </ScrollView>

                    <Text className="text-xs text-gray-500 mt-2">
                      📍 {vendor.address.city}, {vendor.address.state}
                    </Text>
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
