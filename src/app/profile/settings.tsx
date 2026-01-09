import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const router = useRouter();

  const sections = [
    {
      title: "Account",
      items: [
        { icon: 'key-outline', label: "Change Password", action: () => {}, color: '#3B82F6' },
        { icon: 'shield-checkmark-outline', label: "Privacy Policy", action: () => {}, color: '#10B981' },
        { icon: 'document-text-outline', label: "Terms of Service", action: () => {}, color: '#F59E0B' },
        { icon: 'trash-outline', label: "Delete Account", action: () => {}, isDestructive: true, color: '#EF4444' },
      ]
    },
    {
      title: "App",
      items: [
        { icon: 'information-circle-outline', label: "App Version", value: "1.0.0", action: null, color: '#6B7280' },
        { icon: 'trash-bin-outline', label: "Clear Cache", action: () => {}, color: '#8B5CF6' },
      ]
    }
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <Stack.Screen options={{ headerShown: false }} />
      
      <LinearGradient
        colors={['#6B7280', '#9CA3AF']}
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
            <Text className="text-xl font-bold text-white">Settings</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView className="flex-1 px-6 py-6" showsVerticalScrollIndicator={false}>
        {sections.map((section, idx) => (
          <View key={idx} className="mb-6">
            <Text className="text-gray-400 font-bold text-xs uppercase mb-3 tracking-widest">{section.title}</Text>
            <View className="bg-white rounded-3xl shadow-sm overflow-hidden">
              {section.items.map((item, itemIdx) => (
                <TouchableOpacity 
                  key={itemIdx} 
                  onPress={item.action || undefined}
                  disabled={!item.action}
                  activeOpacity={0.7}
                  className={`px-5 py-4 flex-row items-center ${
                    itemIdx !== section.items.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <View 
                    className="w-10 h-10 rounded-full items-center justify-center mr-4"
                    style={{ backgroundColor: 'isDestructive' in item && item.isDestructive ? '#FEE2E2' : `${item.color}15` }}
                  >
                    <Ionicons 
                      name={item.icon as any} 
                      size={20} 
                      color={'isDestructive' in item && item.isDestructive ? '#EF4444' : item.color} 
                    />
                  </View>
                  <Text className={`flex-1 font-semibold ${
                    'isDestructive' in item && item.isDestructive ? 'text-red-500' : 'text-gray-900'
                  }`}>
                    {item.label}
                  </Text>
                  {'value' in item && item.value ? (
                    <Text className="text-gray-400 font-medium">{item.value}</Text>
                  ) : (
                    <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
