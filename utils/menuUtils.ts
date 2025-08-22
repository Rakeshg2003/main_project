// utils/menuUtils.ts

import { MenuItemType, CategoryType } from '@/types/menu';

// Mock Menu Data (you would replace this with actual data from a backend)
const allMenuItems: MenuItemType[] = [
  {
    id: '1',
    name: 'Espresso',
    description: 'A concentrated shot of rich coffee.',
    price: 300,
    imageUrl: 'https://placehold.co/100x100/A16147/ffffff?text=Espresso',
    category: 'coffee',
    tags: ['hot', 'coffee'],
    rating: 4.5,
  },
  {
    id: '2',
    name: 'Latte',
    description: 'Espresso with steamed milk and a thin layer of foam.',
    price: 450,
    imageUrl: 'https://placehold.co/100x100/8B4513/ffffff?text=Latte',
    category: 'coffee',
    tags: ['hot', 'coffee', 'milk'],
    rating: 4.2,
  },
  {
    id: '3',
    name: 'Iced Coffee',
    description: 'Chilled coffee served over ice.',
    price: 400,
    imageUrl: 'https://placehold.co/100x100/6A5ACD/ffffff?text=Iced+Coffee',
    category: 'coffee',
    tags: ['cold', 'coffee'],
    rating: 4.0,
  },
  {
    id: '4',
    name: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk, and frothed milk.',
    price: 475,
    imageUrl: 'https://placehold.co/100x100/D2B48C/ffffff?text=Cappuccino',
    category: 'coffee',
    tags: ['hot', 'coffee', 'milk'],
    rating: 4.6,
  },
  {
    id: '5',
    name: 'Green Tea',
    description: 'A soothing and refreshing cup of green tea.',
    price: 350,
    imageUrl: 'https://placehold.co/100x100/6B8E23/ffffff?text=Green+Tea',
    category: 'tea',
    tags: ['hot', 'healthy', 'tea'],
    rating: 4.8,
  },
  {
    id: '6',
    name: 'Chai Latte',
    description: 'Spiced black tea concentrate mixed with steamed milk.',
    price: 200,
    imageUrl: 'https://placehold.co/100x100/CD853F/ffffff?text=Chai+Latte',
    category: 'tea',
    tags: ['hot', 'sweet', 'tea', 'milk'],
    rating: 4.1,
  },
  {
    id: '7',
    name: 'Blueberry Muffin',
    description: 'A classic muffin bursting with fresh blueberries.',
    price: 325,
    imageUrl: 'https://placehold.co/100x100/8A2BE2/ffffff?text=Blueberry+Muffin',
    category: 'pastry',
    tags: ['sweet', 'breakfast', 'pastry'],
    rating: 4.3,
  },
  {
    id: '8',
    name: 'Chocolate Croissant',
    description: 'Flaky pastry with a rich chocolate filling.',
    price: 375,
    imageUrl: 'https://placehold.co/100x100/A0522D/ffffff?text=Choco+Croissant',
    category: 'pastry',
    tags: ['sweet', 'dessert', 'pastry'],
    rating: 4.7,
  },
  {
    id: '9',
    name: 'Vegan Cookie',
    description: 'Delicious plant-based cookie, gluten-free.',
    price: 275,
    imageUrl: 'https://placehold.co/100x100/228B22/ffffff?text=Vegan+Cookie',
    category: 'pastry',
    tags: ['healthy', 'sweet', 'pastry'],
    rating: 4.4,
  },
  {
    id: '10',
    name: 'Americano',
    description: 'Espresso diluted with hot water, giving it a similar strength to, but different flavor from, brewed coffee.',
    price: 375,
    imageUrl: 'https://placehold.co/100x100/4F4F4F/ffffff?text=Americano',
    category: 'coffee',
    tags: ['hot', 'coffee'],
    rating: 4.3,
  },
  {
    id: '11',
    name: 'Caramel Macchiato',
    description: 'Vanilla-flavored syrup, steamed milk, espresso, and caramel drizzle.',
    price: 525,
    imageUrl: 'https://placehold.co/100x100/B8860B/ffffff?text=Caramel+Macchiato',
    category: 'coffee',
    tags: ['hot', 'sweet', 'coffee', 'milk'],
    rating: 4.9,
  },
  {
    id: '12',
    name: 'Cheesecake',
    description: 'Rich and creamy cheesecake slice.',
    price: 600,
    imageUrl: 'https://placehold.co/100x100/FFD700/ffffff?text=Cheesecake',
    category: 'pastry',
    tags: ['sweet', 'dessert', 'pastry'],
    rating: 5.0,
  },
  {
    id: '13',
    name: 'Iced Vanilla Latte',
    description: 'Refreshing latte with a hint of vanilla.',
    price: 475,
    imageUrl: 'https://placehold.co/100x100/8B4513/ffffff?text=Iced+Vanilla+Latte',
    category: 'coffee',
    tags: ['cold', 'sweet', 'coffee'],
    rating: 4.5,
  },
  {
    id: '14',
    name: 'Berry Smoothie',
    description: 'A blend of mixed berries, yogurt, and milk.',
    price: 500,
    imageUrl: 'https://placehold.co/100x100/800080/ffffff?text=Berry+Smoothie',
    category: 'other',
    tags: ['cold', 'healthy'],
    rating: 4.6,
  },
  {
    id: '15',
    name: 'Hot Chocolate',
    description: 'Rich, creamy hot chocolate.',
    price: 425,
    imageUrl: 'https://placehold.co/100x100/A0522D/ffffff?text=Hot+Chocolate',
    category: 'other',
    tags: ['hot', 'sweet'],
    rating: 4.8,
  },
  {
    id: '16',
    name: 'Cinnamon Roll',
    description: 'Soft, gooey cinnamon roll with cream cheese frosting.',
    price: 350,
    imageUrl: 'https://placehold.co/100x100/D2B48C/ffffff?text=Cinnamon+Roll',
    category: 'pastry',
    tags: ['sweet', 'pastry'],
    rating: 4.7,
  },
  {
    id: '17',
    name: 'Chamomile Tea',
    description: 'A soothing herbal tea to help you relax.',
    price: 325,
    imageUrl: 'https://placehold.co/100x100/FFD700/ffffff?text=Chamomile+Tea',
    category: 'tea',
    tags: ['hot', 'healthy'],
    rating: 4.9,
  },
];

// Mock Category Data
const allCategories: CategoryType[] = [
  { id: 'coffee', name: 'Coffee' },
  { id: 'tea', name: 'Tea' },
  { id: 'pastry', name: 'Pastries' },
];

/**
 * Returns all available menu items.
 */
export const getAllMenuItems = (): MenuItemType[] => {
  return allMenuItems;
};

/**
 * Returns all available categories.
 */
export const getCategories = (): CategoryType[] => {
  return allCategories;
};

interface SearchOptions {
  category?: string;
  priceRange?: { min: number; max: number };
  tags?: string[];
}

/**
 * Performs an advanced search on menu items based on query and filters.
 */
export const advancedSearch = (
  query: string,
  options?: SearchOptions
): MenuItemType[] => {
  let results = allMenuItems;

  // Filter by search query
  if (query) {
    const lowerCaseQuery = query.toLowerCase();
    results = results.filter(
      (item) =>
        item.name.toLowerCase().includes(lowerCaseQuery) ||
        item.description.toLowerCase().includes(lowerCaseQuery)
    );
  }

  // Filter by category (case-insensitive fix)
  if (options?.category) {
    const lowerCaseCategory = options.category.toLowerCase();
    results = results.filter((item) => item.category.toLowerCase() === lowerCaseCategory);
  }

  // Filter by price range
  if (options?.priceRange) {
    results = results.filter(
      (item) =>
        item.price >= options.priceRange!.min &&
        item.price <= options.priceRange!.max
    );
  }

  // Filter by tags
  if (options?.tags && options.tags.length > 0) {
    results = results.filter((item) =>
      item.tags.some((tag) => options.tags!.includes(tag))
    );
  }

  return results;
};

/**
 * Parses a transcript to identify and return matching menu items.
 */
export const getItemsFromTranscript = async (
  transcript: string
): Promise<MenuItemType[]> => {
  const recognized: MenuItemType[] = [];
  const lowerTranscript = transcript.toLowerCase();

  // Simple keyword matching (expand this logic for more complexity)
  allMenuItems.forEach((item) => {
    const lowerItemName = item.name.toLowerCase();
    const keywords = [lowerItemName, ...item.tags]; // Use item name and tags as keywords

    // Check if any keyword is present in the transcript
    if (keywords.some(keyword => lowerTranscript.includes(keyword))) {
      recognized.push(item);
    }
  });

  // Remove duplicates based on item ID
  const uniqueRecognizedItems = Array.from(new Map(recognized.map(item => [item.id, item])).values());

  // Simulate a network delay for processing
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return uniqueRecognizedItems;
};

// ** THIS IS THE MISSING FUNCTION **
export const getSuggestedItems = (emotion: string): MenuItemType[] => {
  const emotionRecommendations: { [key: string]: string[] } = {
    happy: ['Iced Vanilla Latte', 'Berry Smoothie'],
    sad: ['Hot Chocolate', 'Cinnamon Roll'],
    neutral: ['Americano', 'Blueberry Muffin'], // Note: 'Plain Croissant' and 'Classic Americano' don't exist in your mock data, so I've replaced them.
    excited: ['Espresso', 'Caramel Macchiato'], // Note: 'Double Espresso' and 'Energy Smoothie' don't exist.
    stressed: ['Chamomile Tea', 'Cinnamon Roll'], // Note: 'Lavender Latte' doesn't exist.
    tired: ['Espresso', 'Americano'],
    surprised: ['Latte', 'Cheesecake'],
  };

  const itemNames = emotionRecommendations[emotion] || [];
  
  // Find the full menu items based on the recommended names
  return allMenuItems.filter(item => itemNames.includes(item.name));
};