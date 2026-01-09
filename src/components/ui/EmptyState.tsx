import React from 'react';
import { View, Text } from 'react-native';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onPress: () => void;
  };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-12">
      {icon && <View className="mb-4">{icon}</View>}
      
      <Text className="text-xl font-semibold text-gray-800 text-center mb-2">
        {title}
      </Text>
      
      {description && (
        <Text className="text-base text-gray-600 text-center mb-6">
          {description}
        </Text>
      )}
      
      {action && (
        <Button
          title={action.label}
          onPress={action.onPress}
          variant="primary"
        />
      )}
    </View>
  );
}
