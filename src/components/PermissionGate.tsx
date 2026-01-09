import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

interface PermissionGateProps {
  onComplete: () => void;
}

const { width } = Dimensions.get('window');

export default function PermissionGate({ onComplete }: PermissionGateProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [currentStep]);

  const permissions = [
    {
      icon: 'notifications',
      title: 'Stay Updated',
      description: 'Get instant alerts on your bids, orders, and exclusive deals',
      color: '#8B5CF6',
      gradient: ['#8B5CF6', '#6366F1'] as const,
    },
    {
      icon: 'location',
      title: 'Find Nearby Vendors',
      description: 'Discover restaurants and vendors in your area for faster delivery',
      color: '#F59E0B',
      gradient: ['#F59E0B', '#F97316'] as const,
    },
    {
      icon: 'images',
      title: 'Share Your Moments',
      description: 'Upload photos for reviews, profile, and bid items',
      color: '#10B981',
      gradient: ['#10B981', '#14B8A6'] as const,
    },
  ];

  const currentPermission = permissions[currentStep];

  const handleAllow = async () => {
    if (currentStep < permissions.length - 1) {
      setCurrentStep(currentStep + 1);
      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start();
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    if (currentStep < permissions.length - 1) {
      setCurrentStep(currentStep + 1);
      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start();
    } else {
      onComplete();
    }
  };

  return (
    <View className="flex-1 bg-white">
      <LinearGradient
        colors={currentPermission.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="absolute top-0 left-0 right-0 bottom-0"
      />
      
      <SafeAreaView className="flex-1">
        <View className="flex-1 px-6">
          {/* Skip Button */}
          <View className="flex-row justify-end pt-4">
            <TouchableOpacity onPress={handleSkip} className="bg-white/20 px-6 py-2 rounded-full">
              <Text className="text-white font-semibold">Skip</Text>
            </TouchableOpacity>
          </View>

          {/* Progress Dots */}
          <View className="flex-row justify-center mt-8 mb-12">
            {permissions.map((_, index) => (
              <View
                key={index}
                className={`h-2 rounded-full mx-1 ${
                  index === currentStep ? 'w-8 bg-white' : 'w-2 bg-white/40'
                }`}
              />
            ))}
          </View>

          <Animated.View style={{ opacity: fadeAnim }} className="flex-1 justify-center items-center">
            {/* Icon */}
            <View className="w-40 h-40 rounded-full bg-white/20 backdrop-blur-xl items-center justify-center mb-8 shadow-2xl">
              <View className="w-32 h-32 rounded-full bg-white/30 items-center justify-center">
                <Ionicons name={currentPermission.icon as any} size={64} color="white" />
              </View>
            </View>

            {/* Content */}
            <Text className="text-white text-4xl font-bold text-center mb-4">
              {currentPermission.title}
            </Text>
            <Text className="text-white/90 text-lg text-center leading-7 px-4">
              {currentPermission.description}
            </Text>

            {/* Features List */}
            <View className="mt-12 w-full">
              {currentStep === 0 && (
                <>
                  <FeatureItem icon="checkmark-circle" text="Real-time order tracking" />
                  <FeatureItem icon="checkmark-circle" text="Flash sales & limited offers" />
                  <FeatureItem icon="checkmark-circle" text="Bid status updates" />
                </>
              )}
              {currentStep === 1 && (
                <>
                  <FeatureItem icon="checkmark-circle" text="Accurate delivery estimates" />
                  <FeatureItem icon="checkmark-circle" text="Nearby restaurant discovery" />
                  <FeatureItem icon="checkmark-circle" text="Location-based deals" />
                </>
              )}
              {currentStep === 2 && (
                <>
                  <FeatureItem icon="checkmark-circle" text="Share food photos & reviews" />
                  <FeatureItem icon="checkmark-circle" text="Personalize your profile" />
                  <FeatureItem icon="checkmark-circle" text="Upload bid items" />
                </>
              )}
            </View>
          </Animated.View>

          {/* Buttons */}
          <View className="pb-8 pt-4">
            <TouchableOpacity
              onPress={handleAllow}
              className="bg-white rounded-2xl py-5 mb-4 shadow-xl"
              activeOpacity={0.8}
            >
              <Text className="text-center font-bold text-lg" style={{ color: currentPermission.color }}>
                {currentStep === permissions.length - 1 ? "Let's Go!" : 'Allow'}
              </Text>
            </TouchableOpacity>

            <Text className="text-white/70 text-xs text-center leading-5">
              You can change these permissions anytime in Settings
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

function FeatureItem({ icon, text }: { icon: string; text: string }) {
  return (
    <View className="flex-row items-center mb-3 bg-white/10 rounded-xl px-4 py-3">
      <Ionicons name={icon as any} size={20} color="white" style={{ marginRight: 12 }} />
      <Text className="text-white/90 font-medium">{text}</Text>
    </View>
  );
}
