// context/EmotionContext.tsx

import React, { createContext, useState, useEffect, ReactNode } from 'react';

type Emotion = 'happy' | 'sad' | 'neutral' | 'tired' | 'surprised' | 'excited' | 'stressed' | null;

interface EmotionContextType {
  currentEmotion: Emotion;
  analyzing: boolean;
  startScan: () => void;
}

export const EmotionContext = createContext<EmotionContextType>({
  currentEmotion: null,
  analyzing: false,
  startScan: () => {},
});

interface EmotionProviderProps {
  children: ReactNode;
}

export const EmotionProvider: React.FC<EmotionProviderProps> = ({ children }) => {
  const [currentEmotion, setCurrentEmotion] = useState<Emotion>(null);
  const [analyzing, setAnalyzing] = useState(false);

  // The function to simulate the emotion scan
  const startScan = () => {
    setAnalyzing(true);
    setCurrentEmotion(null); // Clear previous emotion
    const emotions: Emotion[] = ['happy', 'sad', 'neutral', 'tired', 'surprised'];
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];

    const timeout = setTimeout(() => {
      setCurrentEmotion(randomEmotion);
      setAnalyzing(false);
    }, 3000); // Simulate a 3-second detection process

    return () => {
      clearTimeout(timeout);
    };
  };
  
  const value = {
    currentEmotion,
    analyzing,
    startScan,
  };

  return (
    <EmotionContext.Provider value={value}>
      {children}
    </EmotionContext.Provider>
  );
};