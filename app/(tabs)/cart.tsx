import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { 
  Minus, 
  Plus, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  CreditCard, 
  Clock,
  CheckCircle
} from 'lucide-react-native';
import { theme } from '@/constants/theme';
import { useCart } from '@/hooks/useCart';

export default function CartScreen() {
  const { 
    cartItems, 
    totalPrice, 
    addToCart, 
    decreaseQuantity, 
    removeFromCart, 
    clearCart 
  } = useCart();
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const router = useRouter();

  const handleIncrease = (itemId: string) => {
    const item = cartItems.find(item => item.id === itemId);
    if (item) {
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      addToCart(item);
    }
  };

  const handleDecrease = (itemId: string) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    decreaseQuantity(itemId);
  };

  const handleRemove = (itemId: string) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    removeFromCart(itemId);
  };
  
  const handleCheckout = () => {
    if (checkoutStep === 0) {
      setCheckoutStep(1);
    } else if (checkoutStep === 1) {
      // Place order
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      setOrderPlaced(true);
      
      // Clear cart and redirect to home after 3 seconds
      setTimeout(() => {
        clearCart();
        router.replace('/');
      }, 3000);
    }
  };
  
  const handleBackToCart = () => {
    setCheckoutStep(0);
  };
  
  const getDeliveryTime = () => {
    const now = new Date();
    const deliveryTime = new Date(now.getTime() + 20 * 60000); // 20 minutes from now
    return deliveryTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (orderPlaced) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={[theme.colors.background, theme.colors.backgroundDark]}
          style={styles.gradient}
        />
        
        <Animated.View 
          style={styles.orderConfirmationContainer}
          entering={FadeInDown.duration(600)}
        >
          <CheckCircle color={theme.colors.success} size={80} />
          <Text style={styles.orderConfirmationTitle}>Order Placed!</Text>
          <Text style={styles.orderConfirmationText}>
            Your order has been successfully placed and will be ready for pickup at {getDeliveryTime()}.
          </Text>
          <TouchableOpacity 
            style={styles.continueButton}
            onPress={() => {
              clearCart();
              router.replace('/');
            }}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
            <ArrowRight color="#fff" size={20} />
          </TouchableOpacity>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.background, theme.colors.backgroundDark]}
        style={styles.gradient}
      />
      
      <View style={styles.header}>
        <Text style={styles.title}>
          {checkoutStep === 0 ? 'Your Cart' : 'Checkout'}
        </Text>
        {checkoutStep === 1 && (
          <TouchableOpacity 
            style={styles.backButton}
            onPress={handleBackToCart}
          >
            <Text style={styles.backButtonText}>Back to Cart</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {cartItems.length === 0 && checkoutStep === 0 ? (
        <View style={styles.emptyCartContainer}>
          <ShoppingBag color={theme.colors.textSecondary} size={80} />
          <Text style={styles.emptyCartText}>Your cart is empty</Text>
          <TouchableOpacity 
            style={styles.browseButton}
            onPress={() => router.push('/menu')}
          >
            <Text style={styles.browseButtonText}>Browse Menu</Text>
            <ArrowRight color={theme.colors.primary} size={20} />
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {checkoutStep === 0 ? (
            // Cart Items View
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              {cartItems.map((item) => (
                <Animated.View 
                  key={item.id} 
                  style={styles.cartItem}
                  exiting={FadeOutUp.duration(300)}
                >
                  <Image source={{ uri: item.imageUrl }} style={styles.cartItemImage} />
                  
                  <View style={styles.cartItemContent}>
                    <View>
                      <Text style={styles.cartItemName}>{item.name}</Text>
                      <Text style={styles.cartItemPrice}>₹{item.price.toFixed(2)}</Text>
                    </View>
                    
                    <View style={styles.cartItemActions}>
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => handleDecrease(item.id)}
                      >
                        <Minus color={theme.colors.textSecondary} size={16} />
                      </TouchableOpacity>
                      
                      <Text style={styles.quantity}>{item.quantity}</Text>
                      
                      <TouchableOpacity 
                        style={styles.quantityButton}
                        onPress={() => handleIncrease(item.id)}
                      >
                        <Plus color={theme.colors.textSecondary} size={16} />
                      </TouchableOpacity>
                      
                      <TouchableOpacity 
                        style={styles.deleteButton}
                        onPress={() => handleRemove(item.id)}
                      >
                        <Trash2 color={theme.colors.error} size={16} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </Animated.View>
              ))}
            </ScrollView>
          ) : (
            // Checkout View
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              <View style={styles.deliveryInfoContainer}>
                <Text style={styles.sectionTitle}>Order Summary</Text>
                
                <BlurView intensity={80} style={styles.deliveryInfoBlur}>
                  <View style={styles.deliveryInfoContent}>
                    <View style={styles.deliveryInfoHeader}>
                      <Clock color={theme.colors.primary} size={24} />
                      <Text style={styles.deliveryInfoTitle}>
                        Pickup at {getDeliveryTime()}
                      </Text>
                    </View>
                    
                    <Text style={styles.deliveryInfoText}>
                      Your order will be ready for pickup in approximately 20 minutes.
                    </Text>
                  </View>
                </BlurView>
              </View>
              
              <View style={styles.paymentMethodsContainer}>
                <Text style={styles.sectionTitle}>Payment Method</Text>
                
                <TouchableOpacity style={styles.paymentMethod}>
                  <CreditCard color={theme.colors.text} size={24} />
                  <Text style={styles.paymentMethodText}>Credit Card</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.paymentMethod, styles.paymentMethodActive]}>
                  <Image 
                    source={{ uri: 'https://images.pexels.com/photos/9733174/pexels-photo-9733174.jpeg' }} 
                    style={styles.paymentIcon} 
                  />
                  <Text style={styles.paymentMethodText}>Apple Pay</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.paymentMethod}>
                  <Image 
                    source={{ uri: 'https://images.pexels.com/photos/5082643/pexels-photo-5082643.jpeg' }} 
                    style={styles.paymentIcon} 
                  />
                  <Text style={styles.paymentMethodText}>Google Pay</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.orderItemsContainer}>
                <Text style={styles.sectionTitle}>Order Items</Text>
                
                {cartItems.map((item) => (
                  <View key={item.id} style={styles.orderItem}>
                    <View style={styles.orderItemInfo}>
                      <Text style={styles.orderItemName}>{item.name}</Text>
                      <Text style={styles.orderItemQuantity}>x{item.quantity}</Text>
                    </View>
                    <Text style={styles.orderItemPrice}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </Text>
                  </View>
                ))}
              </View>
            </ScrollView>
          )}
          
          <View style={styles.footer}>
            <BlurView intensity={80} style={styles.footerBlur}>
              <View style={styles.priceSummary}>
                <View>
                  <Text style={styles.totalText}>Total</Text>
                  <Text style={styles.totalPrice}>₹{totalPrice.toFixed(2)}</Text>
                </View>
                
                <TouchableOpacity 
                  style={styles.checkoutButton}
                  onPress={handleCheckout}
                >
                  <LinearGradient
                    colors={[theme.colors.primary, theme.colors.primaryDark]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.checkoutGradient}
                  >
                    <Text style={styles.checkoutText}>
                      {checkoutStep === 0 ? 'Checkout' : 'Place Order'}
                    </Text>
                    <ArrowRight color="#fff" size={20} />
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </BlurView>
          </View>
        </>
      )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: theme.colors.text,
  },
  backButton: {
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  backButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120, // Space for the footer
  },
  emptyCartContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyCartText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    color: theme.colors.textSecondary,
    marginTop: 16,
    marginBottom: 24,
  },
  browseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  browseButtonText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: theme.colors.primary,
    marginRight: 8,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  cartItemImage: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
  },
  cartItemContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  cartItemName: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: 4,
  },
  cartItemPrice: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: theme.colors.primary,
  },
  cartItemActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: theme.colors.text,
    marginHorizontal: 12,
    minWidth: 24,
    textAlign: 'center',
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 100, 100, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  footerBlur: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    backgroundColor: 'rgba(30, 15, 40, 0.5)',
  },
  priceSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
  },
  totalText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 4,
  },
  totalPrice: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
    color: theme.colors.text,
  },
  checkoutButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  checkoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  checkoutText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#fff',
    marginRight: 8,
  },
  deliveryInfoContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: theme.colors.text,
    marginBottom: 16,
  },
  deliveryInfoBlur: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  deliveryInfoContent: {
    padding: 16,
  },
  deliveryInfoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  deliveryInfoTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: theme.colors.text,
    marginLeft: 12,
  },
  deliveryInfoText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
  paymentMethodsContainer: {
    marginBottom: 24,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  paymentMethodActive: {
    borderColor: theme.colors.primary,
    borderWidth: 1,
    backgroundColor: 'rgba(183, 100, 255, 0.1)',
  },
  paymentIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  paymentMethodText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: theme.colors.text,
    marginLeft: 12,
  },
  orderItemsContainer: {
    marginBottom: 24,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  orderItemInfo: {
    flex: 1,
  },
  orderItemName: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: 4,
  },
  orderItemQuantity: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  orderItemPrice: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: theme.colors.primary,
    marginLeft: 16,
  },
  orderConfirmationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  orderConfirmationTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: theme.colors.text,
    marginTop: 24,
    marginBottom: 16,
  },
  orderConfirmationText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  continueButtonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: '#fff',
    marginRight: 8,
  },
});