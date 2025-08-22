import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { 
  Coffee, 
  Search, 
  ChevronRight, 
  Clock, 
  ArrowUpRight,
  Star,
  Mic
} from 'lucide-react-native';
import { theme } from '@/constants/theme';
import { EmotionCamera } from '@/components/EmotionCamera';
import { useEmotion } from '@/hooks/useEmotion';
import { useAuth } from '@/hooks/useAuth';
import { MenuCard } from '@/components/MenuCard';
import { getSuggestedItems } from '@/utils/menuUtils';

// Import MenuItemType to use for state typing
import { MenuItemType } from '@/types/menu';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [localTimeOfDay, setLocalTimeOfDay] = useState('');
  const router = useRouter();
  const { user } = useAuth();
  const { currentEmotion, analyzing } = useEmotion();
  
  // FIX: Explicitly type the state to accept MenuItemType[]
  const [suggestedItems, setSuggestedItems] = useState<MenuItemType[]>([]);

  useEffect(() => {
    const hour = new Date().getHours();
    
    if (hour < 12) {
      setLocalTimeOfDay('morning');
    } else if (hour < 17) {
      setLocalTimeOfDay('afternoon');
    } else {
      setLocalTimeOfDay('evening');
    }
  }, []);

  useEffect(() => {
    if (currentEmotion) {
      const items = getSuggestedItems(currentEmotion);
      setSuggestedItems(items || []);
    } else {
      setSuggestedItems([]);
    }
  }, [currentEmotion]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  const getGreeting = () => {
    switch (localTimeOfDay) {
      case 'morning':
        return 'Good Morning';
      case 'afternoon':
        return 'Good Afternoon';
      case 'evening':
        return 'Good Evening';
      default:
        return 'Hello';
    }
  };

  const getEmotionMessage = () => {
    if (analyzing) return 'Analyzing your mood...';
    
    switch (currentEmotion) {
      case 'happy':
        return "You're looking happy today! How about something refreshing?";
      case 'sad':
        return "You seem a bit down. Let's cheer you up with something comforting!";
      case 'tired':
        return "Feeling tired? We've got the perfect energy boost for you!";
      case 'neutral':
        return "Here are some popular items we think you'll enjoy!";
      case 'surprised':
        return "Surprised? Let us surprise you with these delicious items!";
      case 'excited':
        return "You look excited! Get ready for a boost!";
      case 'stressed':
        return "Feeling stressed? We have something to help you relax.";
      default:
        return "Welcome! Here are some recommendations for you!";
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.background, theme.colors.backgroundDark]}
        style={styles.gradient}
      />
      
      <EmotionCamera style={styles.cameraPreview} />
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.name}>{user?.displayName || 'Guest'}</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.searchButton}
            onPress={() => router.push('/menu')}
          >
            <Search color={theme.colors.text} size={24} />
          </TouchableOpacity>
        </View>
        
        <Animated.View 
          style={styles.moodCard}
          entering={FadeInDown.delay(200).duration(600)}
        >
          <BlurView intensity={80} style={styles.moodBlur}>
            <View style={styles.moodContent}>
              <View style={styles.moodIconContainer}>
                {analyzing ? (
                  <ActivityIndicator color={theme.colors.primary} size="small" />
                ) : (
                  <View style={[
                    styles.moodIcon, 
                    { backgroundColor: theme.colors.moodColors[currentEmotion || 'neutral'] }
                  ]}>
                    <Coffee color="#fff" size={20} />
                  </View>
                )}
              </View>
              
              <View style={styles.moodTextContainer}>
                <Text style={styles.moodTitle}>
                  {analyzing ? 'Analyzing...' : currentEmotion ? `You seem ${currentEmotion}` : 'Welcome!'}
                </Text>
                <Text style={styles.moodDescription}>{getEmotionMessage()}</Text>
              </View>
            </View>
          </BlurView>
        </Animated.View>
        
        <Animated.View 
          style={styles.section}
          entering={FadeInUp.delay(400).duration(600)}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Suggested For You</Text>
            <TouchableOpacity 
              style={styles.seeAllButton}
              onPress={() => router.push('/menu')}
            >
              <Text style={styles.seeAllText}>See All</Text>
              <ChevronRight color={theme.colors.primary} size={16} />
            </TouchableOpacity>
          </View>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsContainer}
          >
            {suggestedItems.map((item, index) => (
              <MenuCard key={item.id || index} item={item} />
            ))}
          </ScrollView>
        </Animated.View>
        
        <Animated.View 
          style={styles.section}
          entering={FadeInUp.delay(600).duration(600)}
        >
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => router.push('/voice-order')}
            >
              <LinearGradient
                colors={[theme.colors.primary, theme.colors.primaryDark]}
                style={styles.quickActionGradient}
              >
                <Mic color="#fff" size={24} />
              </LinearGradient>
              <Text style={styles.quickActionText}>Voice Order</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => router.push('/menu')}
            >
              <LinearGradient
                colors={[theme.colors.secondary, theme.colors.secondaryDark]}
                style={styles.quickActionGradient}
              >
                <Coffee color="#fff" size={24} />
              </LinearGradient>
              <Text style={styles.quickActionText}>Browse Menu</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => router.push('/profile/favorites')}
            >
              <LinearGradient
                colors={[theme.colors.tertiary, theme.colors.tertiaryDark]}
                style={styles.quickActionGradient}
              >
                <Star color="#fff" size={24} />
              </LinearGradient>
              <Text style={styles.quickActionText}>Favorites</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => router.push('/profile/order-history')}
            >
              <LinearGradient
                colors={[theme.colors.accent, theme.colors.accentDark]}
                style={styles.quickActionGradient}
              >
                <Clock color="#fff" size={24} />
              </LinearGradient>
              <Text style={styles.quickActionText}>Recent Orders</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
        
        <Animated.View 
          style={styles.section}
          entering={FadeInUp.delay(800).duration(600)}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending Now</Text>
            <TouchableOpacity 
              style={styles.seeAllButton}
              onPress={() => router.push('/menu')}
            >
              <Text style={styles.seeAllText}>See All</Text>
              <ChevronRight color={theme.colors.primary} size={16} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.trendingCard}>
            <Image
              source={{ uri: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg' }}
              style={styles.trendingImage}
            />
            <View style={styles.trendingContent}>
              <Text style={styles.trendingLabel}>Most Popular</Text>
              <Text style={styles.trendingTitle}>Iced Caramel Macchiato</Text>
              <Text style={styles.trendingDescription}>
                Sweet caramel blended with espresso and milk over ice
              </Text>
              <TouchableOpacity style={styles.trendingButton}>
                <Text style={styles.trendingButtonText}>Add to Cart</Text>
                <ArrowUpRight color="#fff" size={16} />
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
        
        <View style={{ height: 100 }} />
      </ScrollView>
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
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
  },
  cameraPreview: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    zIndex: 10,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  name: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
    color: theme.colors.text,
  },
  searchButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  moodBlur: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  moodContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  moodIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  moodIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodTextContainer: {
    flex: 1,
  },
  moodTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: theme.colors.text,
    marginBottom: 4,
  },
  moodDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    color: theme.colors.text,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: theme.colors.primary,
  },
  cardsContainer: {
    paddingRight: 20,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  quickActionGradient: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  quickActionText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: theme.colors.text,
  },
  trendingCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  trendingImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  trendingContent: {
    padding: 16,
  },
  trendingLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: theme.colors.primary,
    marginBottom: 8,
  },
  trendingTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    color: theme.colors.text,
    marginBottom: 8,
  },
  trendingDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  trendingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  trendingButtonText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#fff',
    marginRight: 8,
  },
});