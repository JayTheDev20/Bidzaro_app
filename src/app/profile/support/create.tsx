import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCreateSupportTicketMutation } from '@/store/api/supportApi';
import { Button, Input, Card } from '@/components/ui';

const createTicketSchema = z.object({
  subject: z.string().min(1, 'Subject is required'),
  category: z.enum(['GENERAL', 'TECHNICAL', 'BILLING', 'ORDER', 'ACCOUNT']),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type CreateTicketFormData = z.infer<typeof createTicketSchema>;

const categories = [
  { value: 'GENERAL', label: 'General Inquiry' },
  { value: 'TECHNICAL', label: 'Technical Issue' },
  { value: 'BILLING', label: 'Billing' },
  { value: 'ORDER', label: 'Order Related' },
  { value: 'ACCOUNT', label: 'Account Issue' },
];

export default function CreateSupportTicketScreen() {
  const router = useRouter();
  const [createTicket, { isLoading }] = useCreateSupportTicketMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<CreateTicketFormData>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      subject: '',
      category: 'GENERAL',
      message: '',
    },
  });

  const selectedCategory = watch('category');

  const onSubmit = async (data: CreateTicketFormData) => {
    try {
      // Map local form shape to API CreateTicketRequest
      const categoryMap: Record<string, import('@/types').TicketCategory> = {
        GENERAL: 'OTHER',
        TECHNICAL: 'TECHNICAL_ISSUE',
        BILLING: 'PAYMENT_ISSUE',
        ORDER: 'ORDER_ISSUE',
        ACCOUNT: 'ACCOUNT_ISSUE',
      };

      const payload: import('@/types').CreateTicketRequest = {
        subject: data.subject,
        description: data.message,
        category: categoryMap[data.category as string] || 'OTHER',
        priority: 'MEDIUM',
      };

      const ticket = await createTicket(payload).unwrap();
      Alert.alert(
        'Success',
        'Support ticket created successfully. We will respond soon.',
        [
          {
            text: 'OK',
            onPress: () => router.replace(`/profile/support/${ticket.id}`),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.data?.error?.message || 'Failed to create support ticket'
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
          <Text className="text-xl font-bold text-gray-900 ml-3">Create Support Ticket</Text>
        </View>

        {/* Category Selection */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">Category</Text>
          <View className="flex-row flex-wrap gap-2">
            {categories.map((category) => (
              <TouchableOpacity
                key={category.value}
                onPress={() => setValue('category', category.value as any)}
                className={`px-4 py-2 rounded-lg border ${
                  selectedCategory === category.value
                    ? 'bg-primary border-primary'
                    : 'bg-white border-gray-300'
                }`}
              >
                <Text
                  className={`text-sm font-medium ${
                    selectedCategory === category.value
                      ? 'text-white'
                      : 'text-gray-700'
                  }`}
                >
                  {category.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Controller
          control={control}
          name="subject"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Subject"
              placeholder="Brief description of your issue"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.subject?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="message"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Message"
              placeholder="Describe your issue in detail..."
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.message?.message}
              multiline
              numberOfLines={8}
              className="h-32"
            />
          )}
        />

        {/* Info Card */}
        <Card variant="outlined" className="mb-6">
          <View className="p-4">
            <View className="flex-row items-start">
              <Text className="text-2xl mr-3">ℹ️</Text>
              <View className="flex-1">
                <Text className="text-sm font-medium text-gray-900 mb-1">
                  Response Time
                </Text>
                <Text className="text-xs text-gray-600">
                  Our support team typically responds within 24 hours during business days.
                </Text>
              </View>
            </View>
          </View>
        </Card>

        <Button
          title="Submit Ticket"
          onPress={handleSubmit(onSubmit)}
          isLoading={isLoading}
          fullWidth
          className="mb-6"
        />
      </ScrollView>
    </SafeAreaView>
  );
}
