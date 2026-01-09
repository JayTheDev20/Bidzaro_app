import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
    searchItems({
      page: 0,
      size: 20,
      filters: {
        search: debouncedSearch || undefined,
        categoryId: selectedCategory || undefined,
      },
    });
  }, [debouncedSearch, selectedCategory]);

  return (
    <View className="flex-1 bg-gray-50">
      {/* Animated Gradient Header */}
      <LinearGradient
        colors={['#3B82F6', '#8B5CF6', '#EC4899']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="pb-4"
      >
        <SafeAreaView edges={['top']}>
          <View className="px-6 pt-4">
            {/* Title Section */}
            <View className="mb-4">
              <Text className="text-white text-3xl font-bold mb-1">Explore</Text>
              <Text className="text-white/90 text-sm">Discover amazing dishes near you</Text>
            </View>

            {/* Modern Search Bar */}
            <View className="bg-white rounded-2xl shadow-xl overflow-hidden mb-4">
              <View className="flex-row items-center px-4 py-3">
                <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center mr-3">
                  <Ionicons name="search" size={20} color="#3B82F6" />
                </View>
                <TextInput
                  placeholder="Search for dishes, cuisines..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  className="flex-1 text-base text-gray-900"
                  placeholderTextColor="#9CA3AF"
                />
                {searchQuery ? (
                  <Pressable 
                    onPress={() => setSearchQuery('')} 
                    className="w-8 h-8 rounded-full bg-gray-100 items-center justify-center ml-2"
                  >
                    <Ionicons name="close" size={18} color="#6B7280" />
                  </Pressable>
                ) : null}
              </View>
            </View>

            {/* Categories Chips */}
            <View className="mb-2">
              <Text className="text-white/90 font-semibold mb-3 text-sm">Categories</Text>
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                className="-mx-1"
                contentContainerStyle={{ paddingHorizontal: 4 }}
              >
                <TouchableOpacity
                  onPress={() => setSelectedCategory(null)}
                  activeOpacity={0.8}
                  className="mr-2"
                >
                  <View className={`px-5 py-2.5 rounded-full ${
                    !selectedCategory 
                      ? 'bg-white shadow-lg' 
                      : 'bg-white/20 border border-white/30'
                  }`}>
                    <Text className={`font-bold text-sm ${
                      !selectedCategory ? 'text-blue-600' : 'text-white'
                    }`}>
                      All Items
                    </Text>
                  </View>
                </TouchableOpacity>

                {categories?.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    onPress={() => setSelectedCategory(category.id)}
                    activeOpacity={0.8}
                    className="mr-2"
                  >
                    <View className={`px-5 py-2.5 rounded-full ${
                      selectedCategory === category.id
                        ? 'bg-white shadow-lg'
                        : 'bg-white/20 border border-white/30'
                    }`}>
                      <Text className={`font-bold text-sm ${
                        selectedCategory === category.id ? 'text-blue-600' : 'text-white'
                      }`}>
                        {category.name}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {/* Results Section */}
      <View className="flex-1 px-4 pt-4">
        {isLoading ? (
          <View className="flex-1 items-center justify-center">
            <View className="w-16 h-16 rounded-full bg-blue-100 items-center justify-center mb-3">
              <Ionicons name="restaurant" size={32} color="#3B82F6" />
            </View>
            <Text className="text-gray-600 font-semibold">Searching...</Text>
          </View>
        ) : !searchResults || searchResults?.content?.length === 0 ? (
          <View className="flex-1 items-center justify-center px-8">
            <View className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-50 to-purple-50 items-center justify-center mb-4">
              <Ionicons name="search" size={48} color="#9CA3AF" />
            </View>
            <Text className="text-xl font-bold text-gray-800 mb-2 text-center">
              {searchResults ? 'No items found' : 'Start exploring'}
            </Text>
            <Text className="text-gray-500 text-center mb-6">
              {searchResults 
                ? 'Try adjusting your search or browse different categories' 
                : 'Search or select a category to discover amazing dishes'}
            </Text>
            {searchQuery || selectedCategory ? (
              <TouchableOpacity
                onPress={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                }}
                className="overflow-hidden rounded-full shadow-lg"
              >
                <LinearGradient
                  colors={['#3B82F6', '#8B5CF6']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className="px-6 py-3 flex-row items-center"
                >
                  <Ionicons name="refresh" size={18} color="white" />
                  <Text className="text-white font-bold ml-2">Clear Filters</Text>
                </LinearGradient>
              </TouchableOpacity>
            ) : null}
          </View>
        ) : (
          <>
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-gray-800 font-bold text-base">
                {searchResults.content.length} items found
              </Text>
              {(searchQuery || selectedCategory) && (
                <TouchableOpacity
                  onPress={() => {
                    setSearchQuery('');
                    setSelectedCategory(null);
                  }}
                  className="bg-gray-100 px-3 py-1.5 rounded-full"
                >
                  <Text className="text-gray-600 text-xs font-semibold">Clear all</Text>
                </TouchableOpacity>
              )}
            </View>
            <FlatList
              data={searchResults.content}
              keyExtractor={(item) => String(item.id)}
              renderItem={({ item }) => (
                <View className="mb-4">
                  <MenuItemCard 
                    item={item} 
                    onPress={() => router.push(`/menu/item/${item.id}`)} 
                  />
                </View>
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          </>
        )}
      </View>
    </View>
  );
}
