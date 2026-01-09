import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Input, Loading, EmptyState } from '@/components/ui';
import { MenuItemCard } from '@/components/menu/MenuItemCard';
import { useLazyGetMenuItemsQuery, useGetCategoriesQuery } from '@/store/api/menuApi';
import { useDebounce } from '@/hooks';

export default function ExploreScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const debouncedSearch = useDebounce(searchQuery, 500);
  
  const { data: categories } = useGetCategoriesQuery();
  const [searchItems, { data: searchResults, isLoading }] = useLazyGetMenuItemsQuery();

  React.useEffect(() => {
    if (debouncedSearch || selectedCategory) {
      searchItems({
        page: 0,
        size: 20,
        filters: {
          search: debouncedSearch || undefined,
          categoryId: selectedCategory || undefined,
        },
      });
    }
  }, [debouncedSearch, selectedCategory]);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 py-4 border-b border-gray-200">
        <Text className="text-2xl font-bold text-gray-900 mb-3">Explore Menu</Text>
        
        <Input
          placeholder="Search menu items..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          leftIcon={<Text className="text-xl">🔍</Text>}
        />
      </View>

      <ScrollView className="flex-1">
        {/* Category Filters */}
        <View className="px-4 py-3 border-b border-gray-100">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              onPress={() => setSelectedCategory(null)}
              className={`mr-2 px-4 py-2 rounded-full ${
                !selectedCategory ? 'bg-primary' : 'bg-gray-100'
              }`}
            >
              <Text className={!selectedCategory ? 'text-white font-medium' : 'text-gray-700'}>
                All
              </Text>
            </TouchableOpacity>
            
            {categories?.map((category) => (
              <TouchableOpacity
                key={category.id}
                onPress={() => setSelectedCategory(category.id)}
                className={`mr-2 px-4 py-2 rounded-full ${
                  selectedCategory === category.id ? 'bg-primary' : 'bg-gray-100'
                }`}
              >
                <Text className={selectedCategory === category.id ? 'text-white font-medium' : 'text-gray-700'}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Results */}
        <View className="px-4 py-4">
          {isLoading ? (
            <Loading text="Searching..." />
          ) : searchResults?.content.length === 0 ? (
            <EmptyState
              icon={<Text className="text-6xl">🔍</Text>}
              title="No items found"
              description="Try adjusting your search or filters"
            />
          ) : (
            searchResults?.content.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onPress={() => router.push(`/menu/item/${item.id}`)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
