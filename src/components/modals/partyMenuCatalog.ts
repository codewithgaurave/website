// Auto-extracted Party Menu Catalog
export interface MenuItemCatalog {
  name: string;
  category: string;
  cuisine: string;
  image: string;
  isNonVeg?: boolean;
}

export const primaryCuisineList = [
  { id: 'North Indian', name: 'North Indian', icon: '🛎️' },
  { id: 'Chinese', name: 'Chinese', icon: '🍜' },
  { id: 'South Indian', name: 'South Indian', icon: '🍃' },
  { id: 'Continental', name: 'Continental', icon: '🍴' },
  { id: 'Non-Veg', name: 'Non-Veg', icon: '🍗' },
  { id: 'Mughlai', name: 'Mughlai', icon: '👨‍🍳' },
  { id: 'Punjabi', name: 'Punjabi', icon: '🌾' },
  { id: 'Italian', name: 'Italian', icon: '🍕' },
  { id: 'Mexican', name: 'Mexican', icon: '🌮' },
  { id: 'Thai', name: 'Thai', icon: '🍲' },
  { id: 'Fast Food', name: 'Fast Food', icon: '🍔' }
];

export const secondaryCuisineList = [
  { id: 'Desserts', name: 'Desserts & Sweets', icon: '🍨' },
  { id: 'Beverages', name: 'Beverages', icon: '🍹' },
  { id: 'Street Food', name: 'Street Food & Chaat', icon: '🥟' },
  { id: 'Salads & Soups', name: 'Salads & Soups', icon: '🥗' }
];

export const getCategoryBadgeStyle = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes('main')) return 'bg-blue-50 text-[#0866ed] border-blue-100';
  if (cat.includes('snack') || cat.includes('starter')) return 'bg-emerald-50 text-emerald-700 border-emerald-100';
  if (cat.includes('breakfast')) return 'bg-amber-50 text-amber-800 border-amber-200';
  if (cat.includes('bread')) return 'bg-orange-50 text-orange-800 border-orange-200';
  if (cat.includes('rice')) return 'bg-cyan-50 text-cyan-800 border-cyan-200';
  if (cat.includes('dessert') || cat.includes('sweet')) return 'bg-pink-50 text-pink-700 border-pink-100';
  if (cat.includes('drink') || cat.includes('beverage')) return 'bg-purple-50 text-purple-700 border-purple-100';
  return 'bg-slate-50 text-slate-700 border-slate-200';
};

export const menuCatalog: MenuItemCatalog[] = [
  // North Indian
  {
    name: "Paneer Butter Masala",
    cuisine: "North Indian",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200"
  },
  {
    name: "Chicken Tikka Masala",
    cuisine: "North Indian",
    category: "Main Course",
    isNonVeg: true,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200"
  },
  {
    name: "Dal Makhani",
    cuisine: "North Indian",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200"
  },
  {
    name: "Samosa",
    cuisine: "North Indian",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200"
  },
  {
    name: "Shahi Paneer",
    cuisine: "North Indian",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200"
  },
  {
    name: "Poha",
    cuisine: "North Indian",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200"
  },
  {
    name: "Aloo Paratha",
    cuisine: "North Indian",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200"
  },
  {
    name: "Butter Naan",
    cuisine: "North Indian",
    category: "Bread",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200"
  },
  {
    name: "Tandoori Roti",
    cuisine: "North Indian",
    category: "Bread",
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=200"
  },
  {
    name: "Jeera Rice",
    cuisine: "North Indian",
    category: "Rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200"
  },
  {
    name: "Mix Veg Curry",
    cuisine: "North Indian",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=200"
  },

  // Chinese
  {
    name: "Hakka Noodles",
    cuisine: "Chinese",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200"
  },
  {
    name: "Chicken Fried Rice",
    cuisine: "Chinese",
    category: "Main Course",
    isNonVeg: true,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200"
  },
  {
    name: "Veg Fried Rice",
    cuisine: "Chinese",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200"
  },
  {
    name: "Veg Manchurian",
    cuisine: "Chinese",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200"
  },
  {
    name: "Spring Rolls",
    cuisine: "Chinese",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=200"
  },
  {
    name: "Chilli Paneer",
    cuisine: "Chinese",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200"
  },
  {
    name: "Honey Chilli Potato",
    cuisine: "Chinese",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200"
  },

  // South Indian
  {
    name: "Idli Sambar",
    cuisine: "South Indian",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200"
  },
  {
    name: "Masala Dosa",
    cuisine: "South Indian",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=200"
  },
  {
    name: "Medu Vada",
    cuisine: "South Indian",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200"
  },
  {
    name: "Uttapam",
    cuisine: "South Indian",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=200"
  },
  {
    name: "Curd Rice",
    cuisine: "South Indian",
    category: "Rice",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200"
  },

  // Continental
  {
    name: "White Sauce Pasta",
    cuisine: "Continental",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281699?w=200"
  },
  {
    name: "Garlic Bread with Cheese",
    cuisine: "Continental",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1619860860774-1e2e17343432?w=200"
  },
  {
    name: "Grilled Veggies with Herb Rice",
    cuisine: "Continental",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200"
  },
  {
    name: "Russian Salad",
    cuisine: "Continental",
    category: "Sides",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=200"
  },

  // Non-Veg
  {
    name: "Butter Chicken",
    cuisine: "Non-Veg",
    category: "Main Course",
    isNonVeg: true,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200"
  },
  {
    name: "Chicken Biryani",
    cuisine: "Non-Veg",
    category: "Rice",
    isNonVeg: true,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200"
  },
  {
    name: "Chicken Tikka",
    cuisine: "Non-Veg",
    category: "Snacks",
    isNonVeg: true,
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=200"
  },
  {
    name: "Egg Curry",
    cuisine: "Non-Veg",
    category: "Main Course",
    isNonVeg: true,
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=200"
  },
  {
    name: "Mutton Rogan Josh",
    cuisine: "Non-Veg",
    category: "Main Course",
    isNonVeg: true,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200"
  },

  // Mughlai
  {
    name: "Mughlai Paneer Korma",
    cuisine: "Mughlai",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200"
  },
  {
    name: "Mughlai Dum Biryani",
    cuisine: "Mughlai",
    category: "Rice",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200"
  },
  {
    name: "Shahi Tukda",
    cuisine: "Mughlai",
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1601303516534-4d1b5d9f2c15?w=200"
  },

  // Punjabi
  {
    name: "Chole Bhature",
    cuisine: "Punjabi",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=200"
  },
  {
    name: "Sarson Saag & Makki Roti",
    cuisine: "Punjabi",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=200"
  },
  {
    name: "Paneer Tikka",
    cuisine: "Punjabi",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200"
  },
  {
    name: "Amritsari Kulcha",
    cuisine: "Punjabi",
    category: "Bread",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200"
  },

  // Italian
  {
    name: "Margherita Pizza",
    cuisine: "Italian",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200"
  },
  {
    name: "Pasta Arrabiata (Red Sauce)",
    cuisine: "Italian",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281699?w=200"
  },
  {
    name: "Bruschetta",
    cuisine: "Italian",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=200"
  },

  // Mexican
  {
    name: "Mexican Tacos",
    cuisine: "Mexican",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200"
  },
  {
    name: "Veg Quesadilla",
    cuisine: "Mexican",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=200"
  },
  {
    name: "Nachos with Salsa & Cheese",
    cuisine: "Mexican",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=200"
  },

  // Thai
  {
    name: "Thai Green Curry with Rice",
    cuisine: "Thai",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=200"
  },
  {
    name: "Pad Thai Noodles",
    cuisine: "Thai",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=200"
  },

  // Fast Food
  {
    name: "Veg Burger",
    cuisine: "Fast Food",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200"
  },
  {
    name: "French Fries",
    cuisine: "Fast Food",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?w=200"
  },
  {
    name: "Veg Grilled Sandwich",
    cuisine: "Fast Food",
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=200"
  },
  {
    name: "Pav Bhaji",
    cuisine: "Fast Food",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=200"
  },

  // Desserts
  {
    name: "Gulab Jamun",
    cuisine: "Desserts",
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1601303516534-4d1b5d9f2c15?w=200"
  },
  {
    name: "Rasgulla",
    cuisine: "Desserts",
    category: "Dessert",
    image: "https://images.unsplash.com/photo-1601303516534-4d1b5d9f2c15?w=200"
  },

  // Beverages
  {
    name: "Cold Coffee",
    cuisine: "Beverages",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=200"
  },
  {
    name: "Fresh Lime Soda",
    cuisine: "Beverages",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=200"
  }
];


