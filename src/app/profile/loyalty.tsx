import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
    <View className="flex-1 bg-gray-50">
      <LinearGradient
        colors={['#6366F1', '#818CF8']}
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
              <Text className="text-xl font-bold text-white">Rewards & Loyalty</Text>
              <Text className="text-white/90 text-sm">Earn points, get rewards</Text>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView className="flex-1">
        <View className="px-4 py-4">
          {/* Loyalty Points */}
          <TouchableOpacity 
            activeOpacity={0.95} 
            className="mb-4 overflow-hidden rounded-3xl shadow-xl"
          >
            <LinearGradient
              colors={['#6366F1', '#818CF8', '#A78BFA']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="p-6"
            >
              <View className="flex-row items-center mb-4">
                <View className="w-12 h-12 rounded-full bg-white/20 items-center justify-center mr-3">
                  <Ionicons name="star" size={24} color="white" />
                </View>
                <View className="flex-1">
                  <Text className="text-white/80 text-sm mb-1">Available Points</Text>
                  <Text className="text-4xl font-bold text-white">
                    {loyalty?.currentPoints || 0}
                  </Text>
                </View>
              </View>
              
              <View className="bg-white/10 rounded-2xl p-4 mb-3">
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-white/80 text-xs mb-1">Worth</Text>
                    <Text className="text-white font-bold text-lg">
                      {formatCurrency((loyalty?.currentPoints || 0) * (loyalty?.pointValue || 1))}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => router.push('/profile/loyalty/redeem')}
                    className="bg-white px-5 py-3 rounded-xl"
                  >
                    <Text className="text-indigo-600 font-bold">Redeem</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Tier Info */}
          {loyalty && (
            <View className="bg-white rounded-2xl mb-4 p-5 shadow-sm border border-gray-100">
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center">
                  <View className="w-10 h-10 rounded-full bg-indigo-100 items-center justify-center mr-3">
                    <Ionicons name="trophy" size={20} color="#6366F1" />
                  </View>
                  <Text className="text-lg font-bold text-gray-900">
                    {loyalty.tier} Tier
                  </Text>
                </View>
                <Badge
                  label={loyalty.tier}
                  variant={
                    loyalty.tier === 'PLATINUM' ? 'success' :
                    loyalty.tier === 'GOLD' ? 'warning' : 'default'
                  }
                />
              </View>

              <View className="mb-2">
                <View className="flex-row justify-between mb-2">
                  <Text className="text-xs text-gray-600 font-medium">Lifetime Points</Text>
                  <Text className="text-xs text-gray-600 font-semibold">
                    {loyalty.lifetimePoints} / {loyalty.nextTierPoints || '∞'}
                  </Text>
                </View>
                <View className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <LinearGradient
                    colors={['#6366F1', '#818CF8']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{
                      height: '100%',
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
          )}

          {/* Referral */}
          {referral && (
            <View className="bg-white rounded-2xl mb-4 p-5 shadow-sm border border-gray-100">
              <View className="flex-row items-center mb-4">
                <View className="w-10 h-10 rounded-full bg-green-100 items-center justify-center mr-3">
                  <Ionicons name="gift" size={20} color="#10B981" />
                </View>
                <Text className="text-lg font-bold text-gray-900">
                  Refer & Earn
                </Text>
              </View>

              <View className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 mb-4">
                <Text className="text-xs text-gray-600 mb-2 font-medium">Your Referral Code</Text>
                <View className="flex-row items-center justify-between">
                  <Text className="text-2xl font-bold text-indigo-600">
                    {referral.referralCode}
                  </Text>
                  <TouchableOpacity
                    onPress={handleCopyReferralCode}
                    className="bg-indigo-600 rounded-xl px-4 py-2.5 flex-row items-center"
                  >
                    <Ionicons name="copy-outline" size={16} color="white" />
                    <Text className="text-white font-semibold ml-1">Copy</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View className="flex-row gap-3 mb-4">
                <View className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4">
                  <Ionicons name="people" size={24} color="#6366F1" />
                  <Text className="text-2xl font-bold text-gray-900 mt-2">
                    {referral.totalReferrals}
                  </Text>
                  <Text className="text-xs text-gray-600">Total Referrals</Text>
                </View>
                <View className="flex-1 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4">
                  <Ionicons name="star" size={24} color="#8B5CF6" />
                  <Text className="text-2xl font-bold text-indigo-600 mt-2">
                    {referral.totalEarnings}
                  </Text>
                  <Text className="text-xs text-gray-600">Points Earned</Text>
                </View>
              </View>

              <View className="bg-amber-50 rounded-xl p-3">
                <Text className="text-xs text-gray-700 text-center">
                  💡 Invite friends and earn <Text className="font-bold text-indigo-600">{referral.referrerReward} points</Text> per referral!
                </Text>
              </View>
            </View>
          )}

          {/* Points History */}
          {loyalty && loyalty.recentTransactions && loyalty.recentTransactions.length > 0 && (
            <View className="bg-white rounded-2xl mb-4 p-5 shadow-sm border border-gray-100">
              <View className="flex-row items-center mb-4">
                <View className="w-10 h-10 rounded-full bg-purple-100 items-center justify-center mr-3">
                  <Ionicons name="time" size={20} color="#8B5CF6" />
                </View>
                <Text className="text-lg font-bold text-gray-900">
                  Recent Activity
                </Text>
              </View>
              {loyalty.recentTransactions.map((transaction, index) => (
                <View
                  key={index}
                  className="flex-row items-center justify-between py-3 border-b border-gray-100 last:border-0"
                >
                  <View className="flex-1 mr-3">
                    <Text className="text-sm font-semibold text-gray-900 mb-1">
                      {transaction.description}
                    </Text>
                    <Text className="text-xs text-gray-500">
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </Text>
                  </View>
                  <View className={`px-3 py-1.5 rounded-full ${
                    transaction.points > 0 ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    <Text
                      className={`text-sm font-bold ${
                        transaction.points > 0 ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {transaction.points > 0 ? '+' : ''}{transaction.points}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
