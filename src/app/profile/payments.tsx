import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, TextInput } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function PaymentMethodsScreen() {
  const router = useRouter();
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  return (
    <View className="flex-1 bg-gray-50">
      <Stack.Screen options={{ headerShown: false }} />
      
      <LinearGradient
        colors={['#10B981', '#14B8A6']}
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
            <Text className="text-xl font-bold text-white">Payment Methods</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
        <TouchableOpacity activeOpacity={0.95} className="mb-6 overflow-hidden rounded-3xl shadow-xl elevation-8">
          <LinearGradient
            colors={['#1F2937', '#374151', '#111827']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="p-6"
          >
            <View className="flex-row justify-between items-start mb-10">
              <View>
                <Text className="text-white/60 text-xs mb-1">Credit Card</Text>
                <Text className="text-white font-bold text-lg">HDFC Bank</Text>
              </View>
              <View className="bg-white/10 px-3 py-1 rounded-lg">
                <Text className="text-white text-sm font-bold">VISA</Text>
              </View>
            </View>
            <Text className="text-white text-xl tracking-widest mb-6 font-mono">•••• •••• •••• 4242</Text>
            <View className="flex-row justify-between items-end">
              <View>
                <Text className="text-white/50 text-[10px] uppercase mb-1">Card Holder</Text>
                <Text className="text-white font-semibold">John Doe</Text>
              </View>
              <View className="items-end">
                <Text className="text-white/50 text-[10px] uppercase mb-1">Expires</Text>
                <Text className="text-white font-semibold">12/25</Text>
              </View>
              <Ionicons name="card" size={32} color="rgba(255,255,255,0.2)" />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity 
          activeOpacity={0.7}
          onPress={() => setShowAddCardModal(true)}
          className="flex-row items-center bg-white p-5 rounded-2xl border-2 border-dashed border-gray-200 shadow-sm"
        >
          <View className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-teal-500 items-center justify-center mr-4">
            <Ionicons name="add" size={24} color="white" />
          </View>
          <View>
            <Text className="font-bold text-gray-900 text-base">Add New Card</Text>
            <Text className="text-gray-500 text-xs">Link your debit or credit card</Text>
          </View>
        </TouchableOpacity>

        <View className="mt-8">
          <Text className="text-gray-400 font-semibold text-xs uppercase mb-3 ml-1">Other Payment Options</Text>
          {[
            { icon: 'wallet', name: 'UPI / Wallets', color: '#8B5CF6' },
            { icon: 'business', name: 'Net Banking', color: '#3B82F6' },
          ].map((item, idx) => (
            <TouchableOpacity key={idx} className="bg-white rounded-2xl p-4 mb-3 flex-row items-center shadow-sm">
              <View className="w-10 h-10 rounded-full items-center justify-center mr-3" style={{ backgroundColor: `${item.color}15` }}>
                <Ionicons name={item.icon as any} size={20} color={item.color} />
              </View>
              <Text className="flex-1 font-semibold text-gray-800">{item.name}</Text>
              <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Add Card Modal */}
      <Modal
        visible={showAddCardModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddCardModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl px-6 py-6">
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-xl font-bold text-gray-900">Add New Card</Text>
              <TouchableOpacity 
                onPress={() => setShowAddCardModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 items-center justify-center"
              >
                <Ionicons name="close" size={20} color="#374151" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View className="mb-4">
                <Text className="text-gray-700 font-semibold mb-2 ml-1">Card Number</Text>
                <View className="bg-gray-50 border border-gray-200 rounded-2xl flex-row items-center px-4">
                  <Ionicons name="card-outline" size={20} color="#9CA3AF" />
                  <TextInput 
                    className="flex-1 py-4 px-3 text-gray-900 text-base"
                    value={cardNumber}
                    onChangeText={setCardNumber}
                    placeholder="1234 5678 9012 3456"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="numeric"
                    maxLength={19}
                  />
                </View>
              </View>

              <View className="mb-4">
                <Text className="text-gray-700 font-semibold mb-2 ml-1">Card Holder Name</Text>
                <View className="bg-gray-50 border border-gray-200 rounded-2xl flex-row items-center px-4">
                  <Ionicons name="person-outline" size={20} color="#9CA3AF" />
                  <TextInput 
                    className="flex-1 py-4 px-3 text-gray-900 text-base"
                    value={cardHolder}
                    onChangeText={setCardHolder}
                    placeholder="John Doe"
                    placeholderTextColor="#9CA3AF"
                  />
                </View>
              </View>

              <View className="flex-row gap-3 mb-6">
                <View className="flex-1">
                  <Text className="text-gray-700 font-semibold mb-2 ml-1">Expiry Date</Text>
                  <View className="bg-gray-50 border border-gray-200 rounded-2xl flex-row items-center px-4">
                    <Ionicons name="calendar-outline" size={20} color="#9CA3AF" />
                    <TextInput 
                      className="flex-1 py-4 px-3 text-gray-900 text-base"
                      value={expiryDate}
                      onChangeText={setExpiryDate}
                      placeholder="MM/YY"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      maxLength={5}
                    />
                  </View>
                </View>

                <View className="flex-1">
                  <Text className="text-gray-700 font-semibold mb-2 ml-1">CVV</Text>
                  <View className="bg-gray-50 border border-gray-200 rounded-2xl flex-row items-center px-4">
                    <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
                    <TextInput 
                      className="flex-1 py-4 px-3 text-gray-900 text-base"
                      value={cvv}
                      onChangeText={setCvv}
                      placeholder="123"
                      placeholderTextColor="#9CA3AF"
                      keyboardType="numeric"
                      maxLength={3}
                      secureTextEntry
                    />
                  </View>
                </View>
              </View>

              <TouchableOpacity 
                activeOpacity={0.8}
                className="overflow-hidden rounded-2xl shadow-lg mb-4"
                onPress={() => {
                  // Handle card addition
                  setShowAddCardModal(false);
                  setCardNumber('');
                  setCardHolder('');
                  setExpiryDate('');
                  setCvv('');
                }}
              >
                <LinearGradient
                  colors={['#10B981', '#14B8A6']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className="py-4 items-center"
                >
                  <Text className="text-white font-bold text-lg">Add Card</Text>
                </LinearGradient>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}
