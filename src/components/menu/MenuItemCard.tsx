import React from 'react';
import { View, Image, Text } from 'react-native';
import { Card } from '../ui';
import { formatCurrency } from '@/utils';
import type { MenuItem } from '@/types';

interface MenuItemCardProps {
  item: MenuItem;
  onPress: () => void;
}

export function MenuItemCard({ item, onPress }: MenuItemCardProps) {
  const getDietaryIcon = (type: string) => {
    switch (type) {
      case 'VEG':
        return '🟢';
      case 'NON_VEG':
        return '🔴';
      case 'VEGAN':
        return '🟢';
      case 'JAIN':
        return '🟡';
      default:
        return '';
    }
  };

  return (
    <Card onPress={onPress} variant="elevated" className="mb-4">
      <View className="flex-row">
        {item.imageUrl ? (
          <Image 
            source={{ uri: item.imageUrl }}
            className="w-24 h-24 rounded-l-lg"
            resizeMode="cover"
          />
        ) : (
          <View className="w-24 h-24 bg-gray-200 rounded-l-lg items-center justify-center">
            <Text className="text-4xl">🍽️</Text>
          </View>
        )}
        
        <View className="flex-1 p-3">
          <View className="flex-row items-start justify-between mb-1">
            <View className="flex-1 mr-2">
              <View className="flex-row items-center mb-1">
                <Text className="text-lg mr-1">{getDietaryIcon(item.dietaryType)}</Text>
                <Text className="text-base font-semibold text-gray-900 flex-1" numberOfLines={1}>
                  {item.name}
                </Text>
              </View>
              <Text className="text-xs text-gray-500">{item.categoryName}</Text>
            </View>
          </View>
          
          <Text className="text-sm text-gray-600 mb-2" numberOfLines={2}>
            {item.description}
          </Text>
          
          <View className="flex-row items-center">
            <Text className="text-xs text-gray-500 mr-2">{item.cuisineType}</Text>
            {item.spiceLevel && (
              <Text className="text-xs">
                {'🌶️'.repeat(item.spiceLevel === 'MILD' ? 1 : item.spiceLevel === 'MEDIUM' ? 2 : 3)}
              </Text>
            )}
          </View>
        </View>
      </View>
    </Card>
  );
}
