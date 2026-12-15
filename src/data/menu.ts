import { Category, MenuItem } from '@/models/types';

// Mock menu. The restaurant will send the real menu and photos later.

export const CATEGORIES: Category[] = ['Plov', 'Salads', 'Soups', 'Hot dishes', 'Bread & drinks'];

export const MENU: MenuItem[] = [
  {
    id: 'wedding-plov',
    name: 'Wedding plov',
    category: 'Plov',
    price: 65000,
    prepTime: 60,
    description:
      'Tashkent wedding plov with yellow carrots, beef, chickpeas, raisins and quail eggs. Cooked in a big kazan over fire.',
    photo: '🍛',
  },
  {
    id: 'samarkand-plov',
    name: 'Samarkand plov',
    category: 'Plov',
    price: 60000,
    prepTime: 60,
    description:
      'Layered plov in the Samarkand style: rice, lamb and carrots are not mixed, served with a whole head of garlic.',
    photo: '🍚',
  },
  {
    id: 'bukhara-plov',
    name: 'Bukhara plov with quince',
    category: 'Plov',
    price: 62000,
    prepTime: 70,
    description: 'Sweet and savoury plov with beef, quince, dried apricots and barberries.',
    photo: '🥘',
  },
  {
    id: 'achichuk',
    name: 'Achichuk salad',
    category: 'Salads',
    price: 18000,
    prepTime: 10,
    description: 'Thin slices of tomato and sweet onion with basil and black pepper. Made for plov.',
    photo: '🍅',
  },
  {
    id: 'tashkent-salad',
    name: 'Tashkent salad',
    category: 'Salads',
    price: 32000,
    prepTime: 15,
    description: 'Green radish, boiled beef, fried onion and a boiled egg.',
    photo: '🥗',
  },
  {
    id: 'garden-salad',
    name: 'Garden salad',
    category: 'Salads',
    price: 22000,
    prepTime: 10,
    description: 'Cucumbers, tomatoes, sweet peppers, herbs and sunflower oil.',
    photo: '🥒',
  },
  {
    id: 'shurpa',
    name: 'Shurpa',
    category: 'Soups',
    price: 35000,
    prepTime: 30,
    description: 'Clear lamb soup with big pieces of potato, carrot and fresh herbs.',
    photo: '🍲',
  },
  {
    id: 'mastava',
    name: 'Mastava',
    category: 'Soups',
    price: 30000,
    prepTime: 25,
    description: 'Thick rice soup with beef and vegetables, served with suzma (strained yoghurt).',
    photo: '🥣',
  },
  {
    id: 'lagman',
    name: 'Lagman',
    category: 'Soups',
    price: 38000,
    prepTime: 25,
    description: 'Hand-pulled noodles in a rich beef and vegetable sauce.',
    photo: '🍜',
  },
  {
    id: 'manti',
    name: 'Manti (5 pcs)',
    category: 'Hot dishes',
    price: 40000,
    prepTime: 40,
    description: 'Steamed dumplings with lamb and onion, served with sour cream.',
    photo: '🥟',
  },
  {
    id: 'shashlik',
    name: 'Lamb shashlik',
    category: 'Hot dishes',
    price: 28000,
    prepTime: 25,
    description: 'One skewer of lamb grilled over charcoal, with pickled onion.',
    photo: '🍢',
  },
  {
    id: 'samsa',
    name: 'Tandoor samsa',
    category: 'Hot dishes',
    price: 15000,
    prepTime: 35,
    description: 'Flaky pastry with beef and onion, baked on the wall of a clay tandoor.',
    photo: '🥧',
  },
  {
    id: 'non',
    name: 'Tandoor bread (non)',
    category: 'Bread & drinks',
    price: 6000,
    prepTime: 5,
    description: 'Fresh round bread from the tandoor, with sesame.',
    photo: '🫓',
  },
  {
    id: 'green-tea',
    name: 'Green tea (pot)',
    category: 'Bread & drinks',
    price: 10000,
    prepTime: 5,
    description: 'A pot of green tea for the whole table.',
    photo: '🍵',
  },
  {
    id: 'kompot',
    name: 'Kompot (1 litre)',
    category: 'Bread & drinks',
    price: 20000,
    prepTime: 5,
    description: 'Home-made drink of dried apricots, cherries and apples.',
    photo: '🧃',
  },
];

export function getMenuItem(id: string): MenuItem | undefined {
  return MENU.find((item) => item.id === id);
}

// Soft background colour of the picture tile for each category.
export const CATEGORY_COLORS: Record<Category, string> = {
  Plov: '#FCE7C8',
  Salads: '#DDF0DA',
  Soups: '#F9DCCF',
  'Hot dishes': '#F3E0C6',
  'Bread & drinks': '#DCEBF5',
};
