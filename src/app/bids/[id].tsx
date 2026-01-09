import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  useGetBidRequestByIdQuery,
  useCancelBidRequestMutation,
  useAcceptProposalMutation,
} from '@/store/api/bidApi';
import { Loading, Card, Button, Badge } from '@/components/ui';
import { formatCurrency, formatDateTime, getBidStatusColor } from '@/utils';

export default function BidDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { data: bidRequest, isLoading } = useGetBidRequestByIdQuery(id as string);
  const [cancelBidRequest] = useCancelBidRequestMutation();
  const [acceptProposal] = useAcceptProposalMutation();
  const [selectedProposal, setSelectedProposal] = useState<string | null>(null);

  const handleCancelBid = () => {
    Alert.alert(
      'Cancel Bid Request',
      'Are you sure you want to cancel this bid request?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: async () => {
            try {
              await cancelBidRequest(id as string).unwrap();
              Alert.alert('Success', 'Bid request cancelled');
              router.back();
            } catch (error) {
              Alert.alert('Error', 'Failed to cancel bid request');
            }
          },
        },
      ]
    );
  };

  const handleAcceptProposal = async (proposalId: string) => {
    Alert.alert(
      'Accept Proposal',
      'Are you sure you want to accept this proposal?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Accept',
          onPress: async () => {
            try {
              await acceptProposal({ bidRequestId: id as string, proposalId }).unwrap();
              Alert.alert('Success', 'Proposal accepted! Redirecting to payment...');
              router.push('/orders');
            } catch (error) {
              Alert.alert('Error', 'Failed to accept proposal');
            }
          },
        },
      ]
    );
  };

  if (isLoading) {
    return <Loading fullScreen text="Loading bid details..." />;
  }

  if (!bidRequest) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text className="text-gray-600">Bid request not found</Text>
      </SafeAreaView>
    );
  }

  const canCancel = bidRequest.status === 'PENDING' || bidRequest.status === 'OPEN';
  const hasProposals = bidRequest.proposals && bidRequest.proposals.length > 0;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="bg-white px-4 py-4 border-b border-gray-200">
          <TouchableOpacity onPress={() => router.back()} className="mb-3">
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>

          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-2xl font-bold text-gray-900">{bidRequest.eventName}</Text>
            <Badge
              label={bidRequest.status}
              variant={getBidStatusColor(bidRequest.status)}
            />
          </View>

          <Text className="text-sm text-gray-600">
            {formatDateTime(bidRequest.eventDate)} • {bidRequest.guestCount} guests
          </Text>
        </View>

        <View className="px-4 py-4">
          {/* Event Details */}
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-3">Event Details</Text>
              
              <View className="mb-2">
                <Text className="text-xs text-gray-500 mb-1">Venue</Text>
                <Text className="text-sm text-gray-900">
                  {bidRequest.venue.addressLine1}
                  {bidRequest.venue.addressLine2 && `, ${bidRequest.venue.addressLine2}`}
                  {'\n'}
                  {bidRequest.venue.city}, {bidRequest.venue.state} - {bidRequest.venue.pincode}
                </Text>
              </View>

              {bidRequest.requirements && (
                <View className="mb-2">
                  <Text className="text-xs text-gray-500 mb-1">Requirements</Text>
                  <Text className="text-sm text-gray-900">{bidRequest.requirements}</Text>
                </View>
              )}

              <View className="flex-row justify-between">
                <View>
                  <Text className="text-xs text-gray-500 mb-1">Created</Text>
                  <Text className="text-sm text-gray-900">
                    {formatDateTime(bidRequest.createdAt)}
                  </Text>
                </View>
                {bidRequest.expiresAt && (
                  <View>
                    <Text className="text-xs text-gray-500 mb-1">Expires</Text>
                    <Text className="text-sm text-gray-900">
                      {formatDateTime(bidRequest.expiresAt)}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </Card>

          {/* Items */}
          <Card variant="outlined" className="mb-4">
            <View className="p-4">
              <Text className="text-lg font-semibold text-gray-900 mb-3">Requested Items</Text>
              {bidRequest.items.map((item, index) => (
                <View key={index} className="mb-3 pb-3 border-b border-gray-100 last:border-0">
                  <Text className="text-sm font-medium text-gray-900 mb-1">
                    {item.menuItemName}
                  </Text>
                  <Text className="text-xs text-gray-600">Quantity: {item.quantity}</Text>
                  {item.customizations && item.customizations.length > 0 && (
                    <Text className="text-xs text-gray-500 mt-1">
                      {item.customizations.map(c => c.optionName).join(', ')}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </Card>

          {/* Proposals */}
          {hasProposals && (
            <View className="mb-4">
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-lg font-semibold text-gray-900">
                  Vendor Proposals ({bidRequest.proposals!.length})
                </Text>
                {bidRequest.proposals!.length > 1 && (
                  <Button
                    title="Compare"
                    onPress={() => router.push(`/bids/${id}/compare`)}
                    variant="outline"
                    size="sm"
                  />
                )}
              </View>

              {bidRequest.proposals!.map((proposal) => (
                <Card
                  key={proposal.id}
                  variant="elevated"
                  className="mb-3"
                  onPress={() => setSelectedProposal(
                    selectedProposal === proposal.id ? null : proposal.id
                  )}
                >
                  <View className="p-4">
                    <View className="flex-row items-start justify-between mb-2">
                      <View className="flex-1">
                        <Text className="text-base font-semibold text-gray-900 mb-1">
                          {proposal.vendorName}
                        </Text>
                        <View className="flex-row items-center">
                          <Text className="text-yellow-500 mr-1">⭐</Text>
                          <Text className="text-sm text-gray-600">
                            {proposal.vendorRating.toFixed(1)}
                          </Text>
                        </View>
                      </View>
                      <Badge
                        label={proposal.status}
                        variant={proposal.status === 'PENDING' ? 'warning' : 'success'}
                      />
                    </View>

                    <View className="flex-row items-center justify-between mb-3">
                      <Text className="text-2xl font-bold text-primary">
                        {formatCurrency(proposal.totalAmount)}
                      </Text>
                      <Text className="text-sm text-gray-600">
                        Valid till {formatDateTime(proposal.validUntil)}
                      </Text>
                    </View>

                    {selectedProposal === proposal.id && (
                      <>
                        {proposal.notes && (
                          <View className="mb-3 p-3 bg-gray-50 rounded-lg">
                            <Text className="text-xs text-gray-500 mb-1">Notes from vendor</Text>
                            <Text className="text-sm text-gray-700">{proposal.notes}</Text>
                          </View>
                        )}

                        <View className="space-y-1 mb-3">
                          <View className="flex-row justify-between">
                            <Text className="text-sm text-gray-600">Item Cost</Text>
                            <Text className="text-sm text-gray-900">
                              {formatCurrency(proposal.itemCost)}
                            </Text>
                          </View>
                          <View className="flex-row justify-between">
                            <Text className="text-sm text-gray-600">Service Charges</Text>
                            <Text className="text-sm text-gray-900">
                              {formatCurrency(proposal.serviceCharges)}
                            </Text>
                          </View>
                          <View className="flex-row justify-between">
                            <Text className="text-sm text-gray-600">Taxes</Text>
                            <Text className="text-sm text-gray-900">
                              {formatCurrency(proposal.taxes)}
                            </Text>
                          </View>
                          {proposal.discount > 0 && (
                            <View className="flex-row justify-between">
                              <Text className="text-sm text-green-600">Discount</Text>
                              <Text className="text-sm text-green-600">
                                -{formatCurrency(proposal.discount)}
                              </Text>
                            </View>
                          )}
                        </View>

                        {proposal.status === 'PENDING' && (
                          <Button
                            title="Accept Proposal"
                            onPress={() => handleAcceptProposal(proposal.id)}
                            fullWidth
                          />
                        )}
                      </>
                    )}
                  </View>
                </Card>
              ))}
            </View>
          )}

          {!hasProposals && bidRequest.status === 'OPEN' && (
            <Card variant="outlined" className="mb-4">
              <View className="p-4 items-center">
                <Text className="text-4xl mb-3">⏳</Text>
                <Text className="text-base font-medium text-gray-900 mb-1">
                  Waiting for Proposals
                </Text>
                <Text className="text-sm text-gray-600 text-center">
                  Vendors will send you quotes within 72 hours
                </Text>
              </View>
            </Card>
          )}

          {canCancel && (
            <Button
              title="Cancel Bid Request"
              onPress={handleCancelBid}
              variant="outline"
              fullWidth
              className="mb-6"
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
