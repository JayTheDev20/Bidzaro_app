import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGetUserAddressesQuery, useDeleteAddressMutation } from '@/store/api/userApi';
import { Loading, EmptyState, Card, Button } from '@/components/ui';

export default function AddressesScreen() {
  const router = useRouter();
  const { data: addresses, isLoading } = useGetUserAddressesQuery();
  const [deleteAddress] = useDeleteAddressMutation();

  const handleDeleteAddress = (id: string) => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this address?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteAddress(id).unwrap();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete address');
            }
          },
        },
      ]
    );
  };

  if (isLoading) {
    return <Loading fullScreen text="Loading addresses..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-4 border-b border-gray-200">
        <View className="flex-row items-center justify-between">
          <TouchableOpacity onPress={() => router.back()}>
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-900">My Addresses</Text>
          <View className="w-8" />
        </View>
      </View>

      {!addresses || addresses.length === 0 ? (
        <EmptyState
          icon={<Text className="text-6xl">📍</Text>}
          title="No addresses saved"
          description="Add an address for faster checkout"
          action={{
            label: 'Add Address',
            onPress: () => router.push('/profile/addresses/add'),
          }}
        />
      ) : (
        <>
          <ScrollView className="flex-1 px-4 py-4">
            {addresses.map((address) => (
              <Card key={address.id} variant="outlined" className="mb-4">
                <View className="p-4">
                  <View className="flex-row items-start justify-between mb-2">
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-gray-900 mb-1">
                        {address.label || 'Address'}
                      </Text>
                      <Text className="text-sm text-gray-700">
                        {address.addressLine1}
                        {address.addressLine2 && `, ${address.addressLine2}`}
                        {'\n'}
                        {address.city}, {address.state} - {address.pincode}
                      </Text>
                    </View>
                    {address.isDefault && (
                      <View className="bg-primary/10 px-2 py-1 rounded">
                        <Text className="text-xs text-primary font-medium">Default</Text>
                      </View>
                    )}
                  </View>

                  <View className="flex-row gap-2 mt-3">
                    <Button
                      title="Edit"
                      onPress={() => router.push(`/profile/addresses/edit/${address.id}`)}
                      variant="outline"
                      size="sm"
                      className="flex-1"
                    />
                    <Button
                      title="Delete"
                      onPress={() => handleDeleteAddress(address.id)}
                      variant="outline"
                      size="sm"
                      className="flex-1"
                    />
                  </View>
                </View>
              </Card>
            ))}
          </ScrollView>

          <View className="bg-white border-t border-gray-200 px-4 py-3">
            <Button
              title="Add New Address"
              onPress={() => router.push('/profile/addresses/add')}
              fullWidth
            />
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
