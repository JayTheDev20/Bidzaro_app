import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

interface LoadingProps {
  size?: 'small' | 'large';
  text?: string;
  fullScreen?: boolean;
}

export function Loading({ size = 'large', text, fullScreen = false }: LoadingProps) {
  const content = (
    <View className="items-center justify-center">
      <ActivityIndicator size={size} color="#FF8C42" />
      {text && (
        <Text className="text-gray-600 mt-3 text-base">
          {text}
        </Text>
      )}
    </View>
  );

  if (fullScreen) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        {content}
      </View>
    );
  }

  return content;
}
