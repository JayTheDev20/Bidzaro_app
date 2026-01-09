import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#F59E0B', '#FBBF24']}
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
              <Text className="text-xl font-bold text-white">Support</Text>
              <Text className="text-white/90 text-sm">{tickets?.totalElements || 0} tickets</Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {!tickets || tickets.content.length === 0 ? (
        <View className="flex-1">
          <EmptyState
            icon={<Ionicons name="chatbubbles-outline" size={64} color="#9CA3AF" />}
            title="No support tickets"
            description="Need help? Create a support ticket and we'll assist you"
            action={{
              label: 'Create Ticket',
              onPress: () => router.push('/profile/support/create'),
            }}
          />
        </View>
      ) : (
        <>
          <ScrollView className="flex-1 px-4 py-4">
            {tickets.content.map((ticket) => (
              <TouchableOpacity
                key={ticket.id}
                onPress={() => router.push(`/profile/support/${ticket.id}`)}
                activeOpacity={0.7}
                className="bg-white rounded-2xl mb-4 p-5 shadow-sm border border-gray-100"
              >
                <View className="flex-row items-start justify-between mb-3">
                  <View className="flex-1 mr-3">
                    <Text className="text-base font-bold text-gray-900 mb-1">
                      {ticket.subject}
                    </Text>
                    <Text className="text-sm text-gray-600 mb-2" numberOfLines={2}>
                      {ticket.description}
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

                <View className="flex-row items-center justify-between pt-3 border-t border-gray-100">
                  <Text className="text-xs text-gray-500">
                    Ticket #{ticket.id}
                  </Text>
                  <Text className="text-xs text-gray-500">
                    {formatDateTime(ticket.createdAt)}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View className="bg-white border-t border-gray-200 px-4 py-3">
            <TouchableOpacity 
              onPress={() => router.push('/profile/support/create')}
              activeOpacity={0.8}
              className="overflow-hidden rounded-2xl shadow-lg"
            >
              <LinearGradient
                colors={['#F59E0B', '#FBBF24']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="py-4 items-center"
              >
                <Text className="text-white font-bold text-base">Create New Ticket</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}
