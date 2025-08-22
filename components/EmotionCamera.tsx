// components/EmotionCamera.tsx

import React, { useState, useEffect } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, StyleProp, ViewStyle, ActivityIndicator } from 'react-native';
import { useEmotion } from '@/hooks/useEmotion';
import { BlurView } from 'expo-blur';
import { Camera } from 'expo-camera';
import { theme } from '@/constants/theme';
import { Smile } from 'lucide-react-native';

interface EmotionCameraProps {
  style?: StyleProp<ViewStyle>;
}

export const EmotionCamera: React.FC<EmotionCameraProps> = ({ style }) => {
  const { startScan, analyzing } = useEmotion();
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const requestPermission = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === 'granted');
  };

  if (hasPermission === null) {
    // Camera permissions are still loading
    return <View />;
  }

  if (hasPermission === false) {
    // Camera permissions are not granted yet
    return (
      <View style={style}>
        <BlurView intensity={80} style={styles.blurContainer}>
          <TouchableOpacity onPress={requestPermission}>
            <Text style={styles.text}>Grant Camera Access</Text>
          </TouchableOpacity>
        </BlurView>
      </View>
    );
  }

  return (
    <View style={style}>
      <BlurView intensity={80} style={styles.blurContainer}>
        <TouchableOpacity
          style={styles.container}
          onPress={startScan}
          disabled={analyzing}
        >
          {analyzing ? (
            <ActivityIndicator color={theme.colors.primary} size="small" />
          ) : (
            <Smile color={theme.colors.primary} size={24} />
          )}
        </TouchableOpacity>
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  blurContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 40,
    overflow: 'hidden',
  },
  container: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: theme.colors.text,
  },
});