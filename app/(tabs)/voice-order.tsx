import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import * as Speech from 'expo-speech';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { Mic, MicOff, ArrowRight, ShoppingBag, Check } from 'lucide-react-native';
import { theme } from '@/constants/theme';
import { useCart } from '@/hooks/useCart';
import { MenuItemType } from '@/types/menu';
import { searchMenuItems, getItemsFromTranscript } from '@/utils/menuUtils';

// Voice recognition implementation using Web Speech API for web
const setupVoiceRecognition = (onResult: (text: string) => void, onEnd: () => void) => {
  if (Platform.OS === 'web' && 'webkitSpeechRecognition' in window) {
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    
    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join(' ');
      onResult(transcript);
    };
    
    recognition.onend = onEnd;
    
    return recognition;
  }
  return null;
};

export default function VoiceOrderScreen() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [processing, setProcessing] = useState(false);
  const [recognizedItems, setRecognizedItems] = useState<MenuItemType[]>([]);
  const [orderComplete, setOrderComplete] = useState(false);
  const { addToCart } = useCart();
  const router = useRouter();
  const recognition = useRef<any>(null);
  
  const micSize = useSharedValue(1);
  
  useEffect(() => {
    // Initialize voice recognition
    if (Platform.OS === 'web') {
      recognition.current = setupVoiceRecognition(
        (text) => setTranscript(text),
        () => setIsListening(false)
      );
    }
    
    return () => {
      if (recognition.current) {
        recognition.current.stop();
      }
    };
  }, []);
  
  const handleStartListening = async () => {
    setOrderComplete(false);
    setTranscript('');
    setRecognizedItems([]);
    setIsListening(true);
    
    if (Platform.OS === 'web' && recognition.current) {
      recognition.current.start();
    } else {
      // For native platforms, implement alternative voice recognition
      // This is a placeholder for demo purposes
      mockVoiceRecognition();
    }
  };
  
  const handleStopListening = () => {
    setIsListening(false);
    if (recognition.current) {
      recognition.current.stop();
    }
    
    // Process the final transcript
    processTranscript(transcript);
  };
  
  const processTranscript = async (text: string) => {
    setProcessing(true);
    
    try {
      // Use natural language processing to extract menu items
      const items = await getItemsFromTranscript(text);
      setRecognizedItems(items);
      
      // Speak confirmation if on native platform
      if (Platform.OS !== 'web' && items.length > 0) {
        const itemNames = items.map(item => item.name).join(', ');
        Speech.speak(`I found ${items.length} items: ${itemNames}. Would you like to add them to your cart?`);
      }
    } catch (error) {
      console.error('Error processing transcript:', error);
    } finally {
      setProcessing(false);
    }
  };
  
  // Mock function for native platforms (replace with actual implementation)
  const mockVoiceRecognition = async () => {
    const mockPhrases = [
      "I'd like a large iced caramel macchiato and a blueberry muffin",
      "Can I get a medium americano with an extra shot",
      "I'll have a chai latte and a chocolate croissant",
      "One espresso and a slice of cheesecake please"
    ];
    
    const randomPhrase = mockPhrases[Math.floor(Math.random() * mockPhrases.length)];
    const words = randomPhrase.split(' ');
    
    for (const word of words) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setTranscript(prev => prev + (prev ? ' ' : '') + word);
    }
    
    setIsListening(false);
    processTranscript(randomPhrase);
  };
  
  const handleAddToCart = () => {
    recognizedItems.forEach(item => {
      addToCart(item);
    });
    setOrderComplete(true);
    
    // Navigate to cart after brief delay
    setTimeout(() => {
      router.push('/cart');
    }, 1500);
  };
  
  // Pulsing animation for mic button
  useEffect(() => {
    if (isListening) {
      micSize.value = withRepeat(
        withSequence(
          withSpring(1.2),
          withSpring(1)
        ), 
        -1, // Infinite repeat
        true
      );
    } else {
      micSize.value = withSpring(1);
    }
  }, [isListening]);
  
  const micAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: micSize.value }],
    };
  });
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.background, theme.colors.backgroundDark]}
        style={styles.gradient}
      />
      
      <View style={styles.header}>
        <Text style={styles.title}>Voice Order</Text>
        <Text style={styles.subtitle}>
          Speak your order and I'll understand
        </Text>
      </View>
      
      <ScrollView 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.transcriptContainer}>
          <BlurView intensity={80} style={styles.transcriptBlur}>
            {transcript ? (
              <Text style={styles.transcriptText}>{transcript}</Text>
            ) : (
              <Text style={styles.placeholderText}>
                {isListening 
                  ? "I'm listening..." 
                  : processing 
                    ? "Processing your order..." 
                    : orderComplete 
                      ? "Items added to cart!" 
                      : "Tap the microphone and speak your order..."}
              </Text>
            )}
            
            {processing && (
              <ActivityIndicator 
                color={theme.colors.primary} 
                style={styles.processingIndicator} 
              />
            )}
            
            {orderComplete && (
              <Animated.View 
                style={styles.successIcon}
                entering={FadeIn.duration(400)}
              >
                <Check color={theme.colors.success} size={48} />
              </Animated.View>
            )}
          </BlurView>
        </View>
        
        {recognizedItems.length > 0 && !orderComplete && (
          <Animated.View 
            style={styles.recognizedItemsContainer}
            entering={FadeIn.duration(400)}
          >
            <Text style={styles.recognizedTitle}>
              I heard you want:
            </Text>
            
            {recognizedItems.map((item, index) => (
              <View key={index} style={styles.recognizedItem}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>₹{item.price.toFixed(2)}</Text>
              </View>
            ))}
            
            <TouchableOpacity 
              style={styles.addToCartButton}
              onPress={handleAddToCart}
            >
              <Text style={styles.addToCartText}>Add to Cart</Text>
              <ShoppingBag color="#fff" size={20} />
            </TouchableOpacity>
          </Animated.View>
        )}
      </ScrollView>
      
      <View style={styles.bottomContainer}>
        {!isListening ? (
          <TouchableOpacity
            style={styles.micButton}
            onPress={handleStartListening}
            disabled={processing || orderComplete}
          >
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.primaryDark]}
              style={styles.micGradient}
            >
              <Mic color="#fff" size={32} />
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <Animated.View style={[styles.micButton, micAnimatedStyle]}>
            <TouchableOpacity
              style={styles.stopButton}
              onPress={handleStopListening}
            >
              <MicOff color="#fff" size={32} />
            </TouchableOpacity>
          </Animated.View>
        )}
        
        <Text style={styles.tapInstructions}>
          {isListening ? 'Tap to stop' : 'Tap to speak'}
        </Text>
      </View>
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
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: theme.colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 150, // Space for the bottom mic button
  },
  transcriptContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    height: 200,
    marginBottom: 24,
  },
  transcriptBlur: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  transcriptText: {
    fontFamily: 'Inter-Medium',
    fontSize: 18,
    color: theme.colors.text,
    textAlign: 'center',
    lineHeight: 28,
  },
  placeholderText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  processingIndicator: {
    marginTop: 20,
  },
  successIcon: {
    marginTop: 20,
  },
  recognizedItemsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  recognizedTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: theme.colors.text,
    marginBottom: 16,
  },
  recognizedItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  itemName: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: theme.colors.text,
  },
  itemPrice: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: theme.colors.primary,
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 20,
  },
  addToCartText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: '#fff',
    marginRight: 8,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingBottom: 40,
  },
  micButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 5,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  micGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stopButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.error,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tapInstructions: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
});