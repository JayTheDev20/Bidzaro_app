import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useGetVendorByIdQuery } from '@/store/api/vendorApi';
import { useGetVendorItemsQuery } from '@/store/api/menuApi';
import { Loading, Card, Badge, Button } from '@/components/ui';
import { MenuItemCard } from '@/components/menu/MenuItemCard';

export default function VendorDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { data: vendor, isLoading: vendorLoading } = useGetVendorByIdQuery(id as string);
  const { data: vendorItems, isLoading: itemsLoading } = useGetVendorItemsQuery({
    vendorId: id as string,
  });

  if (vendorLoading || itemsLoading) {
    return <Loading fullScreen text="Loading vendor..." />;
  }

  if (!vendor) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text className="text-gray-600">Vendor not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        {/* Header Image */}
        {vendor.bannerUrl ? (
          <Image
            source={{ uri: vendor.bannerUrl }}
            className="w-full h-48"
            resizeMode="cover"
          />
        ) : (
          <View className="w-full h-48 bg-primary/10 items-center justify-center">
            <Text className="text-6xl">👨‍🍳</Text>
          </View>
        )}

        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute top-4 left-4 bg-white/90 rounded-full p-2"
        >
          <Text className="text-2xl">←</Text>
        </TouchableOpacity>

        <View className="px-4 py-4">
          {/* Vendor Info */}
          <View className="flex-row items-start mb-4">
            {vendor.logoUrl ? (
              <Image
                source={{ uri: vendor.logoUrl }}
                className="w-16 h-16 rounded-lg"
                resizeMode="cover"
              />
            ) : (
              <View className="w-16 h-16 bg-gray-200 rounded-lg items-center justify-center">
                <Text className="text-3xl">👨‍🍳</Text>
              </View>
            )}

            <View className="flex-1 ml-3">
              <Text className="text-2xl font-bold text-gray-900 mb-1">
                {vendor.businessName}
              </Text>
              
              <View className="flex-row items-center mb-2">
                <Text className="text-yellow-500 mr-1">⭐</Text>
                <Text className="text-base font-medium text-gray-900 mr-1">
                  {vendor.averageRating.toFixed(1)}
                </Text>
                <Text className="text-sm text-gray-500">
                  ({vendor.totalReviews} reviews)
                </Text>
              </View>
            </View>
          </View>

          {/* Description */}
          {vendor.description && (
            <Card variant="outlined" className="mb-4">
              <View className="p-4">
                <Text className="text-gray-700">{vendor.description}</Text>
              </View>
            </Card>
          )}

          {/* Info Cards */}
          <View className="flex-row gap-2 mb-4">
            <Card variant="outlined" className="flex-1">
              <View className="p-3 items-center">
                <Text className="text-2xl mb-1">📍</Text>
                <Text className="text-xs text-gray-600 text-center">
                  {vendor.serviceRadius}km radius
                </Text>
              </View>
            </Card>

            <Card variant="outlined" className="flex-1">
              <View className="p-3 items-center">
                <Text className="text-2xl mb-1">💰</Text>
                <Text className="text-xs text-gray-600 text-center">
                  Min ₹{vendor.minimumOrderValue}
                </Text>
              </View>
            </Card>
          </View>

          {/* Cuisines */}
          <View className="mb-4">
            <Text className="text-base font-semibold text-gray-900 mb-2">Cuisines</Text>
            <View className="flex-row flex-wrap gap-2">
              {vendor.cuisineTypes.map((cuisine, index) => (
                <Badge key={index} label={cuisine} variant="info" />
              ))}
            </View>
          </View>

          {/* Address */}
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-base font-semibold text-gray-900 mb-2">Address</Text>
              <Text className="text-gray-700">
                {vendor.address.addressLine1}
                {vendor.address.addressLine2 && `, ${vendor.address.addressLine2}`}
                {'\n'}
                {vendor.address.city}, {vendor.address.state} - {vendor.address.pincode}
              </Text>
            </View>
          </Card>

          {/* Menu Items */}
          <View className="mb-4">
            <Text className="text-lg font-semibold text-gray-900 mb-3">Menu Items</Text>
            {vendorItems?.map((vendorItem) => (
              <MenuItemCard
                key={vendorItem.id}
                item={vendorItem.menuItem}
                onPress={() => router.push(`/menu/item/${vendorItem.menuItemId}`)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Contact Footer */}
      <View className="bg-white border-t border-gray-200 px-4 py-3 flex-row gap-2">
        <Button
          title="Call"
          onPress={() => {}}
          variant="outline"
          className="flex-1"
          leftIcon={<Text className="text-xl">📞</Text>}
        />
        <Button
          title="Chat"
          onPress={() => {}}
          className="flex-1"
          leftIcon={<Text className="text-xl">💬</Text>}
        />
      </View>
    </SafeAreaView>
  );
}
