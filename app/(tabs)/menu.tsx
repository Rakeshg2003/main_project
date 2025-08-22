import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  NativeSyntheticEvent,
  ImageErrorEventData,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Animated, { FadeInRight, FadeInDown } from 'react-native-reanimated';
import { Search, Coffee, Cake, Filter, Plus, Leaf } from 'lucide-react-native';
import Slider from '@react-native-community/slider';

import { theme } from '@/constants/theme';
import {
  getAllMenuItems,
  getCategories,
  advancedSearch,
} from '@/utils/menuUtils';
import { MenuItemType, CategoryType } from '@/types/menu';
import { useCart } from '@/hooks/useCart';

interface PriceRange {
  min: number;
  max: number;
}

// Corrected initialPriceRange to match the price data in your menuUtils.ts
const initialPriceRange: PriceRange = { min: 0, max: 600 };

export default function MenuScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filteredItems, setFilteredItems] = useState<MenuItemType[]>([]);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<PriceRange>(initialPriceRange);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const { addToCart } = useCart();
  const router = useRouter();

  // Effect to load all menu items and categories initially
  useEffect(() => {
    const allItems = getAllMenuItems();
    setFilteredItems(allItems); // Initially display all items
    const allCategories = getCategories();
    setCategories(allCategories);
  }, []);

  // Effect to apply filters whenever search query, category, price range, or tags change
  useEffect(() => {
    // This is the crucial fix: Pass the correct options object
    const options = {
      category: selectedCategory ?? undefined,
      priceRange,
      tags: selectedTags.length > 0 ? selectedTags : undefined,
    };
    
    const results = advancedSearch(searchQuery, options);
    setFilteredItems(results);
  }, [searchQuery, selectedCategory, priceRange, selectedTags]);

  // Callback for handling category button presses
  const handleCategoryPress = useCallback((categoryId: string) => {
    // FIX: Normalize the categoryId to lowercase before setting the state
    const normalizedCategoryId = categoryId.toLowerCase();
    setSelectedCategory((prevCategory) =>
      // Toggle category selection
      prevCategory === normalizedCategoryId ? null : normalizedCategoryId
    );
  }, []);

  // Callback for adding an item to the cart
  const handleAddToCart = useCallback((item: MenuItemType) => {
    addToCart(item);
  }, [addToCart]);

  // Callback for navigating to an individual menu item's detail screen
  const handleItemPress = useCallback(
    (item: MenuItemType) => {
      router.push(`/menu/${item.id}`);
    },
    [router]
  );

  // Callback to get the appropriate icon for a given category ID
  const getCategoryIcon = useCallback((categoryId: string) => {
    switch (categoryId.toLowerCase()) {
      case 'coffee':
        return <Coffee color={theme.colors.primary} size={24} />;
      case 'tea':
        return <Leaf color={theme.colors.secondary} size={24} />;
      case 'pastry':
        return <Cake color={theme.colors.tertiary} size={24} />;
      default:
        return <Coffee color={theme.colors.primary} size={24} />;
    }
  }, []);

  // Memoized render function for FlatList items to optimize performance
  const renderMenuItem = useCallback(
    ({ item, index }: { item: MenuItemType; index: number }) => (
      <Animated.View
        entering={FadeInRight.delay(index * 100).duration(300)}
        style={styles.menuItem}
      >
        <TouchableOpacity
          style={styles.menuItemContent}
          onPress={() => handleItemPress(item)}
        >
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.menuItemImage}
            onError={(error: NativeSyntheticEvent<ImageErrorEventData>) =>
              console.error('Error loading image:', item.imageUrl, error.nativeEvent.error)
            }
          />

          <View style={styles.menuItemDetails}>
            <Text style={styles.menuItemName}>{item.name}</Text>
            <Text style={styles.menuItemDescription} numberOfLines={2}>
              {item.description}
            </Text>
            <View style={styles.menuItemFooter}>
              <Text style={styles.menuItemPrice}>
                ₹{item.price?.toFixed(2) ?? 'N/A'}
              </Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => handleAddToCart(item)}
                disabled={item.price === undefined || item.price === null}
              >
                <Plus color="#fff" size={20} />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    ),
    [handleItemPress, handleAddToCart]
  );

  // Callback for handling tag button presses
  const handleTagPress = useCallback(
    (tag: string) => {
      setSelectedTags((prev) =>
        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      );
    },
    []
  );

  // Callback for handling price slider changes
  const handlePriceSliderChange = useCallback((value: number) => {
    setPriceRange((prev) => ({ ...prev, max: value }));
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.background, theme.colors.backgroundDark]}
        style={styles.gradient}
      />

      <View style={styles.header}>
        <Text style={styles.title}>Menu</Text>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Filter color={theme.colors.text} size={24} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search color={theme.colors.textSecondary} size={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search menu items..."
            placeholderTextColor={theme.colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {showFilters && (
        <Animated.View
          style={styles.filtersContainer}
          entering={FadeInDown.duration(300)}
        >
          <Text style={styles.filterTitle}>Price Range</Text>
          <View style={styles.priceRangeContainer}>
            <Text style={styles.priceRangeLabel}>Up to ₹</Text>
            <Slider
              style={styles.priceSlider}
              minimumValue={initialPriceRange.min}
              maximumValue={initialPriceRange.max}
              value={priceRange.max}
              onValueChange={handlePriceSliderChange}
              minimumTrackTintColor={theme.colors.primary}
              maximumTrackTintColor={theme.colors.textSecondary}
              thumbTintColor={theme.colors.primary}
            />
            <Text style={styles.priceRangeText}>
              {priceRange.max.toFixed(2)}
            </Text>
          </View>

          <Text style={styles.filterTitle}>Tags</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tagsContainer}
          >
            {['hot', 'cold', 'sweet', 'healthy', 'dessert', 'breakfast'].map(
              (tag) => (
                <TouchableOpacity
                  key={tag}
                  style={[
                    styles.tagButton,
                    selectedTags.includes(tag) && styles.tagButtonActive,
                  ]}
                  onPress={() => handleTagPress(tag)}
                >
                  <Text
                    style={[
                      styles.tagText,
                      selectedTags.includes(tag) && styles.tagTextActive,
                    ]}
                  >
                    {tag}
                  </Text>
                </TouchableOpacity>
              )
            )}
          </ScrollView>
        </Animated.View>
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              selectedCategory === category.id.toLowerCase() && styles.categoryButtonActive,
            ]}
            onPress={() => handleCategoryPress(category.id)}
          >
            {getCategoryIcon(category.id)}
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category.id.toLowerCase() && styles.categoryTextActive,
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredItems}
        renderItem={renderMenuItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.menuList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No items found. Try a different search term or adjust the filters.
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '100%',
    zIndex: -1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  filterButton: {
    padding: 10,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: theme.colors.text,
    fontSize: 16,
  },
  filtersContainer: {
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 10,
  },
  priceRangeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  priceRangeLabel: {
    color: theme.colors.textSecondary,
    marginRight: 10,
  },
  priceSlider: {
    flex: 1,
    height: 40,
  },
  priceRangeText: {
    color: theme.colors.text,
    marginLeft: 10,
  },
  tagsContainer: {
    marginBottom: 15,
  },
  tagButton: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginRight: 10,
  },
  tagButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  tagText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  tagTextActive: {
    color: '#fff',
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginRight: 10,
  },
  categoryButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  categoryText: {
    marginLeft: 8,
    color: theme.colors.textSecondary,
    fontSize: 16,
  },
  categoryTextActive: {
    color: '#fff',
  },
  menuList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  menuItem: {
    backgroundColor: theme.colors.surface,
    borderRadius: 10,
    marginBottom: 15,
    overflow: 'hidden',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  menuItemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 15,
  },
  menuItemDetails: {
    flex: 1,
  },
  menuItemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 5,
  },
  menuItemDescription: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 8,
  },
  menuItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  addButton: {
    backgroundColor: theme.colors.accent,
    borderRadius: 8,
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});