import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '@/hooks';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function EditProfileScreen() {
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <View className="flex-1 bg-gray-50">
      <Stack.Screen options={{ headerShown: false }} />
      
      <LinearGradient
        colors={['#FF6B00', '#FF8E3C']}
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
            <Text className="text-xl font-bold text-white flex-1">Edit Profile</Text>
            <TouchableOpacity className="px-4 py-2 bg-white/20 rounded-full">
              <Text className="text-white font-semibold">Save</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="items-center -mt-16 mb-6">
          <View className="relative">
            <View className="w-32 h-32 rounded-full bg-white p-1 shadow-xl elevation-8">
              <View className="w-full h-full rounded-full bg-gray-100 items-center justify-center overflow-hidden">
                {(user as any)?.profileImage ? (
                  <Image 
                    source={{ uri: (user as any).profileImage }} 
                    className="w-full h-full"
                  />
                ) : (
                  <Ionicons name="person" size={48} color="#D1D5DB" />
                )}
              </View>
            </View>
            <TouchableOpacity className="absolute bottom-0 right-0 bg-orange-500 w-10 h-10 rounded-full items-center justify-center border-4 border-white shadow-lg">
              <Ionicons name="camera" size={18} color="white" />
            </TouchableOpacity>
          </View>
          <Text className="text-orange-500 font-semibold mt-3">Change Photo</Text>
        </View>

        <View className="px-6">

          <View className="mb-5">
            <Text className="text-gray-700 font-semibold mb-2 ml-1">First Name</Text>
            <View className="bg-white border border-gray-200 rounded-2xl flex-row items-center px-4 shadow-sm">
              <Ionicons name="person-outline" size={20} color="#9CA3AF" />
              <TextInput 
                className="flex-1 py-4 px-3 text-gray-900 text-base"
                defaultValue={user?.firstName}
                placeholder="Enter first name"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          <View className="mb-5">
            <Text className="text-gray-700 font-semibold mb-2 ml-1">Last Name</Text>
            <View className="bg-white border border-gray-200 rounded-2xl flex-row items-center px-4 shadow-sm">
              <Ionicons name="person-outline" size={20} color="#9CA3AF" />
              <TextInput 
                className="flex-1 py-4 px-3 text-gray-900 text-base"
                defaultValue={user?.lastName}
                placeholder="Enter last name"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          <View className="mb-5">
            <Text className="text-gray-700 font-semibold mb-2 ml-1">Phone Number</Text>
            <View className="bg-white border border-gray-200 rounded-2xl flex-row items-center px-4 shadow-sm">
              <Ionicons name="call-outline" size={20} color="#9CA3AF" />
              <TextInput 
                className="flex-1 py-4 px-3 text-gray-900 text-base"
                defaultValue={(user as any)?.phoneNumber}
                placeholder="Enter phone number"
                placeholderTextColor="#9CA3AF"
                keyboardType="phone-pad"
              />
            </View>
          </View>

          <View className="mb-5">
            <Text className="text-gray-700 font-semibold mb-2 ml-1">Email Address</Text>
            <View className="bg-gray-100 border border-gray-200 rounded-2xl flex-row items-center px-4 shadow-sm">
              <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
              <TextInput 
                className="flex-1 py-4 px-3 text-gray-500 text-base"
                defaultValue={user?.email}
                editable={false}
                placeholderTextColor="#9CA3AF"
              />
              <Ionicons name="lock-closed-outline" size={16} color="#9CA3AF" />
            </View>
            <Text className="text-gray-400 text-xs mt-1 ml-1">Email cannot be changed</Text>
          </View>
        </View>

        <View className="px-6 mt-8 mb-8">
          <TouchableOpacity 
            activeOpacity={0.8}
            className="overflow-hidden rounded-2xl shadow-lg shadow-orange-500/30"
          >
            <LinearGradient
              colors={['#FF6B00', '#FF8E3C']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="py-4 items-center"
            >
              <Text className="text-white font-bold text-lg">Save Changes</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
