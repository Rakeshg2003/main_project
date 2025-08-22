// global.d.ts

// Explicitly declare modules that do not have @types packages
// or whose types are not being picked up automatically by tsconfig.
declare module 'expo-router';
declare module 'react-native-reanimated';
declare module 'lucide-react-native';
declare module '@react-native-community/slider';
declare module 'long';
declare module 'node';
declare module 'node-fetch';
declare module 'offscreencanvas';
declare module 'seedrandom';

// Core React and React Native types are usually handled by @types/react and @types/react-native
// but if they are still not found, you might need to declare them here as well as a last resort:
// declare module 'react';
// declare module 'react-native';
