import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Card } from '../ui';
import { formatCurrency } from '@/utils';
import type { CartItem } from '@/types';

interface CartItemCardProps {
  item: CartItem;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export function CartItemCard({ item, onUpdateQuantity, onRemove }: CartItemCardProps) {
  const itemTotal = item.vendorItem.pricePerUnit * item.quantity;

  return (
    <Card variant="outlined" className="mb-3">
      <View className="p-3">
        <View className="flex-row">
          {item.vendorItem.menuItem.imageUrl ? (
            <Image
              source={{ uri: item.vendorItem.menuItem.imageUrl }}
              className="w-20 h-20 rounded-lg"
              resizeMode="cover"
            />
          ) : (
            <View className="w-20 h-20 bg-gray-200 rounded-lg items-center justify-center">
              <Text className="text-3xl">🍽️</Text>
            </View>
          )}

          <View className="flex-1 ml-3">
            <Text className="text-base font-semibold text-gray-900 mb-1" numberOfLines={2}>
              {item.vendorItem.menuItem.name}
            </Text>
            
            <Text className="text-sm text-gray-600 mb-2">
              {formatCurrency(item.vendorItem.pricePerUnit)} × {item.quantity}
            </Text>

            {item.customizations && item.customizations.length > 0 && (
              <View className="mb-2">
                {item.customizations.map((custom, index) => (
                  <Text key={index} className="text-xs text-gray-500">
                    • {custom.optionName}
                  </Text>
                ))}
              </View>
            )}

            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center bg-gray-100 rounded-lg">
                <TouchableOpacity
                  onPress={() => {
                    if (item.quantity > 1) {
                      onUpdateQuantity(item.id, item.quantity - 1);
                    } else {
                      onRemove(item.id);
                    }
                  }}
                  className="px-3 py-1"
                >
                  <Text className="text-lg font-bold text-gray-700">−</Text>
                </TouchableOpacity>
                
                <Text className="px-4 text-base font-semibold text-gray-900">
                  {item.quantity}
                </Text>
                
                <TouchableOpacity
                  onPress={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="px-3 py-1"
                >
                  <Text className="text-lg font-bold text-primary">+</Text>
                </TouchableOpacity>
              </View>

              <Text className="text-base font-bold text-gray-900">
                {formatCurrency(itemTotal)}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Card>
  );
}
