import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { MenuItemType } from '@/types/menu';

// Define cart context type
interface CartContextType {
  cartItems: (MenuItemType & { quantity: number })[];
  totalItems: number;
  totalPrice: number;
  addToCart: (item: MenuItemType) => void;
  decreaseQuantity: (itemId: string) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
}

// Create context with default values
export const CartContext = createContext<CartContextType>({
  cartItems: [],
  totalItems: 0,
  totalPrice: 0,
  addToCart: () => {},
  decreaseQuantity: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
});

// Provider component
export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<(MenuItemType & { quantity: number })[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  // Update totals when cart changes
  useEffect(() => {
    const items = cartItems.reduce((total, item) => total + item.quantity, 0);
    const price = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    
    setTotalItems(items);
    setTotalPrice(price);
  }, [cartItems]);

  // Add item to cart
  const addToCart = (item: MenuItemType) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(i => i.id === item.id);
      
      if (existingItem) {
        // Item exists, increase quantity
        return prevItems.map(i => 
          i.id === item.id 
            ? { ...i, quantity: i.quantity + 1 } 
            : i
        );
      } else {
        // Item doesn't exist, add new item
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
  };

  // Decrease item quantity
  const decreaseQuantity = (itemId: string) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(i => i.id === itemId);
      
      if (existingItem && existingItem.quantity > 1) {
        // Decrease quantity
        return prevItems.map(i => 
          i.id === itemId 
            ? { ...i, quantity: i.quantity - 1 } 
            : i
        );
      } else {
        // Remove item if quantity would be 0
        return prevItems.filter(i => i.id !== itemId);
      }
    });
  };

  // Remove item from cart
  const removeFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(i => i.id !== itemId));
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItems,
        totalPrice,
        addToCart,
        decreaseQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};