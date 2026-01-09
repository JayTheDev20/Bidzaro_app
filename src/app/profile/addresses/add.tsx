import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAddAddressMutation } from '@/store/api/userApi';
import { Button, Input } from '@/components/ui';

const addAddressSchema = z.object({
  type: z.enum(['HOME', 'WORK', 'OTHER']),
  label: z.string().optional(),
  addressLine1: z.string().min(1, 'Address is required'),
  addressLine2: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  pincode: z.string().length(6, 'Pincode must be 6 digits'),
  isDefault: z.boolean(),
});

type AddAddressFormData = z.infer<typeof addAddressSchema>;

export default function AddAddressScreen() {
  const router = useRouter();
  const [addAddress, { isLoading }] = useAddAddressMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AddAddressFormData>({
    resolver: zodResolver(addAddressSchema),
    defaultValues: {
      type: 'HOME',
      label: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      isDefault: false,
    },
  });

  const onSubmit = async (data: AddAddressFormData) => {
    try {
      await addAddress(data).unwrap();
      Alert.alert('Success', 'Address added successfully');
      router.back();
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.data?.error?.message || 'Failed to add address'
      );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 px-4 py-4">
        {/* Header */}
        <View className="flex-row items-center mb-6">
          <TouchableOpacity onPress={() => router.back()}>
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-900 ml-3">Add Address</Text>
        </View>

        <Controller
          control={control}
          name="label"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Label (Optional)"
              placeholder="Home, Office, etc."
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.label?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="addressLine1"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Address Line 1"
              placeholder="Street, Area"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.addressLine1?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="addressLine2"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Address Line 2 (Optional)"
              placeholder="Landmark"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
          )}
        />

        <View className="flex-row gap-3">
          <Controller
            control={control}
            name="city"
            render={({ field: { onChange, onBlur, value } }) => (
              <View className="flex-1">
                <Input
                  label="City"
                  placeholder="City"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.city?.message}
                  containerClassName="mb-0"
                />
              </View>
            )}
          />

          <Controller
            control={control}
            name="state"
            render={({ field: { onChange, onBlur, value } }) => (
              <View className="flex-1">
                <Input
                  label="State"
                  placeholder="State"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.state?.message}
                  containerClassName="mb-0"
                />
              </View>
            )}
          />
        </View>

        <Controller
          control={control}
          name="pincode"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Pincode"
              placeholder="123456"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.pincode?.message}
              keyboardType="numeric"
              maxLength={6}
            />
          )}
        />

        <View className="flex-1" />

        <Button
          title="Save Address"
          onPress={handleSubmit(onSubmit)}
          isLoading={isLoading}
          fullWidth
          className="mb-6"
        />
      </ScrollView>
    </SafeAreaView>
  );
}
