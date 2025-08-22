// types/menu.ts

export type MenuItemType = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  tags: string[];
  rating: number;
};

export type CategoryType = {
  id: string;
  name: string;
};