import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useGetLoyaltyPointsQuery, useGetReferralDetailsQuery } from '@/store/api/loyaltyApi';
import { Loading, Card, Badge, Button } from '@/components/ui';
import { formatCurrency } from '@/utils';
import * as Clipboard from 'expo-clipboard';
import { Alert } from 'react-native';

export default function LoyaltyScreen() {
  const router = useRouter();
  const { data: loyalty, isLoading: loyaltyLoading } = useGetLoyaltyPointsQuery();
  const { data: referral, isLoading: referralLoading } = useGetReferralDetailsQuery();

  const handleCopyReferralCode = async () => {
    if (referral?.referralCode) {
      await Clipboard.setStringAsync(referral.referralCode);
      Alert.alert('Copied!', 'Referral code copied to clipboard');
    }
  };

  if (loyaltyLoading || referralLoading) {
    return <Loading fullScreen text="Loading rewards..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="bg-white px-4 py-4 border-b border-gray-200">
          <TouchableOpacity onPress={() => router.back()} className="mb-3">
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-gray-900">Rewards & Loyalty</Text>
        </View>

        <View className="px-4 py-4">
          {/* Loyalty Points */}
          <Card variant="elevated" className="mb-4 bg-gradient-to-br from-primary to-orange-600">
            <View className="p-6">
              <Text className="text-white/80 mb-1">Available Points</Text>
              <Text className="text-4xl font-bold text-white mb-4">
                {loyalty?.currentPoints || 0}
              </Text>
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-white/80 text-xs mb-1">Worth</Text>
                  <Text className="text-white font-semibold">
                    {formatCurrency((loyalty?.currentPoints || 0) * (loyalty?.pointValue || 1))}
                  </Text>
                </View>
                <Button
                  title="Redeem"
                  onPress={() => router.push('/profile/loyalty/redeem')}
                  variant="outline"
                  size="sm"
                  className="border-white"
                />
              </View>
            </View>
          </Card>

          {/* Tier Info */}
          {loyalty && (
            <Card variant="outlined" className="mb-4">
              <View className="p-4">
                <View className="flex-row items-center justify-between mb-3">
                  <Text className="text-lg font-semibold text-gray-900">
                    {loyalty.tier} Tier
                  </Text>
                  <Badge
                    label={loyalty.tier}
                    variant={
                      loyalty.tier === 'PLATINUM' ? 'success' :
                      loyalty.tier === 'GOLD' ? 'warning' : 'default'
                    }
                  />
                </View>

                <View className="mb-2">
                  <View className="flex-row justify-between mb-1">
                    <Text className="text-xs text-gray-600">Lifetime Points</Text>
                    <Text className="text-xs text-gray-600">
                      {loyalty.lifetimePoints} / {loyalty.nextTierPoints || '∞'}
                    </Text>
                  </View>
                  <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <View
                      className="h-full bg-primary"
                      style={{
                        width: loyalty.nextTierPoints
                          ? `${(loyalty.lifetimePoints / loyalty.nextTierPoints) * 100}%`
                          : '100%',
                      }}
                    />
                  </View>
                </View>

                <Text className="text-xs text-gray-500 mt-2">
                  {loyalty.nextTierPoints
                    ? `${loyalty.nextTierPoints - loyalty.lifetimePoints} points to next tier`
                    : 'Maximum tier achieved!'}
                </Text>
              </View>
            </Card>
          )}

          {/* Referral */}
          {referral && (
            <Card variant="outlined" className="mb-4">
              <View className="p-4">
                <Text className="text-lg font-semibold text-gray-900 mb-3">
                  Refer & Earn
                </Text>

                <View className="bg-primary/10 rounded-lg p-4 mb-3">
                  <Text className="text-xs text-gray-600 mb-1">Your Referral Code</Text>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-2xl font-bold text-primary">
                      {referral.referralCode}
                    </Text>
                    <TouchableOpacity
                      onPress={handleCopyReferralCode}
                      className="bg-primary rounded-lg px-3 py-2"
                    >
                      <Text className="text-white font-medium">Copy</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View className="flex-row gap-3 mb-3">
                  <View className="flex-1 bg-gray-50 rounded-lg p-3">
                    <Text className="text-2xl font-bold text-gray-900">
                      {referral.totalReferrals}
                    </Text>
                    <Text className="text-xs text-gray-600">Total Referrals</Text>
                  </View>
                  <View className="flex-1 bg-gray-50 rounded-lg p-3">
                    <Text className="text-2xl font-bold text-primary">
                      {referral.totalEarnings}
                    </Text>
                    <Text className="text-xs text-gray-600">Points Earned</Text>
                  </View>
                </View>

                <Text className="text-xs text-gray-600 text-center">
                  Invite friends and earn {referral.referrerReward} points per referral!
                </Text>
              </View>
            </Card>
          )}

          {/* Points History */}
          {loyalty && loyalty.recentTransactions && loyalty.recentTransactions.length > 0 && (
            <Card variant="outlined" className="mb-4">
              <View className="p-4">
                <Text className="text-lg font-semibold text-gray-900 mb-3">
                  Recent Activity
                </Text>
                {loyalty.recentTransactions.map((transaction, index) => (
                  <View
                    key={index}
                    className="flex-row items-center justify-between py-2 border-b border-gray-100 last:border-0"
                  >
                    <View className="flex-1">
                      <Text className="text-sm font-medium text-gray-900">
                        {transaction.description}
                      </Text>
                      <Text className="text-xs text-gray-500">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </Text>
                    </View>
                    <Text
                      className={`text-base font-semibold ${
                        transaction.points > 0 ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {transaction.points > 0 ? '+' : ''}{transaction.points}
                    </Text>
                  </View>
                ))}
              </View>
            </Card>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
