import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGetSupportTicketsQuery } from '@/store/api/supportApi';
import { Loading, EmptyState, Card, Badge, Button } from '@/components/ui';
import { formatDateTime } from '@/utils';

export default function SupportScreen() {
  const router = useRouter();
  const { data: tickets, isLoading } = useGetSupportTicketsQuery({ page: 0, size: 20 });

  if (isLoading) {
    return <Loading fullScreen text="Loading support tickets..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-4 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()} className="mb-3">
          <Text className="text-2xl">←</Text>
        </TouchableOpacity>
        
        <Text className="text-2xl font-bold text-gray-900 mb-2">Support</Text>
        <Text className="text-sm text-gray-600">
          {tickets?.totalElements || 0} tickets
        </Text>
      </View>

      {!tickets || tickets.content.length === 0 ? (
        <EmptyState
          icon={<Text className="text-6xl">💬</Text>}
          title="No support tickets"
          description="Need help? Create a support ticket and we'll assist you"
          action={{
            label: 'Create Ticket',
            onPress: () => router.push('/profile/support/create'),
          }}
        />
      ) : (
        <>
          <ScrollView className="flex-1 px-4 py-4">
            {tickets.content.map((ticket) => (
              <Card
                key={ticket.id}
                onPress={() => router.push(`/profile/support/${ticket.id}`)}
                variant="outlined"
                className="mb-4"
              >
                <View className="p-4">
                  <View className="flex-row items-start justify-between mb-2">
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-gray-900 mb-1">
                        {ticket.subject}
                      </Text>
                      <Text className="text-sm text-gray-600 mb-2" numberOfLines={2}>
                        {ticket.message}
                      </Text>
                    </View>
                    <Badge
                      label={ticket.status}
                      variant={
                        ticket.status === 'OPEN' ? 'warning' :
                        ticket.status === 'IN_PROGRESS' ? 'info' :
                        ticket.status === 'RESOLVED' ? 'success' : 'default'
                      }
                      size="sm"
                    />
                  </View>

                  <View className="flex-row items-center justify-between">
                    <Text className="text-xs text-gray-500">
                      Ticket #{ticket.ticketNumber}
                    </Text>
                    <Text className="text-xs text-gray-500">
                      {formatDateTime(ticket.createdAt)}
                    </Text>
                  </View>
                </View>
              </Card>
            ))}
          </ScrollView>

          <View className="bg-white border-t border-gray-200 px-4 py-3">
            <Button
              title="Create New Ticket"
              onPress={() => router.push('/profile/support/create')}
              fullWidth
            />
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
