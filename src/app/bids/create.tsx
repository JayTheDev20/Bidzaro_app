import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card } from '@/components/ui';
import { useGetGroupedCartQuery } from '@/store/api/cartApi';
import { useCreateBidRequestMutation } from '@/store/api/bidApi';
import { createBidRequestSchema, type CreateBidRequestFormData } from '@/schemas/bidSchemas';
import { formatCurrency } from '@/utils';

export default function CreateBidScreen() {
  const router = useRouter();
  const { data: groupedCart } = useGetGroupedCartQuery();
  const [createBidRequest, { isLoading }] = useCreateBidRequestMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateBidRequestFormData>({
    resolver: zodResolver(createBidRequestSchema),
    defaultValues: {
      eventName: '',
      eventDate: '',
      eventTime: '',
      guestCount: 10,
      venue: {
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        pincode: '',
      },
      requirements: '',
    },
  });

  const onSubmit = async (data: CreateBidRequestFormData) => {
    if (!groupedCart || groupedCart.length === 0) {
      Alert.alert('Error', 'Please add items to cart first');
      return;
    }

    try {
      // Transform cart items to bid request items
      const items = groupedCart.flatMap(group =>
        group.items.map(item => ({
          vendorItemId: item.vendorItemId,
          quantity: item.quantity,
          customizations: item.customizations?.map(c => ({
            customizationId: c.customizationId,
            optionId: c.optionId,
          })),
        }))
      );

      const bidRequest = await createBidRequest({
        ...data,
        items,
      }).unwrap();

      Alert.alert(
        'Success',
        'Bid request created! Vendors will send you quotes within 72 hours.',
        [
          {
            text: 'OK',
            onPress: () => router.push(`/bids/${bidRequest.id}`),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.data?.error?.message || 'Failed to create bid request'
      );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 px-4 py-4">
        {/* Header */}
        <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <Text className="text-2xl">←</Text>
        </TouchableOpacity>

        <Text className="text-2xl font-bold text-gray-900 mb-2">Create Bid Request</Text>
        <Text className="text-sm text-gray-600 mb-6">
          Get quotes from multiple vendors for your event
        </Text>

        {/* Event Details */}
        <Card variant="outlined" className="mb-4">
          <View className="p-4">
            <Text className="text-lg font-semibold text-gray-900 mb-3">Event Details</Text>

            <Controller
              control={control}
              name="eventName"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Event Name"
                  placeholder="e.g., Birthday Party, Wedding"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.eventName?.message}
                />
              )}
            />

            <View className="flex-row gap-3">
              <Controller
                control={control}
                name="eventDate"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className="flex-1">
                    <Input
                      label="Date"
                      placeholder="YYYY-MM-DD"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.eventDate?.message}
                      containerClassName="mb-0"
                    />
                  </View>
                )}
              />

              <Controller
                control={control}
                name="eventTime"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className="flex-1">
                    <Input
                      label="Time"
                      placeholder="HH:MM"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.eventTime?.message}
                      containerClassName="mb-0"
                    />
                  </View>
                )}
              />
            </View>

            <Controller
              control={control}
              name="guestCount"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Number of Guests"
                  placeholder="50"
                  value={value?.toString()}
                  onChangeText={(text) => onChange(parseInt(text) || 0)}
                  onBlur={onBlur}
                  error={errors.guestCount?.message}
                  keyboardType="numeric"
                />
              )}
            />
          </View>
        </Card>

        {/* Venue */}
        <Card variant="outlined" className="mb-4">
          <View className="p-4">
            <Text className="text-lg font-semibold text-gray-900 mb-3">Venue Address</Text>

            <Controller
              control={control}
              name="venue.addressLine1"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Address Line 1"
                  placeholder="Street, Area"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.venue?.addressLine1?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="venue.addressLine2"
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
                name="venue.city"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className="flex-1">
                    <Input
                      label="City"
                      placeholder="City"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.venue?.city?.message}
                      containerClassName="mb-0"
                    />
                  </View>
                )}
              />

              <Controller
                control={control}
                name="venue.state"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View className="flex-1">
                    <Input
                      label="State"
                      placeholder="State"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      error={errors.venue?.state?.message}
                      containerClassName="mb-0"
                    />
                  </View>
                )}
              />
            </View>

            <Controller
              control={control}
              name="venue.pincode"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Pincode"
                  placeholder="123456"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.venue?.pincode?.message}
                  keyboardType="numeric"
                  maxLength={6}
                />
              )}
            />
          </View>
        </Card>

        {/* Requirements */}
        <Card variant="outlined" className="mb-4">
          <View className="p-4">
            <Text className="text-lg font-semibold text-gray-900 mb-3">Requirements</Text>

            <Controller
              control={control}
              name="requirements"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Additional Requirements"
                  placeholder="Special instructions, dietary requirements, etc."
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.requirements?.message}
                  multiline
                  numberOfLines={4}
                  className="h-24"
                />
              )}
            />
          </View>
        </Card>

        {/* Cart Summary */}
        {groupedCart && groupedCart.length > 0 && (
          <Card variant="outlined" className="mb-6">
            <View className="p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-3">Cart Items</Text>
              {groupedCart.map((group) => (
                <View key={group.vendorId} className="mb-2">
                  <Text className="text-sm font-medium text-gray-900">{group.vendorName}</Text>
                  <Text className="text-sm text-gray-600">
                    {group.itemCount} items • {formatCurrency(group.subtotal)}
                  </Text>
                </View>
              ))}
            </View>
          </Card>
        )}

        <Button
          title="Create Bid Request"
          onPress={handleSubmit(onSubmit)}
          isLoading={isLoading}
          fullWidth
          className="mb-6"
        />
      </ScrollView>
    </SafeAreaView>
  );
}
