import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Plus, Star } from 'lucide-react-native';
import { theme } from '@/constants/theme';
import { MenuItemType } from '@/types/menu';
import { useCart } from '@/hooks/useCart';

interface MenuCardProps {
  item: MenuItemType;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const router = useRouter();
  const { addToCart } = useCart();
  
  const handlePress = () => {
    // In a real app, this would navigate to the item detail page
    console.log(`View details for ${item.name}`);
  };
  
  const handleAddToCart = () => {
    addToCart(item);
  };

  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      
      <View style={styles.content}>
        <View style={styles.ratingContainer}>
          <Star color={theme.colors.warning} size={14} fill={theme.colors.warning} />
          <Text style={styles.rating}>{item.rating.toFixed(1)}</Text>
        </View>
        
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        
        <View style={styles.footer}>
          <Text style={styles.price}>₹{item.price.toFixed(2)}</Text>
          
          <TouchableOpacity 
            style={styles.addButton}
            onPress={handleAddToCart}
          >
            <Plus color="#fff" size={18} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 200,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 16,
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  content: {
    padding: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rating: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: theme.colors.warning,
    marginLeft: 4,
  },
  name: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: 4,
  },
  description: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginBottom: 8,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: theme.colors.primary,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});