import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useGetBidRequestByIdQuery } from '@/store/api/bidApi';
import { Loading, Card, Badge, Button } from '@/components/ui';
import { formatCurrency } from '@/utils';

export default function CompareProposalsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { data: bidRequest, isLoading } = useGetBidRequestByIdQuery(id as string);
  const [sortBy, setSortBy] = useState<'price' | 'rating'>('price');

  if (isLoading) {
    return <Loading fullScreen text="Loading proposals..." />;
  }

  if (!bidRequest || !bidRequest.proposals || bidRequest.proposals.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text className="text-gray-600">No proposals to compare</Text>
      </SafeAreaView>
    );
  }

  const sortedProposals = [...bidRequest.proposals].sort((a, b) => {
    if (sortBy === 'price') {
      return a.totalAmount - b.totalAmount;
    }
    return b.vendorRating - a.vendorRating;
  });

  const lowestPrice = Math.min(...bidRequest.proposals.map(p => p.totalAmount));
  const highestRating = Math.max(...bidRequest.proposals.map(p => p.vendorRating));

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-4 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()} className="mb-3">
          <Text className="text-2xl">←</Text>
        </TouchableOpacity>

        <Text className="text-2xl font-bold text-gray-900 mb-2">Compare Proposals</Text>
        <Text className="text-sm text-gray-600">{bidRequest.eventName}</Text>

        {/* Sort Options */}
        <View className="flex-row gap-2 mt-4">
          <TouchableOpacity
            onPress={() => setSortBy('price')}
            className={`flex-1 py-2 px-3 rounded-lg border ${
              sortBy === 'price'
                ? 'bg-primary border-primary'
                : 'bg-white border-gray-300'
            }`}
          >
            <Text
              className={`text-center font-medium ${
                sortBy === 'price' ? 'text-white' : 'text-gray-700'
              }`}
            >
              💰 Best Price
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSortBy('rating')}
            className={`flex-1 py-2 px-3 rounded-lg border ${
              sortBy === 'rating'
                ? 'bg-primary border-primary'
                : 'bg-white border-gray-300'
            }`}
          >
            <Text
              className={`text-center font-medium ${
                sortBy === 'rating' ? 'text-white' : 'text-gray-700'
              }`}
            >
              ⭐ Best Rated
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-4">
        {sortedProposals.map((proposal, index) => {
          const isBestPrice = proposal.totalAmount === lowestPrice;
          const isBestRated = proposal.vendorRating === highestRating;

          return (
            <Card
              key={proposal.id}
              variant={isBestPrice || isBestRated ? 'elevated' : 'outlined'}
              className={`mb-4 ${
                isBestPrice || isBestRated ? 'border-2 border-primary' : ''
              }`}
            >
              <View className="p-4">
                {/* Badges */}
                <View className="flex-row gap-2 mb-3">
                  {index === 0 && (
                    <Badge
                      label={sortBy === 'price' ? '🏆 Best Price' : '🏆 Best Rated'}
                      variant="success"
                    />
                  )}
                  {isBestPrice && sortBy !== 'price' && (
                    <Badge label="💰 Lowest Price" variant="info" />
                  )}
                  {isBestRated && sortBy !== 'rating' && (
                    <Badge label="⭐ Top Rated" variant="info" />
                  )}
                </View>

                {/* Vendor Info */}
                <Text className="text-xl font-bold text-gray-900 mb-1">
                  {proposal.vendorName}
                </Text>

                <View className="flex-row items-center mb-3">
                  <Text className="text-yellow-500 mr-1">⭐</Text>
                  <Text className="text-base font-medium text-gray-900">
                    {proposal.vendorRating.toFixed(1)}
                  </Text>
                </View>

                {/* Price Breakdown */}
                <View className="bg-gray-50 rounded-lg p-3 mb-3">
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-sm text-gray-600">Item Cost</Text>
                    <Text className="text-sm text-gray-900">
                      {formatCurrency(proposal.itemCost)}
                    </Text>
                  </View>
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-sm text-gray-600">Service Charges</Text>
                    <Text className="text-sm text-gray-900">
                      {formatCurrency(proposal.serviceCharges)}
                    </Text>
                  </View>
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-sm text-gray-600">Taxes</Text>
                    <Text className="text-sm text-gray-900">
                      {formatCurrency(proposal.taxes)}
                    </Text>
                  </View>
                  {(proposal.discount ?? 0) > 0 && (
                    <View className="flex-row justify-between mb-2">
                      <Text className="text-sm text-green-600">Discount</Text>
                      <Text className="text-sm text-green-600">
                        -{formatCurrency(proposal.discount ?? 0)}
                      </Text>
                    </View>
                  )}
                  <View className="border-t border-gray-200 pt-2 mt-1">
                    <View className="flex-row justify-between">
                      <Text className="text-base font-bold text-gray-900">Total</Text>
                      <Text className="text-base font-bold text-primary">
                        {formatCurrency(proposal.totalAmount)}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Notes */}
                {proposal.notes && (
                  <View className="mb-3">
                    <Text className="text-xs text-gray-500 mb-1">Vendor Notes</Text>
                    <Text className="text-sm text-gray-700">{proposal.notes}</Text>
                  </View>
                )}

                {/* Actions */}
                <View className="flex-row gap-2">
                  <Button
                    title="View Details"
                    onPress={() => router.push(`/bids/${id}`)}
                    variant="outline"
                    className="flex-1"
                  />
                  <Button
                    title="Select"
                    onPress={() => router.push(`/bids/${id}`)}
                    className="flex-1"
                  />
                </View>
              </View>
            </Card>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
