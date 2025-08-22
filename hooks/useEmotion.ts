import { useContext } from 'react';
import { EmotionContext } from '@/context/EmotionContext';

export const useEmotion = () => {
  return useContext(EmotionContext);
};