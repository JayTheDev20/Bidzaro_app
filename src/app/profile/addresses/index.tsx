import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#EC4899', '#F472B6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <SafeAreaView edges={['top']}>
          <View className="px-4 py-4 flex-row items-center">
            <TouchableOpacity 
              onPress={() => router.back()} 
              className="w-10 h-10 rounded-full bg-white/20 items-center justify-center mr-4"
            >
              <Ionicons name="arrow-back" size={20} color="white" />
            </TouchableOpacity>
            <View className="flex-1">
              <Text className="text-xl font-bold text-white">My Addresses</Text>
              <Text className="text-white/90 text-sm">{addresses?.length || 0} saved addresses</Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {!addresses || addresses.length === 0 ? (
        <View className="flex-1">
          <EmptyState
            icon={<Ionicons name="location-outline" size={64} color="#9CA3AF" />}
            title="No addresses saved"
            description="Add an address for faster checkout"
            action={{
              label: 'Add Address',
              onPress: () => router.push('/profile/addresses/add'),
            }}
          />
        </View>
      ) : (
        <>
          <ScrollView className="flex-1 px-4 py-4">
            {addresses.map((address) => (
              <TouchableOpacity 
                key={address.id} 
                activeOpacity={0.7}
                className="bg-white rounded-2xl mb-4 p-5 shadow-sm border border-gray-100"
              >
                <View className="flex-row items-start justify-between mb-3">
                  <View className="flex-row items-center flex-1">
                    <View className="w-10 h-10 rounded-full bg-pink-100 items-center justify-center mr-3">
                      <Ionicons name="home" size={20} color="#EC4899" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-base font-bold text-gray-900 mb-1">
                        {address.type || 'Address'}
                      </Text>
                      {address.isDefault && (
                        <View className="bg-pink-100 px-2 py-1 rounded-full self-start">
                          <Text className="text-xs text-pink-600 font-semibold">Default</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>

                <Text className="text-sm text-gray-700 mb-4 leading-5">
                  {address.addressLine1}
                  {address.addressLine2 && `, ${address.addressLine2}`}
                  {'\n'}
                  {address.city}, {address.state} - {address.pincode}
                </Text>

                <View className="flex-row gap-2">
                  <TouchableOpacity
                    onPress={() => router.push(`/profile/addresses/edit/${address.id}`)}
                    className="flex-1 bg-gray-100 rounded-xl py-3 items-center"
                  >
                    <Text className="text-gray-700 font-semibold">Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDeleteAddress(address.id)}
                    className="flex-1 bg-red-50 rounded-xl py-3 items-center"
                  >
                    <Text className="text-red-600 font-semibold">Delete</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View className="bg-white border-t border-gray-200 px-4 py-3">
            <TouchableOpacity 
              onPress={() => router.push('/profile/addresses/add')}
              activeOpacity={0.8}
              className="overflow-hidden rounded-2xl shadow-lg"
            >
              <LinearGradient
                colors={['#EC4899', '#F472B6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="py-4 items-center"
              >
                <Text className="text-white font-bold text-base">Add New Address</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}
