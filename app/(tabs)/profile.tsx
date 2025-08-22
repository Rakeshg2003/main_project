import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { useRouter, Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { User, LogOut, Clock, Heart, Settings, ChevronRight, MapPin, CircleHelp as HelpCircle, CreditCard } from 'lucide-react-native';
import { theme } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';

export default function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [editedEmail, setEditedEmail] = useState('');
  const { user, signOut, updateProfile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      setEditedName(user.displayName || '');
      setEditedEmail(user.email || '');
    }
  }, [user]);

  const handleSaveProfile = async () => {
    try {
      await updateProfile({
        displayName: editedName,
        email: editedEmail
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const profileMenuItems = [
    {
      id: 'favorites',
      icon: <Heart color={theme.colors.primary} size={24} />,
      title: 'Favorites',
      description: 'Your saved items',
    },
    {
      id: 'order-history',
      icon: <Clock color={theme.colors.secondary} size={24} />,
      title: 'Order History',
      description: 'Review your past orders',
    },
    {
      id: 'payment-methods',
      icon: <CreditCard color={theme.colors.tertiary} size={24} />,
      title: 'Payment Methods',
      description: 'Manage your payment options',
    },
    {
      id: 'addresses',
      icon: <MapPin color={theme.colors.accent} size={24} />,
      title: 'Addresses',
      description: 'Manage delivery locations',
    },
    {
      id: 'help',
      icon: <HelpCircle color={theme.colors.text} size={24} />,
      title: 'Help & Support',
      description: 'Get assistance',
    },
    {
      id: 'settings',
      icon: <Settings color={theme.colors.text} size={24} />,
      title: 'Settings',
      description: 'App preferences',
    },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.background, theme.colors.backgroundDark]}
        style={styles.gradient}
      />
      
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleSignOut}
        >
          <LogOut color={theme.colors.textSecondary} size={24} />
        </TouchableOpacity>
      </View>
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.profileCard}>
          <BlurView intensity={80} style={styles.profileCardBlur}>
            <View style={styles.profileCardContent}>
              <View style={styles.avatarContainer}>
                <LinearGradient
                  colors={[theme.colors.primary, theme.colors.primaryDark]}
                  style={styles.avatar}
                >
                  <User color="#fff" size={40} />
                </LinearGradient>
              </View>
              
              {isEditing ? (
                <View style={styles.editForm}>
                  <TextInput
                    style={styles.editInput}
                    value={editedName}
                    onChangeText={setEditedName}
                    placeholder="Display Name"
                    placeholderTextColor={theme.colors.textSecondary}
                  />
                  <TextInput
                    style={styles.editInput}
                    value={editedEmail}
                    onChangeText={setEditedEmail}
                    placeholder="Email"
                    placeholderTextColor={theme.colors.textSecondary}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  <View style={styles.editButtons}>
                    <TouchableOpacity
                      style={[styles.editButton, styles.cancelButton]}
                      onPress={() => setIsEditing(false)}
                    >
                      <Text style={styles.editButtonText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.editButton, styles.saveButton]}
                      onPress={handleSaveProfile}
                    >
                      <Text style={styles.saveButtonText}>Save</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <>
                  <View style={styles.profileInfo}>
                    <Text style={styles.profileName}>{user?.displayName || 'Guest User'}</Text>
                    <Text style={styles.profileEmail}>{user?.email || 'guest@example.com'}</Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.editButton}
                    onPress={() => setIsEditing(true)}
                  >
                    <Text style={styles.editButtonText}>Edit</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </BlurView>
        </View>
        
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Favorites</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>320</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
        </View>
        
        <View style={styles.menuContainer}>
          {profileMenuItems.map((item, index) => (
            <Animated.View 
              key={item.id}
              entering={FadeInRight.delay(index * 100).duration(300)}
            >
              <Link href={`/profile/${item.id}`} asChild>
                <TouchableOpacity style={styles.menuItem}>
                  <View style={styles.menuItemIcon}>
                    {item.icon}
                  </View>
                  
                  <View style={styles.menuItemContent}>
                    <View style={styles.menuItemInfo}>
                      <Text style={styles.menuItemTitle}>{item.title}</Text>
                      <Text style={styles.menuItemDescription}>{item.description}</Text>
                    </View>
                    
                    <ChevronRight color={theme.colors.textSecondary} size={20} />
                  </View>
                </TouchableOpacity>
              </Link>
            </Animated.View>
          ))}
        </View>
        
        <TouchableOpacity 
          style={styles.logoutButtonLarge}
          onPress={handleSignOut}
        >
          <LogOut color={theme.colors.error} size={20} />
          <Text style={styles.logoutButtonText}>Sign Out</Text>
        </TouchableOpacity>
        
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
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
  logoutButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  profileCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
  },
  profileCardBlur: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  profileCardContent: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    color: theme.colors.text,
    marginBottom: 4,
  },
  profileEmail: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  editButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  editButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: theme.colors.text,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  statNumber: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
    color: theme.colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  menuContainer: {
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
  },
  menuItemIcon: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItemContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingRight: 20,
  },
  menuItemInfo: {
    flex: 1,
  },
  menuItemTitle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: 4,
  },
  menuItemDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  logoutButtonLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 100, 100, 0.1)',
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  logoutButtonText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: theme.colors.error,
    marginLeft: 12,
  },
  versionContainer: {
    alignItems: 'center',
  },
  versionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  editForm: {
    flex: 1,
    marginLeft: 16,
  },
  editInput: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: theme.colors.text,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
  },
  editButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 100, 100, 0.2)',
  },
  saveButton: {
    backgroundColor: theme.colors.primary,
  },
  saveButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: '#fff',
  },
});