import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Share } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function ReferralScreen() {
  const router = useRouter();
  const referralCode = "BIDZARO2024";

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Join Bidzaro using my code ${referralCode} and get amazing discounts! Download now: https://bidzaro.com`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      <Stack.Screen options={{ headerShown: false }} />
      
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
            <Text className="text-xl font-bold text-white">Refer & Earn</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="items-center py-8 px-6">
          <View className="relative mb-6">
            <View className="w-48 h-48 rounded-full bg-pink-100 items-center justify-center">
              <View className="w-40 h-40 rounded-full bg-pink-200 items-center justify-center">
                <Text className="text-7xl">🎁</Text>
              </View>
            </View>
            <View className="absolute -top-2 -right-2 w-16 h-16 rounded-full bg-yellow-400 items-center justify-center shadow-lg">
              <Text className="text-2xl">💰</Text>
            </View>
          </View>
          
          <Text className="text-3xl font-bold text-gray-900 text-center mb-3">Invite Friends</Text>
          <Text className="text-gray-500 text-center leading-6 px-4">
            Share your code with friends and you both get{' '}
            <Text className="font-bold text-pink-500">₹100 OFF</Text> on your next order!
          </Text>
        </View>

        <View className="px-6 mb-6">
          <View className="bg-white rounded-3xl p-6 items-center shadow-lg elevation-5">
            <Text className="text-gray-400 text-xs mb-3 uppercase tracking-wider font-semibold">Your Referral Code</Text>
            <View className="bg-gradient-to-r from-pink-50 to-purple-50 px-8 py-4 rounded-2xl border-2 border-dashed border-pink-200 w-full">
              <Text className="text-3xl font-bold text-gray-900 tracking-widest text-center">
                {referralCode}
              </Text>
            </View>
            
            <TouchableOpacity 
              onPress={handleShare} 
              activeOpacity={0.8}
              className="mt-6 w-full overflow-hidden rounded-2xl shadow-lg shadow-pink-500/30"
            >
              <LinearGradient
                colors={['#EC4899', '#F472B6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="py-4 flex-row items-center justify-center"
              >
                <Ionicons name="share-social" size={20} color="white" style={{ marginRight: 8 }} />
                <Text className="text-white font-bold text-lg">Share Code</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        <View className="px-6 pb-8">
          <Text className="text-lg font-bold text-gray-900 mb-4">How it works</Text>
          {[
            { step: 1, text: "Share your code with friends", icon: "share-social", color: "#EC4899" },
            { step: 2, text: "They sign up using your code", icon: "person-add", color: "#8B5CF6" },
            { step: 3, text: "You both earn rewards", icon: "gift", color: "#F59E0B" }
          ].map((item) => (
            <View key={item.step} className="flex-row items-center mb-4 bg-white rounded-2xl p-4 shadow-sm">
              <View className="w-12 h-12 rounded-full items-center justify-center mr-4" style={{ backgroundColor: `${item.color}15` }}>
                <Ionicons name={item.icon as any} size={20} color={item.color} />
              </View>
              <View className="flex-1">
                <Text className="text-gray-400 text-xs font-semibold">STEP {item.step}</Text>
                <Text className="text-gray-800 font-semibold">{item.text}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
