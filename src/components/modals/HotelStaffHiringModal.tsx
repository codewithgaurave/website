"use client";
import React, { useState, useEffect } from 'react';
import { 
  X, Check, Plus, Trash2, ArrowRight, ArrowLeft, 
  CheckCircle2, Loader2, Calendar, Utensils, Search,
  ChevronDown, Building2, Home as HomeIcon, Tag, Percent, Phone,
  Clock, Flame, ShieldCheck, AlertCircle, Sparkles
} from 'lucide-react';
import Swal from 'sweetalert2';
import { getApiBaseUrl } from '@/lib/apiConfig';
import { INDIA_STATES_AND_DISTRICTS, ALL_INDIAN_STATES } from '@/lib/indiaData';

export type ServiceTabType = 'commercial' | 'homecook' | 'daily' | 'party';

interface HotelStaffHiringModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: ServiceTabType;
}

export interface CommercialStaffItem {
  id: string;
  category: string;
  role: string;
  vacancies: number | string;
  salary: string;
  salaryCustom?: boolean;
  salaryCustomVal?: string;
  experience: string;
  expCustom?: boolean;
  expCustomVal?: string;
  shiftType: string;
  shiftCustomVal?: string;
  allowedLeave: string;
  leaveCustomVal?: string;
  joiningTimeline: string;
  joiningCustomVal?: string;
  facilities: string;
  facilitiesCustomVal?: string;
  otherPerks?: string;
  isUrgent?: boolean;
}

export interface DailyStaffItem {
  id?: string;
  category?: string;
  role: string;
  genderPref?: string;
  count: number;
  ratePerDay: number;
  startDate: string;
  endDate?: string;
  startTime: string;
  endTime: string;
  days: number;
}

export interface PartyMealCategoryCount {
  starter: number;
  mainCourse: number;
  breads: number;
  rice: number;
  drinks: number;
  sides: number;
}

export interface PartyMealItem {
  name: string; // 'Breakfast' | 'Lunch' | 'Dinner'
  guests: number;
  menuMode: 'now' | 'later' | null;
  menu: string[];
  categories: PartyMealCategoryCount;
}

export interface PartyDateEvent {
  date: string;
  eventType: string;
  meals: PartyMealItem[];
}

const commercialServiceCategories = [
  'Chef / Kitchen Staff',
  'Service & Managing Staff',
  'Cleaning and Other Staff'
];

const commercialStaffCategoriesMap: Record<string, string[]> = {
  'Chef / Kitchen Staff': [
    'North Indian Chef',
    'South Indian Chef',
    'Chinese Chef',
    'Tandoor Chef',
    'Continental Chef',
    'Italian / Mexican Chef',
    'Mughlai Chef',
    'Bakery Chef',
    'Sweets & Deserts Chef',
    'Chat Experts Chef',
    'Multicuisine Chef',
    'Head Chef/ Master Chef',
    'Commi 1 / Commi 2',
    'Kitchen Helper / Commis 3'
  ],
  'Service & Managing Staff': [
    'Managers',
    'Front Office Staff',
    'Captain / Service Representatives',
    'Bartender',
    'Waiter/ Steward',
    'Host / Hostess'
  ],
  'Cleaning and Other Staff': [
    'Housekeeping Attendant',
    'Cleaning Supervisor',
    'Room Attendant',
    'Public Area Cleaner',
    'Dishwasher / Utility Staff',
    'UT- Boy'
  ]
};

const commercialPropertyCategories = [
  'Restaurant',
  'Hotel',
  'Cafe / Coffee Shop',
  'Resort',
  'Cloud Kitchen',
  'Bar & Pub / Lounge',
  'Bakery & Confectionery',
  'Catering / Banquet',
  'Fast Food / QSR',
  'Dhaba',
  'Food Truck / Stall',
  'Office / Corporate Canteen',
  'Club',
  'Other'
];

const commercialSalaryRanges = [
  '₹8,000 – ₹12,000',
  '₹12,000 – ₹15,000',
  '₹15,000 – ₹20,000',
  '₹20,000 – ₹25,000',
  '₹25,000 – ₹35,000',
  '₹35,000 – ₹50,000',
  '₹50,000 – ₹75,000',
  '₹75,000+',
  'Custom Range'
];

const commercialExpOptions = [
  'Fresher / Entry Level',
  '0 – 1 Year',
  '1 – 2 Years',
  '2 – 5 Years',
  '5 – 8 Years',
  '8+ Years',
  'Custom'
];

const commercialShiftOptions = [
  'Full Time (10-12 hrs)',
  'Full Time (8-9 hrs)',
  'Part Time (4-6 hrs)',
  'Night Shift',
  'Rotational Shift',
  'Split Shift',
  'Custom'
];

const commercialLeaveOptions = [
  '1 day/month',
  '2 days/month',
  '3 days/month',
  '4 days/month',
  '5 days/month',
  '6 days/month',
  'Custom'
];

const commercialJoiningOptions = [
  'Immediate',
  'Within 3 Days',
  'Within 1 Week',
  'Within 15 Days',
  'Within 1 Month',
  'Custom'
];

const commercialFacilitiesOptions = [
  'Food & Accommodation',
  'Only Food Provided',
  'Only Accommodation Provided',
  'No Food / No Accommodation',
  'Food + Travel Allowance',
  'Custom'
];

// Homecook constants matching Admin Panel
const domesticCookPreferences = [
  'Basic Cook ( Home style Food- Less Experience @14k-18k/Month)',
  'Standard Cook (Multicuisine- Indian, Chinese, South @18k-25k/Month )',
  'Premium Chef ( Multicuisine Professional >@25k/month)'
];

const cookLevels = [
  { id: 'basic', name: 'Basic Cook', desc: 'Simple home-made food with good experience.', salary: '₹14,000 – ₹18,000/month', badge: '₹14K – ₹18K/mo' },
  { id: 'standard', name: 'Standard Cook', desc: 'Multi-cuisine cooking with highly experienced staff.', salary: '₹18,000 – ₹25,000/month', badge: '₹18K – ₹25K/mo' },
  { id: 'premium', name: 'Premium Chef', desc: 'Expert multi-cuisine private chef with high experience.', salary: '₹25,000+/month', badge: '₹25K+/mo' }
];

const domesticFoodPreferences = [
  'Pure Veg',
  'Non-Vegetarian',
  'Both (Veg & Non-Veg)',
  'Jain Food',
  'Eggetarian',
  'Vegan'
];

const foodPreferences = ['Pure Veg', 'Non-Vegetarian', 'Both (Veg & Non-Veg)', 'Jain Food', 'Vegan', 'Eggetarian'];
const serviceDurations = [
  '10 Hours – ( Morning to Evening)',
  '24 Hours – Live-in',
  'Part Time (Morning / Evening)'
];

const domesticSalaries = [
  '₹5,000 – ₹8,000/month',
  '₹8,000 – ₹12,000/month',
  '₹12,000 – ₹18,000/month',
  '₹18,000 – ₹25,000/month',
  '₹25,000 – ₹35,000/month',
  'Custom Range'
];

const domesticExpOptions = [
  'Fresher',
  '6 months – 1 year',
  '1 – 2 years',
  '2 – 3 years',
  '3 – 5 years',
  '5+ years',
  'Custom'
];

const domesticJoiningOptions = [
  'Immediate',
  'Within 3 Days',
  'Within 1 Week',
  'Within 15 Days',
  'Within 1 Month',
  'Custom'
];

const domesticLeaveOptions = [
  '1 day/month',
  '2 days/month',
  '3 days/month',
  '4 days/month',
  'Custom'
];

const domesticFareOptions = [
  'No Reimbursement',
  'Included in Salary',
  '₹500 – ₹1,000/month Extra',
  'Actual Fare Provided',
  'Custom'
];

const familyMemberOptions = [
  '1 – 2 Members',
  '3 – 4 Members',
  '5 – 6 Members',
  '7 – 8 Members',
  '8+ Members'
];

// Daily staff constants
const dailyRoles = [
  { role: 'Chef / Main Cook', rate: 1499, category: 'Kitchen Staff' },
  { role: 'Home Cook', rate: 1199, category: 'Kitchen Staff' },
  { role: 'Kitchen Helper', rate: 699, category: 'Kitchen Staff' },
  { role: 'Waiter / Steward', rate: 899, category: 'Service Staff' },
  { role: 'Cleaner / Housekeeping', rate: 599, category: 'Housekeeping Staff' },
  { role: 'Kitchen Manager / Supervisor', rate: 1699, category: 'Management Staff' },
  { role: 'Bartender / Beverage Staff', rate: 1299, category: 'Service Staff' },
  { role: 'Tandoor / Chinese Chef', rate: 2499, category: 'Kitchen Staff' },
  { role: 'Captain / Supervisor', rate: 1499, category: 'Service Staff' }
];

// Party constants & Catalog matching reference HTML
const occasionTypes = [
  'Birthday Party',
  'Anniversary',
  'Wedding',
  'Engagement',
  'Corporate Event',
  'House Party',
  'Festival',
  'Other'
];

const GUEST_RATE = 55;

const CATEGORY_RATES: { [key: string]: number } = {
  starter: 250,
  mainCourse: 250,
  breads: 150,
  rice: 200,
  drinks: 100,
  sides: 100
};

const PLATFORM_FEE_PERCENT = 10;
const GST_PERCENT = 18;
const COUPON_PERCENT = 20;

export interface MenuItemCatalog {
  name: string;
  category: string;
  cuisine: string;
  image: string;
  isNonVeg?: boolean;
}

const primaryCuisineList = [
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

const secondaryCuisineList = [
  { id: 'Desserts', name: 'Desserts & Sweets', icon: '🍨' },
  { id: 'Beverages', name: 'Beverages', icon: '🍹' },
  { id: 'Street Food', name: 'Street Food & Chaat', icon: '🥟' },
  { id: 'Salads & Soups', name: 'Salads & Soups', icon: '🥗' }
];

const getCategoryBadgeStyle = (category: string) => {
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

const menuCatalog: MenuItemCatalog[] = [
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

export default function HotelStaffHiringModal({ isOpen, onClose, initialService = 'commercial' }: HotelStaffHiringModalProps) {
  const [activeTab, setActiveTab] = useState<ServiceTabType>(initialService);
  const [step, setStep] = useState<number>(1);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Common User & Auth states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('Uttar Pradesh');
  const [city, setCity] = useState('Lucknow');
  const [otpSent, setOtpSent] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [timer, setTimer] = useState(0);
  const [userToken, setUserToken] = useState<string | null>(null);

  // Dynamic Master Data State (with smart defaults)
  const [masterStates, setMasterStates] = useState({
    jobPositions: [] as string[],
    commercialCategories: commercialServiceCategories,
    staffMap: commercialStaffCategoriesMap,
    propertyCategories: commercialPropertyCategories,
    commercialSalaries: commercialSalaryRanges,
    commercialExperiences: commercialExpOptions,
    commercialShifts: commercialShiftOptions,
    commercialLeaves: commercialLeaveOptions,
    commercialJoining: commercialJoiningOptions,
    commercialFacilities: commercialFacilitiesOptions,
    domesticSalaries: domesticSalaries,
    cookPreferences: domesticCookPreferences,
    cookingPreferences: domesticFoodPreferences,
    familyMembers: familyMemberOptions,
    occasionTypes: occasionTypes,
    mealTypes: ['Breakfast', 'Lunch', 'High Tea / Snacks', 'Dinner'],
    dailyRoles: dailyRoles,
    states: [] as any[],
    cities: [] as string[]
  });

  // 1. Commercial State (Multi-Staff & Full Specification)
  const [commercialPropertyCategory, setCommercialPropertyCategory] = useState('Restaurant');
  const [commercialBusinessName, setCommercialBusinessName] = useState('');
  const [commercialAddress, setCommercialAddress] = useState('');
  const [commercialStaffList, setCommercialStaffList] = useState<CommercialStaffItem[]>([
    {
      id: '1',
      category: 'Chef / Kitchen Staff',
      role: 'Head Chef/ Master Chef',
      vacancies: 1,
      salary: '₹12,000 – ₹15,000',
      salaryCustom: false,
      salaryCustomVal: '',
      experience: '2 – 5 Years',
      expCustom: false,
      expCustomVal: '',
      shiftType: 'Full Time (10-12 hrs)',
      shiftCustomVal: '',
      allowedLeave: '2 days/month',
      leaveCustomVal: '',
      joiningTimeline: 'Immediate',
      joiningCustomVal: '',
      facilities: 'Food & Accommodation',
      facilitiesCustomVal: '',
      otherPerks: '',
      isUrgent: false
    }
  ]);

  const handleAddCommercialStaff = () => {
    setCommercialStaffList(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        category: 'Chef / Kitchen Staff',
        role: 'Commi 1 / Commi 2',
        vacancies: 1,
        salary: '₹12,000 – ₹15,000',
        salaryCustom: false,
        salaryCustomVal: '',
        experience: '1 – 2 Years',
        expCustom: false,
        expCustomVal: '',
        shiftType: 'Full Time (10-12 hrs)',
        shiftCustomVal: '',
        allowedLeave: '2 days/month',
        leaveCustomVal: '',
        joiningTimeline: 'Immediate',
        joiningCustomVal: '',
        facilities: 'Food & Accommodation',
        facilitiesCustomVal: '',
        otherPerks: '',
        isUrgent: false
      }
    ]);
  };

  const handleRemoveCommercialStaff = (id: string) => {
    if (commercialStaffList.length === 1) return;
    setCommercialStaffList(prev => prev.filter(s => s.id !== id));
  };

  const handleUpdateCommercialStaff = (id: string, field: keyof CommercialStaffItem, value: any) => {
    setCommercialStaffList(prev => prev.map(s => {
      if (s.id === id) {
        const updated = { ...s, [field]: value };
        if (field === 'category') {
          const roles = masterStates.staffMap[value] || commercialStaffCategoriesMap[value] || [];
          updated.role = roles[0] || 'Head Chef/ Master Chef';
        }
        if (field === 'salary') {
          updated.salaryCustom = value === 'Custom Range';
        }
        if (field === 'experience') {
          updated.expCustom = value === 'Custom';
        }
        return updated;
      }
      return s;
    }));
  };

  const [commercialAgreeTerms, setCommercialAgreeTerms] = useState(true);

  // 2. Homecook State (Full Specification Matching Admin Panel)
  const [homeAddress, setHomeAddress] = useState('');
  const [dStaffCategory, setDStaffCategory] = useState('Home Cook');
  const [homeCookLevel, setHomeCookLevel] = useState(domesticCookPreferences[1]);
  const [homeFamilyMembers, setHomeFamilyMembers] = useState('3 – 4 Members');
  const [homeGenderPref, setHomeGenderPref] = useState('Anyone');
  const [homeFoodPref, setHomeFoodPref] = useState('Pure Veg');
  const [homeDuration, setHomeDuration] = useState('10 Hours – ( Morning to Evening)');
  const [homeSalary, setHomeSalary] = useState('₹12,000 – ₹18,000/month');
  const [homeSalaryCustom, setHomeSalaryCustom] = useState(false);
  const [homeSalaryCustomVal, setHomeSalaryCustomVal] = useState('');
  const [homeExp, setHomeExp] = useState('1 – 2 years');
  const [homeExpCustomVal, setHomeExpCustomVal] = useState('');
  const [homeJoining, setHomeJoining] = useState('Immediate');
  const [homeJoiningCustomVal, setHomeJoiningCustomVal] = useState('');
  const [homeLeave, setHomeLeave] = useState('2 days/month');
  const [homeFare, setHomeFare] = useState('No Reimbursement');
  const [homeFareCustomVal, setHomeFareCustomVal] = useState('');
  const [homeStartDate, setHomeStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [homeAgreeTerms, setHomeAgreeTerms] = useState(true);

  // 3. Daily Staff State
  const [dailyHiringPurpose, setDailyHiringPurpose] = useState<'commercial' | 'domestic'>('commercial');
  const [dailyBusinessType, setDailyBusinessType] = useState('Restaurant');
  const [dailyGenderPref, setDailyGenderPref] = useState('Any Gender');
  const [dailyOutletName, setDailyOutletName] = useState('');
  const [dailyAddress, setDailyAddress] = useState('');
  const [dailyStaffList, setDailyStaffList] = useState<DailyStaffItem[]>([
    {
      id: '1',
      category: 'Kitchen Staff',
      role: 'Chef / Main Cook',
      genderPref: 'Any Gender',
      count: 1,
      ratePerDay: 1499,
      startDate: new Date().toISOString().split('T')[0],
      startTime: '10:00',
      endTime: '20:00',
      days: 1
    }
  ]);

  const addDailyStaffRow = () => {
    setDailyStaffList(prev => [
      ...prev,
      {
        id: String(Date.now()),
        category: 'Kitchen Staff',
        role: 'Waiter / Steward',
        genderPref: 'Any Gender',
        count: 1,
        ratePerDay: 899,
        startDate: new Date().toISOString().split('T')[0],
        startTime: '10:00',
        endTime: '20:00',
        days: 1
      }
    ]);
  };

  const removeDailyStaffRow = (index: number) => {
    if (dailyStaffList.length <= 1) return;
    setDailyStaffList(prev => prev.filter((_, i) => i !== index));
  };

  const updateDailyStaffRow = (index: number, fields: Partial<DailyStaffItem>) => {
    setDailyStaffList(prev => prev.map((item, i) => {
      if (i === index) {
        const updated = { ...item, ...fields };
        if (fields.role) {
          const selected = masterStates.dailyRoles.find(r => r.role === fields.role) || dailyRoles.find(r => r.role === fields.role);
          updated.ratePerDay = selected ? selected.rate : 999;
          if (selected?.category) updated.category = selected.category;
        }
        return updated;
      }
      return item;
    }));
  };
  const [dailyAgreeTerms, setDailyAgreeTerms] = useState(true);

  // 4. Party Chef State (Dynamic 5-Step multi-date & multi-meal system)
  const [partyVenueAddress, setPartyVenueAddress] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [appliedCouponInfo, setAppliedCouponInfo] = useState<any | null>(null);
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [availableOffers, setAvailableOffers] = useState<any[]>([]);
  const [isValidatingCoupon, setIsValidatingCoupon] = useState<boolean>(false);
  const [partyNewDateInput, setPartyNewDateInput] = useState('');
  const [partyDates, setPartyDates] = useState<PartyDateEvent[]>([
    {
      date: new Date().toISOString().split('T')[0],
      eventType: 'Birthday Party',
      meals: [
        {
          name: 'Dinner',
          guests: 20,
          menuMode: null,
          menu: [],
          categories: { starter: 0, mainCourse: 0, breads: 0, rice: 0, drinks: 0, sides: 0 }
        }
      ]
    }
  ]);

  // Menu Modal State for Party Chef
  const [dynamicMenuCatalog, setDynamicMenuCatalog] = useState<MenuItemCatalog[]>(menuCatalog);
  const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
  const [activeDateIndex, setActiveDateIndex] = useState<number | null>(null);
  const [activeMealIndex, setActiveMealIndex] = useState<number | null>(null);
  const [tempSelectedMenu, setTempSelectedMenu] = useState<string[]>([]);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [menuSearchQuery, setMenuSearchQuery] = useState<string>('');
  const [foodTypeFilter, setFoodTypeFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [showMoreCuisines, setShowMoreCuisines] = useState<boolean>(false);

  useEffect(() => {
    const fetchAllMasters = async () => {
      try {
        const API_BASE = getApiBaseUrl();
        const fetchMaster = async (cat: string) => {
          try {
            const res = await fetch(`${API_BASE}/api/masters/${cat}`);
            const data = await res.json();
            if (data && data.success && Array.isArray(data.masters) && data.masters.length > 0) {
              return data.masters;
            }
          } catch (e) {}
          return null;
        };

        const [
          positionsData,
          propCatData,
          salaryData,
          expData,
          shiftData,
          leaveData,
          joiningData,
          facilityData,
          cookPrefData,
          cookingPrefData,
          familyData,
          eventsData,
          mealTypeData,
          statesData,
          plansData
        ] = await Promise.all([
          fetchMaster('job-positions'),
          fetchMaster('property-categories'),
          fetchMaster('salaries'),
          fetchMaster('experiences'),
          fetchMaster('shift-types'),
          fetchMaster('leaves'),
          fetchMaster('joining-types'),
          fetchMaster('facilities'),
          fetchMaster('cook-preferences'),
          fetchMaster('cooking-preferences'),
          fetchMaster('family-members'),
          fetchMaster('events'),
          fetchMaster('meal-types'),
          fetchMaster('states'),
          (async () => {
            try {
              const pRes = await fetch(`${API_BASE}/api/plans`);
              const pData = await pRes.json();
              if (pData && pData.success && Array.isArray(pData.plans) && pData.plans.length > 0) {
                return pData.plans;
              }
            } catch (pe) {}
            return null;
          })()
        ]);

        setMasterStates(prev => {
          const next = { ...prev };
          if (positionsData && positionsData.length > 0) {
            next.jobPositions = positionsData.map((p: any) => p.name);
          }
          if (propCatData && propCatData.length > 0) {
            next.propertyCategories = propCatData.map((p: any) => p.name);
          }
          if (salaryData && salaryData.length > 0) {
            next.commercialSalaries = salaryData.map((s: any) => s.name);
            next.domesticSalaries = salaryData.map((s: any) => s.name);
          }
          if (expData && expData.length > 0) {
            next.commercialExperiences = expData.map((e: any) => e.name);
          }
          if (shiftData && shiftData.length > 0) {
            next.commercialShifts = shiftData.map((s: any) => s.name);
          }
          if (leaveData && leaveData.length > 0) {
            next.commercialLeaves = leaveData.map((l: any) => l.name);
          }
          if (joiningData && joiningData.length > 0) {
            next.commercialJoining = joiningData.map((j: any) => j.name);
          }
          if (facilityData && facilityData.length > 0) {
            next.commercialFacilities = facilityData.map((f: any) => f.name);
          }
          if (cookPrefData && cookPrefData.length > 0) {
            next.cookPreferences = cookPrefData.map((c: any) => c.name);
          }
          if (cookingPrefData && cookingPrefData.length > 0) {
            next.cookingPreferences = cookingPrefData.map((c: any) => c.name);
          }
          if (familyData && familyData.length > 0) {
            next.familyMembers = familyData.map((f: any) => f.name);
          }
          if (eventsData && eventsData.length > 0) {
            next.occasionTypes = eventsData.map((e: any) => e.name);
          }
          if (mealTypeData && mealTypeData.length > 0) {
            next.mealTypes = mealTypeData.map((m: any) => m.name);
          }
          if (statesData && statesData.length > 0) {
            next.states = statesData;
          }
          if (plansData && plansData.length > 0) {
            const mappedDaily = plansData.map((p: any) => ({
              role: p.title || p.label || p.name || 'Staff',
              rate: p.rate || p.price || 999,
              category: p.category || 'Kitchen Staff'
            }));
            next.dailyRoles = mappedDaily;
          }
          return next;
        });
      } catch (err) {
        console.error('Master sync failed', err);
      }
    };

    fetchAllMasters();

    const fetchDynamicMenu = async () => {
      try {
        const res = await fetch('/api/menu-items');
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const mapped: MenuItemCatalog[] = json.data.map((item: any) => ({
            name: item.name,
            cuisine: item.cuisine,
            category: item.category,
            isNonVeg: item.foodType === 'non-veg' || !!item.isNonVeg,
            image: (item.image && (item.image.startsWith('http://') || item.image.startsWith('https://')))
              ? item.image 
              : `https://api.zomocook.in/${(item.image || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200').replace(/^\/+/, '')}`
          }));
          setDynamicMenuCatalog(mapped);
        }
      } catch (e) {
        console.error('Failed to load dynamic menu', e);
      }
    };

    fetchDynamicMenu();

    // Fetch dynamic offers created from ZomoCook_Backend / ZomoCook_AdminPanel
    const fetchDynamicOffers = async () => {
      try {
        const API_BASE = getApiBaseUrl();
        const res = await fetch(`${API_BASE}/api/offers?activeOnly=true&platform=Website&applicableOn=Chef for Party`);
        const json = await res.json();
        if (json.success && Array.isArray(json.offers) && json.offers.length > 0) {
          setAvailableOffers(json.offers.filter((o: any) => o.isActive !== false));
        } else {
          setAvailableOffers([
            { code: 'ZOMO40', title: 'ZOMO40', subtitle: 'Flat 40% OFF on 1st Booking', offerType: 'PERCENTAGE', discountValue: 40 },
            { code: 'NEW50', title: 'NEW50', subtitle: 'Get 50% OFF on Daily Staff Hiring', offerType: 'PERCENTAGE', discountValue: 50 },
            { code: 'PARTY20', title: 'PARTY20', subtitle: 'Get 20% OFF on Chef for Party', offerType: 'PERCENTAGE', discountValue: 20 }
          ]);
        }
      } catch (e) {
        setAvailableOffers([
          { code: 'ZOMO40', title: 'ZOMO40', subtitle: 'Flat 40% OFF on 1st Booking', offerType: 'PERCENTAGE', discountValue: 40 },
          { code: 'NEW50', title: 'NEW50', subtitle: 'Get 50% OFF on Daily Staff Hiring', offerType: 'PERCENTAGE', discountValue: 50 },
          { code: 'PARTY20', title: 'PARTY20', subtitle: 'Get 20% OFF on Chef for Party', offerType: 'PERCENTAGE', discountValue: 20 }
        ]);
      }
    };

    fetchDynamicOffers();
  }, []);

  const handleApplyCouponCode = async (codeToApply?: string) => {
    const code = (codeToApply || couponInput).trim().toUpperCase();
    if (!code) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    setIsValidatingCoupon(true);
    setCouponError(null);

    try {
      const API_BASE = getApiBaseUrl();
      const res = await fetch(`${API_BASE}/api/offers/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          orderAmount: partyPricing.subtotal,
          platform: 'Website',
          applicableOn: 'Chef for Party'
        })
      });
      const data = await res.json();

      if (data.success && data.valid) {
        setAppliedCoupon(code);
        setAppliedCouponInfo(data.offer || { code, discountAmount: data.discountAmount || 0 });
        setCouponInput(code);
        setCouponError(null);
      } else {
        setAppliedCoupon(null);
        setAppliedCouponInfo(null);
        setCouponError(data.message || 'Invalid or expired coupon code.');
      }
    } catch (err: any) {
      // Fallback calculation if backend API offline
      const matchingOffer = availableOffers.find(o => o.code === code);
      if (matchingOffer || ['ZOMO20', 'PARTY20', 'ZOMO40', 'NEW50'].includes(code)) {
        const discPercent = matchingOffer?.discountValue || (code === 'ZOMO40' ? 40 : code === 'NEW50' ? 50 : 20);
        const discAmt = Math.round(partyPricing.subtotal * (discPercent / 100));
        setAppliedCoupon(code);
        setAppliedCouponInfo({
          code,
          title: matchingOffer?.title || code,
          discountAmount: discAmt,
          discountValue: discPercent,
          offerType: matchingOffer?.offerType || 'PERCENTAGE'
        });
        setCouponInput(code);
        setCouponError(null);
      } else {
        setCouponError('Invalid coupon code.');
      }
    } finally {
      setIsValidatingCoupon(false);
    }
  };

  const toggleCuisineSelection = (cuisineId: string) => {
    setSelectedCuisines(prev => 
      prev.includes(cuisineId) ? prev.filter(c => c !== cuisineId) : [...prev, cuisineId]
    );
  };

  const clearAllCuisines = () => {
    setSelectedCuisines([]);
    setMenuSearchQuery('');
    setFoodTypeFilter('all');
  };

  // Payment Method and Terms
  const [paymentMethod, setPaymentMethod] = useState<'upi'>('upi');
  const [partyAgreeTerms, setPartyAgreeTerms] = useState<boolean>(false);

  // Global Submission & Success
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const API_BASE = getApiBaseUrl();

  // Reset tab when initialService changes
  useEffect(() => {
    if (initialService) {
      setActiveTab(initialService);
      setStep(1);
      setBookingSuccess(false);
    }
  }, [initialService, isOpen]);

  // Timer countdown
  useEffect(() => {
    let interval: any;
    if (timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // Check stored user
  useEffect(() => {
    if (isOpen) {
      setShowExitConfirm(false);
      try {
        const storedUser = localStorage.getItem('zomo_user');
        const storedToken = localStorage.getItem('zomo_token');
        if (storedUser && storedToken) {
          const parsed = JSON.parse(storedUser);
          if (parsed.phone) {
            setPhone(parsed.phone);
            setName(parsed.name || '');
            if (parsed.email) setEmail(parsed.email);
            setIsPhoneVerified(true);
            setUserToken(storedToken);
          }
        }
      } catch (e) {}
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Date Formatting Helper
  const formatDate = (dateStr: string) => {
    if (!dateStr) return 'Select Date';
    try {
      const d = new Date(dateStr + 'T00:00:00');
      return d.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  // Handle Send OTP
  const handleSendOtp = async () => {
    const cleanPhone = phone.trim().replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      Swal.fire({
        icon: 'warning',
        title: 'Mobile Number Required',
        text: 'Please enter a valid 10-digit mobile number.',
        confirmButtonColor: '#0866ed'
      });
      return;
    }

    setIsSendingOtp(true);
    try {
      const res = await fetch(`${API_BASE}/api/admin/users/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone })
      });
      const data = await res.json();
      if (data.success) {
        setOtpSent(true);
        setTimer(60);
        if (data.otp) {
          setOtpValue(String(data.otp));
        }
        Swal.fire({
          icon: 'success',
          title: 'OTP Sent!',
          text: data.otp ? `OTP sent: ${data.otp}` : `OTP has been sent to ${cleanPhone}.`,
          confirmButtonColor: '#0866ed'
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Failed to Send OTP',
          text: data.message || 'Please check the mobile number and try again.',
          confirmButtonColor: '#0866ed'
        });
      }
    } catch (err: any) {
      Swal.fire({
        icon: 'error',
        title: 'Network Error',
        text: 'Unable to connect to SMS server. Please try again later.',
        confirmButtonColor: '#0866ed'
      });
    } finally {
      setIsSendingOtp(false);
    }
  };

  // Handle Verify OTP
  const handleVerifyOtp = async () => {
    if (!otpValue || otpValue.length < 4) {
      Swal.fire({
        icon: 'warning',
        title: 'Enter OTP',
        text: 'Please enter the 6-digit verification code.',
        confirmButtonColor: '#0866ed'
      });
      return;
    }

    setIsVerifyingOtp(true);
    const cleanPhone = phone.trim().replace(/\D/g, '');

    try {
      const res = await fetch(`${API_BASE}/api/admin/users/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: cleanPhone,
          otp: otpValue.trim(),
          role: 'Customer',
          name: name.trim() || undefined
        })
      });
      const data = await res.json();

      if (data.success) {
        setIsPhoneVerified(true);
        setOtpSent(false);
        if (data.token) {
          setUserToken(data.token);
          localStorage.setItem('zomo_token', data.token);
        }
        if (data.user) {
          localStorage.setItem('zomo_user', JSON.stringify(data.user));
          if (data.user.name && data.user.name !== 'Enter Full Name' && !name) {
            setName(data.user.name);
          }
        }

        Swal.fire({
          icon: 'success',
          title: 'Verified Successfully!',
          text: data.isNewUser ? 'New account created successfully.' : 'Logged in successfully.',
          timer: 1600,
          showConfirmButton: false
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Invalid OTP',
          text: data.message || 'Please enter the correct 6-digit OTP.',
          confirmButtonColor: '#0866ed'
        });
      }
    } catch (err: any) {
      Swal.fire({
        icon: 'error',
        title: 'Verification Failed',
        text: err.message || 'Unable to connect to server. Please try again.',
        confirmButtonColor: '#0866ed'
      });
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  // Party Date Management
  const addPartyDate = () => {
    if (!partyNewDateInput) {
      Swal.fire({ icon: 'warning', title: 'Select Date', text: 'Please select a date first.', confirmButtonColor: '#0866ed' });
      return;
    }
    if (partyDates.some(p => p.date === partyNewDateInput)) {
      Swal.fire({ icon: 'info', title: 'Already Added', text: 'This date is already selected.', confirmButtonColor: '#0866ed' });
      return;
    }
    setPartyDates(prev => [
      ...prev,
      {
        date: partyNewDateInput,
        eventType: 'Birthday Party',
        meals: [
          {
            name: 'Dinner',
            guests: 20,
            menuMode: null,
            menu: [],
            categories: { starter: 0, mainCourse: 0, breads: 0, rice: 0, drinks: 0, sides: 0 }
          }
        ]
      }
    ]);
    setPartyNewDateInput('');
  };

  const removePartyDate = (idx: number) => {
    setPartyDates(prev => prev.filter((_, i) => i !== idx));
  };

  const updatePartyEventType = (dateIdx: number, newType: string) => {
    setPartyDates(prev => prev.map((p, i) => i === dateIdx ? { ...p, eventType: newType } : p));
  };

  const addSpecificMeal = (dateIdx: number, mealName: string) => {
    setPartyDates(prev => prev.map((p, i) => {
      if (i !== dateIdx) return p;
      if (p.meals.some(m => m.name === mealName)) {
        Swal.fire({ icon: 'info', title: 'Meal Exists', text: `${mealName} is already added for this day.`, confirmButtonColor: '#0866ed' });
        return p;
      }
      return {
        ...p,
        meals: [
          ...p.meals,
          {
            name: mealName,
            guests: 20,
            menuMode: null,
            menu: [],
            categories: { starter: 0, mainCourse: 0, breads: 0, rice: 0, drinks: 0, sides: 0 }
          }
        ]
      };
    }));
  };

  const addNextAvailableMeal = (dateIdx: number) => {
    const existing = partyDates[dateIdx]?.meals.map(m => m.name) || [];
    const available = ['Breakfast', 'Lunch', 'Dinner'].filter(m => !existing.includes(m));
    if (available.length === 0) {
      Swal.fire({ icon: 'info', title: 'All Meals Added', text: 'All meals (Breakfast, Lunch, Dinner) are already selected for this date.', confirmButtonColor: '#0866ed' });
      return;
    }
    addSpecificMeal(dateIdx, available[0]);
  };

  const removePartyMeal = (dateIdx: number, mealIdx: number) => {
    setPartyDates(prev => prev.map((p, dI) => {
      if (dI !== dateIdx) return p;
      return { ...p, meals: p.meals.filter((_, mI) => mI !== mealIdx) };
    }));
  };

  const changePartyGuests = (dateIdx: number, mealIdx: number, delta: number) => {
    setPartyDates(prev => prev.map((p, dI) => {
      if (dI !== dateIdx) return p;
      return {
        ...p,
        meals: p.meals.map((m, mI) => {
          if (mI !== mealIdx) return m;
          const newGuests = Math.max(1, m.guests + delta);
          return { ...m, guests: newGuests };
        })
      };
    }));
  };

  // Menu Mode & Items Management
  const selectMenuMode = (dateIdx: number, mealIdx: number, mode: 'now' | 'later') => {
    setPartyDates(prev => prev.map((p, dI) => {
      if (dI !== dateIdx) return p;
      return {
        ...p,
        meals: p.meals.map((m, mI) => {
          if (mI !== mealIdx) return m;
          return { ...m, menuMode: mode };
        })
      };
    }));
  };

  const resetMenuMode = (dateIdx: number, mealIdx: number) => {
    setPartyDates(prev => prev.map((p, dI) => {
      if (dI !== dateIdx) return p;
      return {
        ...p,
        meals: p.meals.map((m, mI) => {
          if (mI !== mealIdx) return m;
          return { ...m, menuMode: null };
        })
      };
    }));
  };

  const changePartyCategoryCount = (dateIdx: number, mealIdx: number, catKey: keyof PartyMealCategoryCount, delta: number) => {
    setPartyDates(prev => prev.map((p, dI) => {
      if (dI !== dateIdx) return p;
      return {
        ...p,
        meals: p.meals.map((m, mI) => {
          if (mI !== mealIdx) return m;
          const current = m.categories[catKey] || 0;
          const nextVal = Math.max(0, current + delta);
          return {
            ...m,
            categories: {
              ...m.categories,
              [catKey]: nextVal
            }
          };
        })
      };
    }));
  };

  const openMenuModal = (dateIdx: number, mealIdx: number) => {
    setActiveDateIndex(dateIdx);
    setActiveMealIndex(mealIdx);
    const existing = partyDates[dateIdx]?.meals[mealIdx]?.menu || [];
    setTempSelectedMenu([...existing]);
    setMenuSearchQuery('');
    setIsMenuModalOpen(true);
  };

  const toggleMenuItemSelection = (itemName: string) => {
    setTempSelectedMenu(prev => 
      prev.includes(itemName) ? prev.filter(x => x !== itemName) : [...prev, itemName]
    );
  };

  const saveMenuModalItems = () => {
    if (activeDateIndex === null || activeMealIndex === null) return;
    setPartyDates(prev => prev.map((p, dI) => {
      if (dI !== activeDateIndex) return p;
      return {
        ...p,
        meals: p.meals.map((m, mI) => {
          if (mI !== activeMealIndex) return m;
          return { ...m, menu: [...tempSelectedMenu] };
        })
      };
    }));
    setIsMenuModalOpen(false);
  };

  const removeSingleMenuItem = (dateIdx: number, mealIdx: number, itemName: string) => {
    setPartyDates(prev => prev.map((p, dI) => {
      if (dI !== dateIdx) return p;
      return {
        ...p,
        meals: p.meals.map((m, mI) => {
          if (mI !== mealIdx) return m;
          return { ...m, menu: m.menu.filter(x => x !== itemName) };
        })
      };
    }));
  };

  // Party Calculation logic exactly matching reference
  const calculatePartyPricing = () => {
    let menuTotal = 0;
    let guestTotal = 0;

    partyDates.forEach(event => {
      event.meals.forEach(meal => {
        let mealMenuCharge = 0;
        if (meal.menuMode === 'now') {
          mealMenuCharge = meal.menu.length * CATEGORY_RATES.mainCourse;
        } else if (meal.menuMode === 'later') {
          const c = meal.categories;
          mealMenuCharge = (c.starter || 0) * CATEGORY_RATES.starter
            + (c.mainCourse || 0) * CATEGORY_RATES.mainCourse
            + (c.breads || 0) * CATEGORY_RATES.breads
            + (c.rice || 0) * CATEGORY_RATES.rice
            + (c.drinks || 0) * CATEGORY_RATES.drinks
            + (c.sides || 0) * CATEGORY_RATES.sides;
        }
        const mealGuestCharge = (meal.guests || 0) * GUEST_RATE;
        menuTotal += mealMenuCharge;
        guestTotal += mealGuestCharge;
      });
    });

    const subtotal = menuTotal + guestTotal;
    
    let discount = 0;
    if (appliedCoupon) {
      if (appliedCouponInfo && typeof appliedCouponInfo.discountAmount === 'number' && appliedCouponInfo.discountAmount > 0) {
        discount = Math.min(appliedCouponInfo.discountAmount, subtotal);
      } else if (appliedCouponInfo && appliedCouponInfo.offerType === 'PERCENTAGE' && appliedCouponInfo.discountValue) {
        discount = Math.round(subtotal * (appliedCouponInfo.discountValue / 100));
        if (appliedCouponInfo.maxDiscountValue && appliedCouponInfo.maxDiscountValue > 0) {
          discount = Math.min(discount, appliedCouponInfo.maxDiscountValue);
        }
      } else {
        const code = appliedCoupon.trim().toUpperCase();
        let discountPercent = 20;
        if (code === 'ZOMO40') discountPercent = 40;
        else if (code === 'NEW50') discountPercent = 50;
        else if (code === 'PARTY20' || code === 'ZOMO20') discountPercent = 20;
        discount = Math.round(subtotal * (discountPercent / 100));
      }
    }

    const discountedAmount = Math.max(0, subtotal - discount);
    const platformFee = Math.round(discountedAmount * (PLATFORM_FEE_PERCENT / 100));
    const taxable = discountedAmount + platformFee;
    const gst = Math.round(taxable * (GST_PERCENT / 100));
    const finalAmount = taxable + gst;
    const advanceAmount = finalAmount; // or 25% if configured, here final amount

    return {
      menuTotal,
      guestTotal,
      subtotal,
      discount,
      platformFee,
      gst,
      finalAmount,
      advanceAmount
    };
  };

  const partyPricing = calculatePartyPricing();

  // Step 1 Validation across tabs
  const handleProceedToStep2 = () => {
    if (!name.trim()) {
      Swal.fire({ icon: 'warning', title: 'Name Required', text: 'Please enter your full name.', confirmButtonColor: '#0866ed' });
      return;
    }
    if (!phone || phone.length < 10) {
      Swal.fire({ icon: 'warning', title: 'Phone Required', text: 'Please enter your 10-digit mobile number.', confirmButtonColor: '#0866ed' });
      return;
    }
    if (!isPhoneVerified) {
      Swal.fire({ icon: 'warning', title: 'Verification Required', text: 'Please verify your mobile number with OTP first.', confirmButtonColor: '#0866ed' });
      return;
    }

    if (activeTab === 'commercial') {
      if (!commercialBusinessName.trim()) {
        Swal.fire({ icon: 'warning', title: 'Business Name Required', text: 'Please enter your restaurant / hotel / business name.', confirmButtonColor: '#0866ed' });
        return;
      }
      if (!commercialAddress.trim()) {
        Swal.fire({ icon: 'warning', title: 'Business Address Required', text: 'Please enter complete business address.', confirmButtonColor: '#0866ed' });
        return;
      }
    } else if (activeTab === 'homecook') {
      if (!homeAddress.trim()) {
        Swal.fire({ icon: 'warning', title: 'Home Address Required', text: 'Please enter your residential address.', confirmButtonColor: '#0866ed' });
        return;
      }
    } else if (activeTab === 'daily') {
      if (dailyHiringPurpose === 'commercial' && !dailyOutletName.trim()) {
        Swal.fire({ icon: 'warning', title: 'Outlet / Event Name Required', text: 'Please enter your outlet or event name.', confirmButtonColor: '#0866ed' });
        return;
      }
      if (!dailyAddress.trim()) {
        Swal.fire({ icon: 'warning', title: 'Address Required', text: dailyHiringPurpose === 'commercial' ? 'Please enter outlet address.' : 'Please enter your home address.', confirmButtonColor: '#0866ed' });
        return;
      }
    } else if (activeTab === 'party') {
      if (!partyVenueAddress.trim()) {
        Swal.fire({ icon: 'warning', title: 'Address Required', text: 'Please enter party venue / complete address.', confirmButtonColor: '#0866ed' });
        return;
      }
    }

    setStep(2);
  };

  // Step 2 Validation
  const handleProceedToStep3 = () => {
    if (activeTab === 'commercial') {
      if (commercialStaffList.length === 0) {
        Swal.fire({ icon: 'warning', title: 'Staff Required', text: 'Please add at least 1 staff requirement.', confirmButtonColor: '#0866ed' });
        return;
      }
      if (!commercialAgreeTerms) {
        Swal.fire({ icon: 'warning', title: 'Agreement Required', text: 'Please agree to the salary and terms.', confirmButtonColor: '#0866ed' });
        return;
      }
    } else if (activeTab === 'homecook') {
      if (!homeAgreeTerms) {
        Swal.fire({ icon: 'warning', title: 'Agreement Required', text: 'Please agree to the terms & conditions.', confirmButtonColor: '#0866ed' });
        return;
      }
    } else if (activeTab === 'daily') {
      if (!dailyAgreeTerms) {
        Swal.fire({ icon: 'warning', title: 'Agreement Required', text: 'Please agree to the booking terms.', confirmButtonColor: '#0866ed' });
        return;
      }
    } else if (activeTab === 'party') {
      if (partyDates.length === 0) {
        Swal.fire({ icon: 'warning', title: 'Select Date', text: 'Please select at least one event date.', confirmButtonColor: '#0866ed' });
        return;
      }
      let valid = true;
      partyDates.forEach(event => {
        if (!event.date || event.meals.length === 0) {
          valid = false;
        }
        event.meals.forEach(meal => {
          if (!meal.guests || meal.guests < 1) valid = false;
        });
      });
      if (!valid) {
        Swal.fire({ icon: 'warning', title: 'Meal Required', text: 'Please select a meal and guest count for every date.', confirmButtonColor: '#0866ed' });
        return;
      }
    }

    setStep(3);
  };

  // Step 3 Validation for Party Chef
  const handleProceedToStep4 = () => {
    if (activeTab === 'party') {
      let valid = true;
      partyDates.forEach(event => {
        event.meals.forEach(meal => {
          if (!meal.menuMode) {
            valid = false;
          }
          if (meal.menuMode === 'now' && meal.menu.length === 0) {
            valid = false;
          }
          if (meal.menuMode === 'later') {
            const totalItems = Object.values(meal.categories).reduce((sum, val) => sum + val, 0);
            if (totalItems === 0) {
              valid = false;
            }
          }
        });
      });

      if (!valid) {
        Swal.fire({
          icon: 'warning',
          title: 'Menu Incomplete',
          text: 'Please select a menu option and configure dishes/quantities for every meal.',
          confirmButtonColor: '#0866ed'
        });
        return;
      }
    }
    setStep(4);
  };

  // Daily calculations
  const dailyStaffAmount = dailyStaffList.reduce((sum, item) => sum + ((item.ratePerDay || 999) * (item.count || 1) * (item.days || 1)), 0);
  const dailyGst = Math.round(dailyStaffAmount * 0.18);
  const dailyPlatformFee = Math.round(dailyStaffAmount * 0.10);
  const dailyTotalAmount = dailyStaffAmount + dailyGst + dailyPlatformFee;
  const dailyAdvanceAmount = Math.round(dailyTotalAmount * 0.25);

  // Trigger Live Backend Booking & Payment
  const handleFinalSubmitAndPay = async () => {
    if (activeTab === 'party' && !partyAgreeTerms) {
      Swal.fire({
        icon: 'warning',
        title: 'Agreement Required',
        text: 'Please accept the booking terms and cancellation policy.',
        confirmButtonColor: '#0866ed'
      });
      return;
    }

    setIsSubmitting(true);
    let amountToPay = 299;
    let sourceType = 'Chef for Party Booking';
    let summaryMessage = '';
    const payloadEndpoint = `${API_BASE}/api/jobs/web-commercial-booking`;
    let requestPayload: any = {};

    if (activeTab === 'commercial') {
      amountToPay = 299;
      sourceType = 'Commercial Staff Hiring (₹299 Processing Fee)';
      const firstStaff = commercialStaffList[0] || {};
      const formattedCommercialList = commercialStaffList.map(s => ({
        serviceCategory: s.category,
        staffCategory: s.role,
        role: s.role,
        category: s.category,
        noOfStaff: parseInt(String(s.vacancies), 10) || 1,
        count: parseInt(String(s.vacancies), 10) || 1,
        vacancies: parseInt(String(s.vacancies), 10) || 1,
        salaryRange: s.salaryCustom ? (s.salaryCustomVal || s.salary) : s.salary,
        salary: s.salaryCustom ? (s.salaryCustomVal || s.salary) : s.salary,
        experienceRange: s.expCustom ? (s.expCustomVal || s.experience) : s.experience,
        experience: s.expCustom ? (s.expCustomVal || s.experience) : s.experience,
        shiftType: s.shiftType === 'Custom' ? (s.shiftCustomVal || s.shiftType) : s.shiftType,
        jobType: s.shiftType === 'Custom' ? (s.shiftCustomVal || s.shiftType) : s.shiftType,
        allowedLeave: s.allowedLeave === 'Custom' ? (s.leaveCustomVal || s.allowedLeave) : s.allowedLeave,
        leavePerMonth: s.allowedLeave === 'Custom' ? (s.leaveCustomVal || s.allowedLeave) : s.allowedLeave,
        joiningType: s.joiningTimeline === 'Custom' ? (s.joiningCustomVal || s.joiningTimeline) : s.joiningTimeline,
        joiningTimeline: s.joiningTimeline === 'Custom' ? (s.joiningCustomVal || s.joiningTimeline) : s.joiningTimeline,
        facilities: s.facilities === 'Custom' ? (s.facilitiesCustomVal || s.facilities) : s.facilities,
        basicFacility: s.facilities === 'Custom' ? (s.facilitiesCustomVal || s.facilities) : s.facilities,
        otherPerks: s.otherPerks || '',
        otherFacilities: s.otherPerks || '',
        isUrgent: !!s.isUrgent
      }));

      const totalVacancies = formattedCommercialList.reduce((sum, s) => sum + s.noOfStaff, 0);

      summaryMessage = `Business: ${commercialBusinessName} (${commercialPropertyCategory}), State: ${state}, City: ${city}, Address: ${commercialAddress}, Staff: ${formattedCommercialList.map(s => `${s.staffCategory} (${s.noOfStaff} - ${s.salaryRange})`).join(', ')}`;
      requestPayload = {
        jobCategory: 'hotel',
        category: 'hotel',
        bookingType: 'regular',
        hiringPurpose: 'commercial',
        hiringType: 'Commercial Hiring',
        title: `${firstStaff.role || 'Hospitality Staff'} Required at ${commercialBusinessName.trim()}`,
        name: name.trim(),
        contactName: name.trim(),
        phone: phone.trim().replace(/\D/g, ''),
        contactPhone: phone.trim().replace(/\D/g, ''),
        email: email.trim(),
        contactEmail: email.trim(),
        state: state.trim(),
        city: city.trim(),
        address: commercialAddress.trim(),
        venueAddress: commercialAddress.trim(),
        location: `${commercialAddress.trim()}, ${city.trim()}, ${state.trim()}`,
        outletName: commercialBusinessName.trim(),
        propertyCategory: commercialPropertyCategory,
        businessType: commercialPropertyCategory,
        jobPosition: firstStaff.role || 'Head Chef/ Master Chef',
        vacancies: totalVacancies,
        packageOrGuestOrVacancy: `${totalVacancies} Staff`,
        salaryRange: firstStaff.salaryCustom ? (firstStaff.salaryCustomVal || firstStaff.salary) : firstStaff.salary,
        experience: firstStaff.expCustom ? (firstStaff.expCustomVal || firstStaff.experience) : firstStaff.experience,
        shiftType: firstStaff.shiftType === 'Custom' ? (firstStaff.shiftCustomVal || firstStaff.shiftType) : firstStaff.shiftType,
        allowedLeave: firstStaff.allowedLeave === 'Custom' ? (firstStaff.leaveCustomVal || firstStaff.allowedLeave) : firstStaff.allowedLeave,
        joiningType: firstStaff.joiningTimeline === 'Custom' ? (firstStaff.joiningCustomVal || firstStaff.joiningTimeline) : firstStaff.joiningTimeline,
        basicFacility: firstStaff.facilities === 'Custom' ? (firstStaff.facilitiesCustomVal || firstStaff.facilities) : firstStaff.facilities,
        otherFacilities: firstStaff.otherPerks || '',
        isUrgent: !!firstStaff.isUrgent,
        staffList: formattedCommercialList,
        commercialStaffList: formattedCommercialList,
        staffRequirements: formattedCommercialList.map(s => ({
          role: s.role,
          category: s.category,
          count: s.noOfStaff,
          salary: s.salary,
          experience: s.experience,
          shiftType: s.shiftType,
          allowedLeave: s.allowedLeave,
          joiningTimeline: s.joiningTimeline,
          facilities: s.facilities,
          otherPerks: s.otherPerks,
          isUrgent: s.isUrgent
        })),
        pricing: { processingFee: 299, advance: 299, total: 299 },
        source: 'web'
      };
    } else if (activeTab === 'homecook') {
      amountToPay = 299;
      sourceType = 'Domestic Home Cook Hiring (₹299 Processing Fee)';
      const finalSalary = homeSalaryCustom ? (homeSalaryCustomVal || homeSalary) : homeSalary;
      const finalExp = homeExp === 'Custom' ? (homeExpCustomVal || homeExp) : homeExp;
      const finalJoining = homeJoining === 'Custom' ? (homeJoiningCustomVal || homeJoining) : homeJoining;
      const finalFare = homeFare === 'Custom' ? (homeFareCustomVal || homeFare) : homeFare;

      summaryMessage = `Address: ${homeAddress}, City: ${city}, State: ${state}, Level: ${homeCookLevel}, Food: ${homeFoodPref}, Gender: ${homeGenderPref}, Duration: ${homeDuration}, Family: ${homeFamilyMembers}, Salary: ${finalSalary}, Exp: ${finalExp}, Joining: ${finalJoining}, Start: ${homeStartDate}`;
      requestPayload = {
        jobCategory: 'home',
        category: 'domestic',
        bookingType: 'regular',
        hiringPurpose: 'domestic',
        hiringType: 'Domestic Home Cook',
        title: `${dStaffCategory || 'Home Cook'} Required (${homeCookLevel})`,
        name: name.trim(),
        contactName: name.trim(),
        phone: phone.trim().replace(/\D/g, ''),
        contactPhone: phone.trim().replace(/\D/g, ''),
        email: email.trim(),
        contactEmail: email.trim(),
        state: state.trim(),
        city: city.trim(),
        address: homeAddress.trim(),
        venueAddress: homeAddress.trim(),
        location: `${homeAddress.trim()}, ${city.trim()}, ${state.trim()}`,
        outletName: 'Home / Residence',
        jobPosition: dStaffCategory || 'Home Cook',
        packageOrGuestOrVacancy: '1 Staff',
        homeCookLevel: homeCookLevel,
        foodPreference: homeFoodPref,
        genderPreference: homeGenderPref,
        serviceDuration: homeDuration,
        familyMembers: homeFamilyMembers,
        salaryRange: finalSalary,
        salary: finalSalary,
        experienceRange: finalExp,
        experience: finalExp,
        joiningType: finalJoining,
        allowedLeave: homeLeave,
        travelCharges: finalFare,
        startDate: homeStartDate,
        dateOfEvent: homeStartDate,
        staffRequirements: [{
          role: dStaffCategory || 'Home Cook',
          genderPref: homeGenderPref,
          count: 1,
          salary: finalSalary,
          experience: finalExp,
          startDate: homeStartDate,
          level: homeCookLevel,
          duration: homeDuration,
          foodPref: homeFoodPref
        }],
        pricing: { processingFee: 299, advance: 299, total: 299 },
        source: 'web'
      };
    } else if (activeTab === 'daily') {
      amountToPay = dailyAdvanceAmount;
      sourceType = `Daily Basis Staff Hiring (${dailyHiringPurpose === 'commercial' ? 'Commercial' : 'Domestic'})`;
      const staffSummaryStr = dailyStaffList.map(s => `${s.role} (${s.genderPref || 'Any Gender'}) x ${s.count} for ${s.days} day(s) from ${s.startDate || 'Today'} (${s.startTime || '10:00'} - ${s.endTime || '20:00'})`).join(', ');
      summaryMessage = `Hiring Purpose: ${dailyHiringPurpose === 'commercial' ? 'Commercial' : 'Domestic'}, ${dailyHiringPurpose === 'commercial' ? `Outlet: ${dailyOutletName}, Business Type: ${dailyBusinessType}, ` : ''}State: ${state}, City: ${city}, Address: ${dailyAddress}, Staff: ${staffSummaryStr}, Total: ₹${dailyTotalAmount}, Advance: ₹${dailyAdvanceAmount}`;
      
      const startDates = dailyStaffList.map(s => s.startDate).filter(Boolean).sort();
      const earliestStartDate = startDates.length > 0 ? startDates[0] : new Date().toISOString().split('T')[0];
      const endDates = dailyStaffList.map(s => s.endDate || s.startDate).filter(Boolean).sort();
      const latestEndDate = endDates.length > 0 ? endDates[endDates.length - 1] : earliestStartDate;
      const rolesSummary = dailyStaffList.map(s => `${s.role} × ${s.count}`).join(', ');

      requestPayload = {
        jobCategory: 'daily',
        category: 'daily',
        bookingType: 'daily',
        hiringType: 'Daily Basis Staff',
        title: `Daily Staff Requirement (${rolesSummary})`,
        hiringPurpose: dailyHiringPurpose === 'commercial' ? 'Commercial Outlet' : 'Domestic Home',
        dailyHiringPurpose: dailyHiringPurpose,
        outletName: dailyHiringPurpose === 'commercial' ? dailyOutletName.trim() : 'Domestic Use',
        businessType: dailyHiringPurpose === 'commercial' ? dailyBusinessType : 'Domestic',
        genderPreference: dailyGenderPref,
        name: name.trim(),
        contactName: name.trim(),
        phone: phone.trim().replace(/\D/g, ''),
        contactPhone: phone.trim().replace(/\D/g, ''),
        email: email.trim(),
        contactEmail: email.trim(),
        state: state.trim(),
        city: city.trim(),
        address: dailyAddress.trim(),
        venueAddress: dailyAddress.trim(),
        location: `${dailyAddress.trim()}, ${city.trim()}, ${state.trim()}`,
        dateOfEvent: earliestStartDate,
        startDate: earliestStartDate,
        endDate: latestEndDate,
        timing: dailyStaffList.length > 0 ? `${dailyStaffList[0].startTime || '10:00'} - ${dailyStaffList[0].endTime || '20:00'}` : '',
        jobPosition: dailyStaffList[0]?.role || 'Staff',
        packageOrGuestOrVacancy: `${dailyStaffList.reduce((acc, s) => acc + (parseInt(String(s.count), 10) || 1), 0)} Staff`,
        staffRequirements: dailyStaffList.map(s => ({
          role: s.role,
          genderPreference: s.genderPref || 'Any Gender',
          genderPref: s.genderPref || 'Any Gender',
          count: parseInt(String(s.count), 10) || 1,
          days: parseInt(String(s.days), 10) || 1,
          ratePerDay: Number(s.ratePerDay) || 999,
          startDate: s.startDate || earliestStartDate,
          endDate: s.endDate || s.startDate || earliestStartDate,
          startTime: s.startTime || '10:00',
          endTime: s.endTime || '20:00',
          timing: `${s.startTime || '10:00'} – ${s.endTime || '20:00'}`
        })),
        staffList: dailyStaffList.map(s => ({
          category: s.role,
          role: s.role,
          count: parseInt(String(s.count), 10) || 1,
          days: parseInt(String(s.days), 10) || 1,
          perDayRate: Number(s.ratePerDay) || 999,
          ratePerDay: Number(s.ratePerDay) || 999,
          genderPref: s.genderPref || 'Any Gender',
          startDate: s.startDate || earliestStartDate,
          endDate: s.endDate || s.startDate || earliestStartDate,
          startTime: s.startTime || '10:00',
          endTime: s.endTime || '20:00',
          timing: `${s.startTime || '10:00'} – ${s.endTime || '20:00'}`
        })),
        dailyRequirement: dailyStaffList[0],
        pricing: {
          staffCharges: dailyStaffAmount,
          gst: dailyGst,
          platformFee: dailyPlatformFee,
          totalAmount: dailyTotalAmount,
          total: dailyTotalAmount,
          advance: dailyAdvanceAmount,
          advancePayable: dailyAdvanceAmount,
          duePay: dailyTotalAmount - dailyAdvanceAmount
        },
        billingSummary: {
          staffChargesTotal: dailyStaffAmount,
          gst: dailyGst,
          platformFee: dailyPlatformFee,
          totalAmount: dailyTotalAmount,
          advancePayable: dailyAdvanceAmount,
          discount: 0
        },
        source: 'web'
      };
    } else if (activeTab === 'party') {
      amountToPay = partyPricing.finalAmount;
      sourceType = 'Chef for Party Booking (5-Step Master Flow)';
      summaryMessage = `State: ${state}, City: ${city}, Address: ${partyVenueAddress}, Dates: ${partyDates.map((d, i) => `Day ${i + 1} (${d.date} - ${d.eventType}): ${d.meals.map(m => `${m.name} [Guests: ${m.guests}, Mode: ${m.menuMode || 'none'}, Items: ${m.menuMode === 'now' ? m.menu.join(', ') : JSON.stringify(m.categories)}]`).join('; ')}`).join(' | ')}, Menu Charges: ₹${partyPricing.menuTotal}, Guests Charges: ₹${partyPricing.guestTotal}, Subtotal: ₹${partyPricing.subtotal}, Coupon: ${appliedCoupon || 'None'}, Discount: ₹${partyPricing.discount}, Total: ₹${partyPricing.finalAmount}, Payment Mode: ${paymentMethod}`;

      const totalPartyGuests = partyDates.reduce((acc, d) => acc + d.meals.reduce((mAcc, m) => mAcc + (Number(m.guests) || 0), 0), 0);
      const partyOccasion = partyDates[0]?.eventType || 'Birthday Party';
      const partyStartDate = partyDates[0]?.date || new Date().toISOString().split('T')[0];
      const partyEndDate = partyDates[partyDates.length - 1]?.date || partyStartDate;
      const partyFoodPref = (partyDates[0]?.meals[0] as any)?.foodPreference || 'Veg & Non-Veg';

      const allSelectedDishes: string[] = [];
      partyDates.forEach(d => {
        d.meals.forEach(m => {
          (m.menu || []).forEach(dish => {
            if (dish && !allSelectedDishes.includes(dish)) {
              allSelectedDishes.push(dish);
            }
          });
        });
      });
      const menuDetailsSummary = allSelectedDishes.join(', ');

      const formattedEventDates = partyDates.map(d => ({
        occasion: d.eventType,
        eventType: d.eventType,
        date: d.date,
        meals: d.meals.map(m => ({
          name: m.name,
          mealType: m.name,
          guests: m.guests,
          servingTime: (m as any).servingTime || '',
          foodPreference: (m as any).foodPreference || partyFoodPref,
          menuMode: m.menuMode,
          menuChoice: m.menuMode || 'now',
          selectedMenu: m.menu || [],
          dishes: m.menu || [],
          menu: m.menu || [],
          categoryDishCounts: m.categories,
          categories: m.categories,
          totalDishes: (m.menu || []).length
        }))
      }));

      requestPayload = {
        jobCategory: 'party',
        category: 'party',
        bookingType: 'party',
        hiringType: 'Chef for Party',
        title: `${partyOccasion} - Chef for Party`,
        occasion: partyOccasion,
        event: partyOccasion,
        name: name.trim(),
        contactName: name.trim(),
        phone: phone.trim().replace(/\D/g, ''),
        contactPhone: phone.trim().replace(/\D/g, ''),
        email: email.trim() || `${phone.replace(/\D/g, '')}@zomocook.in`,
        contactEmail: email.trim() || `${phone.replace(/\D/g, '')}@zomocook.in`,
        state: state.trim(),
        city: city.trim(),
        address: partyVenueAddress.trim(),
        venueAddress: partyVenueAddress.trim(),
        location: `${partyVenueAddress.trim()}, ${city.trim()}, ${state.trim()}`,
        appliedCoupon: appliedCoupon,
        jobPosition: 'Chef for Party',
        noOfGuests: String(totalPartyGuests || 20),
        guestCount: totalPartyGuests || 20,
        packageOrGuestOrVacancy: `${totalPartyGuests || 20} Guests`,
        dateOfEvent: partyStartDate,
        startDate: partyStartDate,
        endDate: partyEndDate,
        foodPreference: partyFoodPref,
        menuDetails: menuDetailsSummary,
        eventDates: formattedEventDates,
        partyRequirement: {
          eventType: partyOccasion,
          state: state.trim(),
          city: city.trim(),
          address: partyVenueAddress.trim(),
          venueAddress: partyVenueAddress.trim(),
          guestCount: totalPartyGuests || 20,
          datesCount: partyDates.length,
          paymentMethod: paymentMethod,
          appliedCoupon: appliedCoupon,
          dates: formattedEventDates,
          pricingBreakdown: partyPricing,
          menuDetails: menuDetailsSummary
        },
        staffRequirements: [
          {
            role: 'Chef for Party',
            genderPref: 'Any Gender',
            count: 1,
            ratePerDay: Math.max(1500, Math.round((partyPricing.finalAmount - partyPricing.advanceAmount) / (partyDates.length || 1))),
            days: partyDates.length || 1,
            startDate: partyStartDate,
            endDate: partyEndDate,
            startTime: 'Event Time',
            endTime: 'Completion'
          }
        ],
        pricing: {
          menuCharges: partyPricing.menuTotal,
          guestCharges: partyPricing.guestTotal,
          subtotal: partyPricing.subtotal,
          discount: partyPricing.discount,
          platformFee: partyPricing.platformFee,
          gst: partyPricing.gst,
          total: partyPricing.finalAmount,
          totalAmount: partyPricing.finalAmount,
          advance: partyPricing.advanceAmount,
          advancePayable: partyPricing.advanceAmount,
          duePay: partyPricing.finalAmount - partyPricing.advanceAmount,
          numberOfDays: partyDates.length
        },
        billingSummary: {
          menuCharges: partyPricing.menuTotal,
          guestCharges: partyPricing.guestTotal,
          subtotal: partyPricing.subtotal,
          discount: partyPricing.discount,
          gst: partyPricing.gst,
          totalAmount: partyPricing.finalAmount,
          advancePayable: partyPricing.advanceAmount
        },
        source: 'web'
      };
    }

    try {
      let generatedRef = `ZOMO-${Math.floor(100000 + Math.random() * 900000)}`;

      // 1. Send to Backend Lead / Job API
      try {
        const res = await fetch(payloadEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(userToken && { 'Authorization': `Bearer ${userToken}` })
          },
          body: JSON.stringify(requestPayload)
        });
        const data = await res.json();
        if (data.jobs && data.jobs[0]?.jobCode) {
          generatedRef = data.jobs[0].jobCode;
        }

        // 2. Open Live Cashfree Checkout if paymentSessionId returned
        if (data.paymentSessionId && typeof (window as any).Cashfree !== 'undefined') {
          const cfEnv = (data.environment === 'SANDBOX' || data.environment === 'TEST') ? 'sandbox' : 'production';
          const cashfree = (window as any).Cashfree({ mode: cfEnv });

          cashfree.checkout({
            paymentSessionId: data.paymentSessionId,
            redirectTarget: '_modal'
          }).then((result: any) => {
            if (result.error) {
              Swal.fire({
                icon: 'error',
                title: 'Payment Incomplete',
                text: `Payment was not completed. Please complete payment to confirm your booking.`,
                confirmButtonColor: '#0866ed'
              });
            } else {
              setBookingRef(generatedRef);
              setBookingSuccess(true);
              Swal.fire({
                icon: 'success',
                title: 'Booking Confirmed!',
                text: `Your chef booking request #${generatedRef} has been confirmed.`,
                confirmButtonColor: '#0866ed'
              });
            }
          });
          return;
        }
      } catch (e) {
        console.error('Job API error:', e);
      }

      // Also record in Next.js MongoDB Leads
      try {
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            phone,
            email: email.trim() || `${phone.replace(/\D/g, '')}@zomocook.in`,
            city,
            address: activeTab === 'party' ? partyVenueAddress : commercialAddress || homeAddress || dailyAddress,
            sourceType,
            message: summaryMessage,
            details: requestPayload
          })
        });
      } catch (err) {}

      // Fallback confirmation
      setBookingRef(generatedRef);
      setBookingSuccess(true);
      Swal.fire({
        icon: 'success',
        title: 'Booking Confirmed!',
        text: `Your Chef booking #${generatedRef} has been received successfully. Our team will connect with you immediately.`,
        confirmButtonColor: '#0866ed'
      });
    } catch (err: any) {
      Swal.fire({
        icon: 'error',
        title: 'Booking Notice',
        text: err.message || 'Booking details recorded. Our team will contact you shortly.',
        confirmButtonColor: '#0866ed'
      });
      setBookingSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isPartyTab = activeTab === 'party';

  return (
    <>
      <div 
        className="fixed inset-0 z-[9999] flex items-center justify-center p-3.5 sm:p-5 md:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
        onClick={(e) => {
          if (e.target === e.currentTarget && !isSubmitting) setShowExitConfirm(true);
        }}
      >
        <div 
          className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh] border border-slate-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-5 sm:px-7 py-3.5 sm:py-4 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-20">
            <div>
              <div className="text-[22px] font-extrabold text-[#073b8f] tracking-tight">
                Zomo<span className="text-[#ed1c24]">Cook</span>
              </div>
              <p className="text-[11.5px] sm:text-[12.5px] text-slate-500 mt-0.5 font-medium leading-tight">
                Book a professional chef &amp; Staff for your Commercial, Domestic &amp; for special occasion
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowExitConfirm(true)}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 4 Service Tabs */}
          <div className="px-4 sm:px-6 py-2.5 sm:py-3 bg-slate-50/80 border-b border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
            {[
              { id: 'commercial' as ServiceTabType, shortLabel: '🏨 Hotel Staff', label: '🏨 Commercial Hiring' },
              { id: 'homecook' as ServiceTabType, shortLabel: '🏠 Home Cook', label: '🏠 Domestic Home Cook' },
              { id: 'daily' as ServiceTabType, shortLabel: '📅 Daily Staff', label: '📅 Daily Basis Staff' },
              { id: 'party' as ServiceTabType, shortLabel: '👨‍🍳 Party Chef', label: '👨‍🍳 Chef for Party' }
            ].map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setStep(1);
                    setBookingSuccess(false);
                  }}
                  className={`py-2 px-2 rounded-xl font-extrabold text-[12px] sm:text-[13px] transition-all text-center flex items-center justify-center cursor-pointer active:scale-[0.98] ${
                    isActive
                      ? 'bg-[#0866ed] text-white shadow-xs'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Stepper Progress Bar */}
          {!bookingSuccess && (
            <div className="px-4 sm:px-8 py-3.5 sm:py-4.5 bg-white border-b border-slate-100 select-none">
              {isPartyTab ? (
                /* 5 Steps for Party */
                <div className="flex items-center justify-between w-full max-w-2xl mx-auto relative px-1 sm:px-2">
                  {[
                    { num: 1, label: 'Basic Details' },
                    { num: 2, label: 'Event Details' },
                    { num: 3, label: 'Menu Details' },
                    { num: 4, label: 'Booking Summary' },
                    { num: 5, label: 'Payment' }
                  ].map((s, idx, arr) => (
                    <React.Fragment key={s.num}>
                      <div className="flex items-center gap-1.5 sm:gap-2 relative z-10 shrink-0">
                        <div className={`w-7 h-7 sm:w-8 sm:h-8 min-w-[28px] min-h-[28px] sm:min-w-[32px] sm:min-h-[32px] aspect-square rounded-full shrink-0 flex items-center justify-center transition-all ${
                          step > s.num 
                            ? 'bg-green-600 text-white shadow-xs' 
                            : step === s.num 
                            ? 'bg-[#0866ed] text-white shadow-sm ring-3 ring-blue-100' 
                            : 'bg-slate-100 text-slate-400'
                        }`}>
                          {step > s.num ? (
                            <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
                          ) : (
                            <span className="leading-none text-[12px] sm:text-[13px] font-black">{s.num}</span>
                          )}
                        </div>
                        <span className={`text-[11.5px] sm:text-[12.5px] font-bold hidden md:inline whitespace-nowrap ${
                          step === s.num ? 'text-[#0866ed]' : step > s.num ? 'text-green-600' : 'text-slate-400'
                        }`}>
                          {s.label}
                        </span>
                      </div>
                      {idx < arr.length - 1 && (
                        <div className={`flex-1 h-[2px] mx-1.5 sm:mx-3 min-w-[8px] sm:min-w-[12px] transition-colors rounded-full ${
                          step > s.num ? 'bg-green-500' : 'bg-slate-200'
                        }`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                /* 4 Steps for Commercial / Home / Daily */
                <div className="flex items-center justify-between w-full max-w-xl mx-auto relative px-1 sm:px-2">
                  {[
                    { num: 1, label: 'Basic Details' },
                    { num: 2, label: activeTab === 'commercial' ? 'Staff Requirement' : activeTab === 'homecook' ? 'Cook Details' : 'Staff Requirement' },
                    { num: 3, label: 'Booking Summary' },
                    { num: 4, label: activeTab === 'daily' ? 'Advance Payment' : 'Processing Fee' }
                  ].map((s, idx, arr) => (
                    <React.Fragment key={s.num}>
                      <div className="flex items-center gap-1.5 sm:gap-2 relative z-10 shrink-0">
                        <div className={`w-7 h-7 sm:w-8 sm:h-8 min-w-[28px] min-h-[28px] sm:min-w-[32px] sm:min-h-[32px] aspect-square rounded-full shrink-0 flex items-center justify-center transition-all ${
                          step > s.num 
                            ? 'bg-green-500 text-white shadow-xs' 
                            : step === s.num 
                            ? 'bg-[#0866ed] text-white shadow-sm ring-3 ring-blue-100' 
                            : 'bg-slate-200 text-slate-500'
                        }`}>
                          {step > s.num ? (
                            <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
                          ) : (
                            <span className="leading-none text-[12px] sm:text-[13px] font-black">{s.num}</span>
                          )}
                        </div>
                        <span className={`text-[12px] font-bold hidden sm:inline whitespace-nowrap ${
                          step === s.num ? 'text-[#0866ed]' : 'text-slate-500'
                        }`}>
                          {s.label}
                        </span>
                      </div>
                      {idx < arr.length - 1 && (
                        <div className={`flex-1 h-[2px] mx-2 sm:mx-3 min-w-[8px] sm:min-w-[12px] transition-colors rounded-full ${
                          step > s.num ? 'bg-green-500' : 'bg-slate-200'
                        }`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Modal Scrollable Body */}
          <div className="p-5 sm:p-7 md:p-8 overflow-y-auto flex-1 text-slate-800">

            {/* ================= STEP 1: Basic Details ================= */}
            {step === 1 && !bookingSuccess && (
              <div className="space-y-4 animate-in fade-in">
                <div>
                  <h2 className="text-[20px] font-extrabold text-[#132b5c] tracking-tight">
                    Basic Details
                  </h2>
                  <p className="text-[13px] text-slate-500 mt-0.5">
                    {isPartyTab ? 'Tell us about yourself and your event location.' : 'Please enter your contact details to get started.'}
                  </p>
                </div>

                {activeTab === 'daily' && (
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/80 space-y-2.5">
                    <label className="block text-[13px] font-extrabold text-[#132b5c]">
                      Hiring Purpose <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Commercial Card */}
                      <div 
                        onClick={() => setDailyHiringPurpose('commercial')}
                        className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3.5 ${
                          dailyHiringPurpose === 'commercial'
                            ? 'border-[#0866ed] bg-blue-50/60 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          dailyHiringPurpose === 'commercial' ? 'bg-[#0866ed] text-white' : 'bg-slate-100 text-slate-500'
                        }`}>
                          <Building2 className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-extrabold text-[14px] text-slate-900">Commercial</div>
                          <div className="text-[11.5px] text-slate-500 font-medium">Hotel / Restaurant / Cafe / Outlet</div>
                        </div>
                      </div>

                      {/* Domestic Card */}
                      <div 
                        onClick={() => setDailyHiringPurpose('domestic')}
                        className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-3.5 ${
                          dailyHiringPurpose === 'domestic'
                            ? 'border-[#0866ed] bg-blue-50/60 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          dailyHiringPurpose === 'domestic' ? 'bg-[#0866ed] text-white' : 'bg-slate-100 text-slate-500'
                        }`}>
                          <HomeIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-extrabold text-[14px] text-slate-900">Domestic</div>
                          <div className="text-[11.5px] text-slate-500 font-medium">Home Cook / Personal Use</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all bg-white"
                    />
                  </div>

                  {/* Mobile Number with OTP */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-[13px] font-bold text-slate-700">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      {isPhoneVerified && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-md border border-green-200">
                          <CheckCircle2 className="w-3 h-3" /> Verified
                        </span>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <input 
                        type="tel"
                        maxLength={10}
                        disabled={isPhoneVerified}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value.replace(/\D/g, ''));
                          if (isPhoneVerified) setIsPhoneVerified(false);
                        }}
                        placeholder="Enter 10 digit mobile number"
                        className={`flex-1 px-3.5 py-2.5 rounded-xl border ${
                          isPhoneVerified ? 'bg-slate-50 text-slate-600 border-green-300' : 'border-slate-200 bg-white'
                        } focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all`}
                      />
                      {!isPhoneVerified && (
                        <button
                          type="button"
                          onClick={handleSendOtp}
                          disabled={isSendingOtp || phone.length < 10 || timer > 0}
                          className="px-4 py-2.5 bg-[#0866ed] hover:bg-[#0652ba] disabled:bg-slate-300 text-white font-bold text-[12.5px] rounded-xl whitespace-nowrap transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
                        >
                          {isSendingOtp ? <Loader2 className="w-4 h-4 animate-spin" /> : timer > 0 ? `${timer}s` : 'Send OTP'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Inline OTP Box */}
                  {otpSent && !isPhoneVerified && (
                    <div className="sm:col-span-2 p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 animate-in fade-in duration-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[12px] font-bold text-[#0866ed]">Enter 6-Digit Verification Code:</span>
                        {timer > 0 ? (
                          <span className="text-[11px] text-slate-500 font-medium">Resend in {timer}s</span>
                        ) : (
                          <button type="button" onClick={handleSendOtp} className="text-[11px] font-bold text-[#d62423] hover:underline cursor-pointer">
                            Resend OTP
                          </button>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <input 
                          type="text"
                          maxLength={6}
                          value={otpValue}
                          onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
                          placeholder="Enter OTP"
                          className="flex-1 px-3 py-2 rounded-lg bg-white border border-blue-200 focus:border-[#0866ed] outline-none text-center font-bold tracking-widest text-[15px]"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          disabled={isVerifyingOtp || otpValue.length < 4}
                          className="px-5 py-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-300 text-white font-bold text-[12.5px] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          {isVerifyingOtp ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Verify'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Email */}
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email address"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all bg-white"
                    />
                  </div>

                  {/* State Picker */}
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-1">
                      State <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={state}
                      onChange={(e) => {
                        const newState = e.target.value;
                        setState(newState);
                        const districts = INDIA_STATES_AND_DISTRICTS[newState] || [];
                        if (districts.length > 0) {
                          setCity(districts[0]);
                        }
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all bg-white"
                    >
                      {ALL_INDIAN_STATES.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* City Picker */}
                  <div>
                    <label className="block text-[13px] font-bold text-slate-700 mb-1">
                      City / District <span className="text-red-500">*</span>
                    </label>
                    {INDIA_STATES_AND_DISTRICTS[state] && INDIA_STATES_AND_DISTRICTS[state].length > 0 ? (
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all bg-white"
                      >
                        {(INDIA_STATES_AND_DISTRICTS[state] || []).map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    ) : (
                      <input 
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Enter city"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all bg-white"
                      />
                    )}
                  </div>

                  {/* Commercial Property Category & Business Name */}
                  {activeTab === 'commercial' && (
                    <>
                      <div>
                        <label className="block text-[13px] font-bold text-slate-700 mb-1">
                          Property Category <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={commercialPropertyCategory}
                          onChange={(e) => setCommercialPropertyCategory(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all bg-white"
                        >
                          {(masterStates.propertyCategories && masterStates.propertyCategories.length > 0 ? masterStates.propertyCategories : commercialPropertyCategories).map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[13px] font-bold text-slate-700 mb-1">
                          Business / Outlet Name <span className="text-red-500">*</span>
                        </label>
                        <input 
                          type="text"
                          value={commercialBusinessName}
                          onChange={(e) => setCommercialBusinessName(e.target.value)}
                          placeholder="e.g. The Royal Grand Restaurant / Cafe"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all bg-white"
                        />
                      </div>
                    </>
                  )}

                  {/* Daily Outlet Name / Business Type */}
                  {activeTab === 'daily' && dailyHiringPurpose === 'commercial' && (
                    <>
                      <div className="sm:col-span-2">
                        <label className="block text-[13px] font-bold text-slate-700 mb-1">
                          Hotel / Restaurant / Cafe / Outlet Name <span className="text-red-500">*</span>
                        </label>
                        <input 
                          type="text"
                          value={dailyOutletName}
                          onChange={(e) => setDailyOutletName(e.target.value)}
                          placeholder="e.g. The Royal Dine"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all bg-white"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[13px] font-bold text-slate-700 mb-1">
                          Business Type <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={dailyBusinessType}
                          onChange={(e) => setDailyBusinessType(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all bg-white"
                        >
                          <option value="Restaurant">Restaurant</option>
                          <option value="Cafe">Cafe</option>
                          <option value="Hotel">Hotel</option>
                          <option value="Bar / Lounge">Bar / Lounge</option>
                          <option value="Bakery">Bakery</option>
                          <option value="Cloud Kitchen">Cloud Kitchen</option>
                          <option value="Catering">Catering</option>
                          <option value="Food Truck">Food Truck</option>
                          <option value="Office Canteen">Office Canteen</option>
                          <option value="Mess / Hostel">Mess / Hostel</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </>
                  )}

                  {/* Address Field */}
                  <div className="sm:col-span-2">
                    <label className="block text-[13px] font-bold text-slate-700 mb-1">
                      {activeTab === 'commercial' 
                        ? 'Outlet / Business Complete Address' 
                        : activeTab === 'homecook' 
                        ? 'Home Complete Address' 
                        : activeTab === 'daily' 
                        ? (dailyHiringPurpose === 'commercial' ? 'Outlet / Business Complete Address' : 'Home Complete Address') 
                        : 'Party / Event Venue Complete Address'} <span className="text-red-500">*</span>
                    </label>
                    <textarea 
                      rows={2}
                      value={activeTab === 'commercial' ? commercialAddress : activeTab === 'homecook' ? homeAddress : activeTab === 'daily' ? dailyAddress : partyVenueAddress}
                      onChange={(e) => {
                        if (activeTab === 'commercial') setCommercialAddress(e.target.value);
                        else if (activeTab === 'homecook') setHomeAddress(e.target.value);
                        else if (activeTab === 'daily') setDailyAddress(e.target.value);
                        else setPartyVenueAddress(e.target.value);
                      }}
                      placeholder={
                        activeTab === 'commercial'
                          ? "Enter complete outlet / business address with landmark & pincode"
                          : activeTab === 'homecook'
                          ? "Enter complete home address with house/flat no., landmark & pincode"
                          : activeTab === 'daily'
                          ? (dailyHiringPurpose === 'commercial' ? "Enter complete outlet / business address with landmark & pincode" : "Enter complete home address with house/flat no., landmark & pincode")
                          : "Enter complete party / event venue address with landmark"
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#0866ed] focus:ring-2 focus:ring-blue-100 outline-none text-[13.5px] font-medium transition-all resize-none"
                    />
                  </div>

                  {/* Daily Info Callouts */}
                  {activeTab === 'daily' && dailyHiringPurpose === 'commercial' && (
                    <div className="sm:col-span-2 p-3.5 rounded-2xl bg-[#eff6ff] border border-[#bfdbfe] flex items-center gap-3 text-[12.5px] text-[#1e40af]">
                      <div className="w-8 h-8 rounded-xl bg-[#dbeafe] text-[#1d4ed8] flex items-center justify-center shrink-0 text-[14px]">ℹ️</div>
                      <div>
                        <div className="font-extrabold text-[13px]">You have selected Commercial Purpose</div>
                        <div className="text-slate-600 font-medium">Please provide your business details so we can suggest the best staff for your outlet.</div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'daily' && dailyHiringPurpose === 'domestic' && (
                    <div className="sm:col-span-2 p-3.5 rounded-2xl bg-[#ecfdf5] border border-[#a7f3d0] flex items-center gap-3 text-[12.5px] text-[#065f46]">
                      <div className="w-8 h-8 rounded-xl bg-[#d1fae5] text-[#059669] flex items-center justify-center shrink-0 text-[14px]">🏡</div>
                      <div>
                        <div className="font-extrabold text-[13px]">You have selected Domestic Purpose</div>
                        <div className="text-slate-600 font-medium">Please provide your home address so we can suggest the best cook for your home.</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Next Button */}
                <div className="pt-3 flex justify-end border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleProceedToStep2}
                    className="inline-flex items-center gap-2 bg-[#0866ed] hover:bg-[#0652ba] text-white px-8 py-2.5 rounded-xl font-bold text-[14px] shadow-[0_4px_12px_rgba(8,102,232,0.3)] transition-all"
                  >
                    <span>Continue →</span>
                  </button>
                </div>
              </div>
            )}

            {/* ================= STEP 2: Event Details ================= */}
            {step === 2 && !bookingSuccess && (
              <div className="space-y-4 animate-in fade-in">
                {isPartyTab ? (
                  /* TAB 4: Chef for Party -> Step 2: Event Details */
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-[20px] font-extrabold text-[#132b5c] tracking-tight">Event Details</h2>
                      <p className="text-[13px] text-slate-500">
                        First select all event dates. Then choose meals and guest count separately for every date.
                      </p>
                    </div>

                    {/* Date Selector Box */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-[#f8fbff] border border-[#dbe7f8] space-y-3">
                      <div>
                        <div className="font-extrabold text-[16px] text-slate-900">Select Event Dates</div>
                        <div className="text-[12.5px] text-slate-500">
                          Select one or multiple dates. You can add another date later as well.
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2.5">
                        <input 
                          type="date"
                          value={partyNewDateInput}
                          onChange={(e) => setPartyNewDateInput(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#dce3ed] bg-white text-[13.5px] font-medium outline-none focus:border-[#0866ed]"
                        />
                        <button
                          type="button"
                          onClick={addPartyDate}
                          className="px-6 py-2.5 bg-[#0866ed] hover:bg-[#0652ba] text-white font-bold text-[13.5px] rounded-xl shadow-sm transition-colors whitespace-nowrap"
                        >
                          + Add Date
                        </button>
                      </div>

                      {/* Selected Date Chips */}
                      {partyDates.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {partyDates.map((event, idx) => (
                            <div 
                              key={idx}
                              className="inline-flex items-center gap-2 bg-white border border-[#cfe0fb] text-[#17468e] px-3 py-1.5 rounded-full text-[12.5px] font-bold shadow-xs"
                            >
                              <span>📅 {formatDate(event.date)}</span>
                              <button
                                type="button"
                                onClick={() => removePartyDate(idx)}
                                className="w-5 h-5 rounded-full bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center text-xs font-bold transition-colors"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Event Cards List */}
                    {partyDates.length === 0 ? (
                      <div className="text-center p-8 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 space-y-2">
                        <div className="text-[36px]">📅</div>
                        <h3 className="font-bold text-slate-700 text-[15px]">Select an event date above</h3>
                        <p className="text-[12.5px] text-slate-500">Your date-wise meal options will appear here.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {partyDates.map((event, dateIdx) => (
                          <div key={dateIdx} className="p-4 sm:p-5 rounded-2xl border border-[#dce4ef] bg-white shadow-xs space-y-4">
                            {/* Card Header */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-[#eaf2ff] text-[#0866ed] flex items-center justify-center font-extrabold text-[15px]">
                                  {dateIdx + 1}
                                </div>
                                <div>
                                  <span className="font-extrabold text-[16px] text-slate-900 block">Day {dateIdx + 1}</span>
                                  <span className="text-[12px] font-medium text-slate-500">{formatDate(event.date)}</span>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => removePartyDate(dateIdx)}
                                className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[12px] transition-colors"
                              >
                                Remove Date
                              </button>
                            </div>

                            {/* Event Type Select */}
                            <div>
                              <label className="block text-[12.5px] font-bold text-slate-700 mb-1">
                                Type of Event <span className="text-red-500">*</span>
                              </label>
                              <select 
                                value={event.eventType}
                                onChange={(e) => updatePartyEventType(dateIdx, e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-[13.5px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                {occasionTypes.map(opt => (
                                  <option key={opt} value={opt}>{opt}</option>
                                ))}
                              </select>
                            </div>

                            {/* Meals List */}
                            <div className="space-y-3">
                              {event.meals.length === 0 ? (
                                <div className="p-4 bg-slate-50 rounded-xl space-y-2 text-center">
                                  <span className="font-bold text-[13px] text-slate-700 block">Select Meal</span>
                                  <div className="flex flex-wrap justify-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => addSpecificMeal(dateIdx, 'Breakfast')}
                                      className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl font-bold text-[12.5px]"
                                    >
                                      ☀️ Breakfast
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => addSpecificMeal(dateIdx, 'Lunch')}
                                      className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-xl font-bold text-[12.5px]"
                                    >
                                      🍱 Lunch
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => addSpecificMeal(dateIdx, 'Dinner')}
                                      className="px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 rounded-xl font-bold text-[12.5px]"
                                    >
                                      🌙 Dinner
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                event.meals.map((meal, mealIdx) => {
                                  let icon = '☀️';
                                  let iconBg = 'bg-[#fff4d6] text-amber-800';
                                  if (meal.name === 'Lunch') {
                                    icon = '🍱';
                                    iconBg = 'bg-[#e7f8ed] text-emerald-800';
                                  } else if (meal.name === 'Dinner') {
                                    icon = '🌙';
                                    iconBg = 'bg-[#eee9ff] text-purple-800';
                                  }

                                  return (
                                    <div key={mealIdx} className="p-3.5 rounded-xl border border-slate-200 bg-[#fbfdff] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                                      <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-[19px] ${iconBg}`}>
                                          {icon}
                                        </div>
                                        <div>
                                          <div className="font-extrabold text-[14.5px] text-slate-900">{meal.name}</div>
                                          <div className="text-[11.5px] text-slate-500">Configure guest count</div>
                                        </div>
                                      </div>

                                      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                                        <div className="flex items-center gap-2">
                                          <span className="text-[12.5px] font-semibold text-slate-500">Guests</span>
                                          <button
                                            type="button"
                                            onClick={() => changePartyGuests(dateIdx, mealIdx, -1)}
                                            className="w-8 h-8 rounded-lg bg-[#e8f0ff] hover:bg-blue-100 text-[#0866ed] font-bold text-[16px] flex items-center justify-center transition-colors"
                                          >
                                            −
                                          </button>
                                          <span className="min-w-[32px] text-center font-extrabold text-[14px]">
                                            {meal.guests}
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => changePartyGuests(dateIdx, mealIdx, 1)}
                                            className="w-8 h-8 rounded-lg bg-[#e8f0ff] hover:bg-blue-100 text-[#0866ed] font-bold text-[16px] flex items-center justify-center transition-colors"
                                          >
                                            +
                                          </button>
                                        </div>

                                        <button
                                          type="button"
                                          onClick={() => removePartyMeal(dateIdx, mealIdx)}
                                          className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 hover:text-red-700 flex items-center justify-center transition-colors border border-red-100 cursor-pointer"
                                          title="Cancel / Delete Meal"
                                        >
                                          <Trash2 className="w-4 h-4" />
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })
                              )}
                            </div>

                            {/* Add Another Meal Button */}
                            <button
                              type="button"
                              onClick={() => addNextAvailableMeal(dateIdx)}
                              className="w-full py-2.5 rounded-xl border border-dashed border-[#72a8ff] bg-[#f7fbff] hover:bg-blue-50 text-[#0866ed] font-bold text-[13px] transition-colors"
                            >
                              ＋ Add Another Meal
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add More Date Button */}
                    <button
                      type="button"
                      onClick={() => {
                        const input = document.querySelector('input[type="date"]') as HTMLInputElement;
                        if (input) input.focus();
                      }}
                      className="w-full py-3 rounded-xl border-2 border-dashed border-[#72a8ff] bg-[#f9fcff] hover:bg-blue-50 text-[#0866ed] font-extrabold text-[14px] transition-colors"
                    >
                      ＋ Add More Date
                    </button>

                    {/* Back & Next Navigation */}
                    <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-[13px]"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={handleProceedToStep3}
                        className="inline-flex items-center gap-1.5 bg-[#0866ed] hover:bg-[#0652ba] text-white px-7 py-2.5 rounded-xl font-bold text-[13.5px] shadow-[0_4px_12px_rgba(8,102,232,0.3)] transition-all"
                      >
                        <span>Continue →</span>
                      </button>
                    </div>
                  </div>
                ) : activeTab === 'commercial' ? (
                  /* TAB 1: Commercial Requirement */
                  <div className="space-y-4">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        <h2 className="text-[19px] font-extrabold text-[#0f2441] tracking-tight">Staff Requirement</h2>
                        <p className="text-[12.5px] text-slate-500">Configure roles, salaries, experience, shifts and perks for your outlet.</p>
                      </div>
                      <button
                        type="button"
                        onClick={handleAddCommercialStaff}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-50 text-[#0866e8] hover:bg-blue-100 font-bold text-[12.5px] rounded-xl border border-blue-200 transition-colors shadow-2xs cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> Add Another Position
                      </button>
                    </div>

                    <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                      {commercialStaffList.map((item, idx) => (
                        <div key={item.id} className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-white space-y-4 shadow-2xs">
                          {/* Card Header */}
                          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                            <div className="flex items-center gap-2">
                              <span className="w-6 h-6 rounded-full bg-blue-50 text-[#0866ed] text-[12px] font-black flex items-center justify-center border border-blue-100">
                                {idx + 1}
                              </span>
                              <span className="font-extrabold text-[14px] text-slate-900">
                                Position #{idx + 1}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              {/* Urgent Badge Toggle */}
                              <button
                                type="button"
                                onClick={() => handleUpdateCommercialStaff(item.id, 'isUrgent', !item.isUrgent)}
                                className={`px-2.5 py-1 rounded-lg text-[11.5px] font-bold flex items-center gap-1 transition-colors cursor-pointer border ${
                                  item.isUrgent 
                                    ? 'bg-red-50 text-red-600 border-red-200' 
                                    : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                                }`}
                              >
                                <Flame className={`w-3.5 h-3.5 ${item.isUrgent ? 'text-red-600 fill-red-600' : 'text-slate-400'}`} />
                                {item.isUrgent ? 'Urgent Requirement' : 'Mark Urgent'}
                              </button>

                              {commercialStaffList.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveCommercialStaff(item.id)}
                                  className="text-red-500 hover:text-red-700 text-[12px] font-bold inline-flex items-center gap-1 px-2 py-1 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" /> Remove
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Row 1: Category, Role, Vacancies */}
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div className="sm:col-span-5">
                              <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Service Category *</label>
                              <select 
                                value={item.category}
                                onChange={(e) => handleUpdateCommercialStaff(item.id, 'category', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                {(masterStates.commercialCategories && masterStates.commercialCategories.length > 0 ? masterStates.commercialCategories : commercialServiceCategories).map(c => (
                                  <option key={c} value={c}>{c}</option>
                                ))}
                              </select>
                            </div>

                            <div className="sm:col-span-4">
                              <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Staff Role / Position *</label>
                              <select 
                                value={item.role}
                                onChange={(e) => handleUpdateCommercialStaff(item.id, 'role', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                {((masterStates.staffMap && masterStates.staffMap[item.category]) || commercialStaffCategoriesMap[item.category] || []).map(r => (
                                  <option key={r} value={r}>{r}</option>
                                ))}
                              </select>
                            </div>

                            <div className="sm:col-span-3">
                              <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">No. of Staff</label>
                              <div className="flex items-center rounded-xl border border-slate-200 bg-white overflow-hidden focus-within:border-[#0866ed]">
                                <button
                                  type="button"
                                  onClick={() => handleUpdateCommercialStaff(item.id, 'vacancies', Math.max(1, (Number(item.vacancies) || 1) - 1))}
                                  className="w-8 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-100 font-bold select-none cursor-pointer shrink-0"
                                >
                                  −
                                </button>
                                <input 
                                  type="text"
                                  inputMode="numeric"
                                  value={item.vacancies === 0 ? '' : item.vacancies}
                                  onFocus={(e) => e.target.select()}
                                  onChange={(e) => {
                                    const val = e.target.value.replace(/[^0-9]/g, '');
                                    handleUpdateCommercialStaff(item.id, 'vacancies', val === '' ? ('' as any) : Math.min(50, parseInt(val, 10) || 1));
                                  }}
                                  onBlur={() => {
                                    if (!item.vacancies || Number(item.vacancies) < 1) {
                                      handleUpdateCommercialStaff(item.id, 'vacancies', 1);
                                    }
                                  }}
                                  className="w-full h-9 px-1 text-[13px] font-extrabold text-slate-800 outline-none text-center bg-transparent border-x border-slate-100"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleUpdateCommercialStaff(item.id, 'vacancies', Math.min(50, (Number(item.vacancies) || 1) + 1))}
                                  className="w-8 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-100 font-bold select-none cursor-pointer shrink-0"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Row 2: Salary & Experience */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Salary Range *</label>
                              <select 
                                value={item.salary}
                                onChange={(e) => handleUpdateCommercialStaff(item.id, 'salary', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                {(masterStates.commercialSalaries && masterStates.commercialSalaries.length > 0 ? masterStates.commercialSalaries : commercialSalaryRanges).map(sal => (
                                  <option key={sal} value={sal}>{sal}</option>
                                ))}
                              </select>
                              {item.salaryCustom && (
                                <input 
                                  type="text"
                                  placeholder="Enter custom salary (e.g. ₹40,000 – ₹60,000)"
                                  value={item.salaryCustomVal || ''}
                                  onChange={(e) => handleUpdateCommercialStaff(item.id, 'salaryCustomVal', e.target.value)}
                                  className="mt-2 w-full px-3 py-1.5 rounded-lg border border-blue-300 bg-blue-50/40 text-[12.5px] font-medium outline-none"
                                />
                              )}
                            </div>

                            <div>
                              <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Experience Range *</label>
                              <select 
                                value={item.experience}
                                onChange={(e) => handleUpdateCommercialStaff(item.id, 'experience', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                {(masterStates.commercialExperiences && masterStates.commercialExperiences.length > 0 ? masterStates.commercialExperiences : commercialExpOptions).map(exp => (
                                  <option key={exp} value={exp}>{exp}</option>
                                ))}
                              </select>
                              {item.expCustom && (
                                <input 
                                  type="text"
                                  placeholder="Enter custom experience (e.g. 4+ Years with 5-star hotel)"
                                  value={item.expCustomVal || ''}
                                  onChange={(e) => handleUpdateCommercialStaff(item.id, 'expCustomVal', e.target.value)}
                                  className="mt-2 w-full px-3 py-1.5 rounded-lg border border-blue-300 bg-blue-50/40 text-[12.5px] font-medium outline-none"
                                />
                              )}
                            </div>
                          </div>

                          {/* Row 3: Shift, Leaves, Joining */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Duty / Shift Timings</label>
                              <select 
                                value={item.shiftType}
                                onChange={(e) => handleUpdateCommercialStaff(item.id, 'shiftType', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                {(masterStates.commercialShifts && masterStates.commercialShifts.length > 0 ? masterStates.commercialShifts : commercialShiftOptions).map(s => (
                                  <option key={s} value={s}>{s}</option>
                                ))}
                              </select>
                              {item.shiftType === 'Custom' && (
                                <input 
                                  type="text"
                                  placeholder="Custom shift (e.g. 12 PM – 10 PM)"
                                  value={item.shiftCustomVal || ''}
                                  onChange={(e) => handleUpdateCommercialStaff(item.id, 'shiftCustomVal', e.target.value)}
                                  className="mt-2 w-full px-3 py-1.5 rounded-lg border border-blue-300 bg-blue-50/40 text-[12.5px] font-medium outline-none"
                                />
                              )}
                            </div>

                            <div>
                              <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Allowed Leaves</label>
                              <select 
                                value={item.allowedLeave}
                                onChange={(e) => handleUpdateCommercialStaff(item.id, 'allowedLeave', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                {(masterStates.commercialLeaves && masterStates.commercialLeaves.length > 0 ? masterStates.commercialLeaves : commercialLeaveOptions).map(l => (
                                  <option key={l} value={l}>{l}</option>
                                ))}
                              </select>
                              {item.allowedLeave === 'Custom' && (
                                <input 
                                  type="text"
                                  placeholder="Custom leaves (e.g. 4 days/month rotational)"
                                  value={item.leaveCustomVal || ''}
                                  onChange={(e) => handleUpdateCommercialStaff(item.id, 'leaveCustomVal', e.target.value)}
                                  className="mt-2 w-full px-3 py-1.5 rounded-lg border border-blue-300 bg-blue-50/40 text-[12.5px] font-medium outline-none"
                                />
                              )}
                            </div>

                            <div>
                              <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Joining Timeline</label>
                              <select 
                                value={item.joiningTimeline}
                                onChange={(e) => handleUpdateCommercialStaff(item.id, 'joiningTimeline', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                {(masterStates.commercialJoining && masterStates.commercialJoining.length > 0 ? masterStates.commercialJoining : commercialJoiningOptions).map(j => (
                                  <option key={j} value={j}>{j}</option>
                                ))}
                              </select>
                              {item.joiningTimeline === 'Custom' && (
                                <input 
                                  type="text"
                                  placeholder="Custom joining (e.g. Within 2 Days)"
                                  value={item.joiningCustomVal || ''}
                                  onChange={(e) => handleUpdateCommercialStaff(item.id, 'joiningCustomVal', e.target.value)}
                                  className="mt-2 w-full px-3 py-1.5 rounded-lg border border-blue-300 bg-blue-50/40 text-[12.5px] font-medium outline-none"
                                />
                              )}
                            </div>
                          </div>

                          {/* Row 4: Facilities & Other Perks */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Facilities Provided</label>
                              <select 
                                value={item.facilities}
                                onChange={(e) => handleUpdateCommercialStaff(item.id, 'facilities', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                {(masterStates.commercialFacilities && masterStates.commercialFacilities.length > 0 ? masterStates.commercialFacilities : commercialFacilitiesOptions).map(f => (
                                  <option key={f} value={f}>{f}</option>
                                ))}
                              </select>
                              {item.facilities === 'Custom' && (
                                <input 
                                  type="text"
                                  placeholder="Custom facility details..."
                                  value={item.facilitiesCustomVal || ''}
                                  onChange={(e) => handleUpdateCommercialStaff(item.id, 'facilitiesCustomVal', e.target.value)}
                                  className="mt-2 w-full px-3 py-1.5 rounded-lg border border-blue-300 bg-blue-50/40 text-[12.5px] font-medium outline-none"
                                />
                              )}
                            </div>

                            <div>
                              <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Other Perks / Notes (Optional)</label>
                              <input 
                                type="text"
                                placeholder="e.g. Service charge bonus, tips, uniform provided"
                                value={item.otherPerks || ''}
                                onChange={(e) => handleUpdateCommercialStaff(item.id, 'otherPerks', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              />
                            </div>
                          </div>

                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleAddCommercialStaff}
                      className="w-full py-3 rounded-xl border-2 border-dashed border-[#0866ed] bg-[#f0f6ff] hover:bg-[#e4efff] text-[#0866ed] font-extrabold text-[13.5px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                      <span>+ Add More Position</span>
                    </button>

                    <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-[13px] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={handleProceedToStep3}
                        className="inline-flex items-center gap-1.5 bg-[#0866ed] hover:bg-[#0652ba] text-white px-7 py-2.5 rounded-xl font-bold text-[13.5px] shadow-[0_4px_12px_rgba(8,102,232,0.3)] transition-all cursor-pointer"
                      >
                        <span>Continue →</span>
                      </button>
                    </div>
                  </div>
                ) : activeTab === 'homecook' ? (
                  /* TAB 2: Domestic Home Cook Requirement (Matching Admin Panel) */
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-[19px] font-extrabold text-[#0f2441] tracking-tight">Home Cook Requirements</h2>
                      <p className="text-[12.5px] text-slate-500">Choose cook preferences, salary, schedule and household details.</p>
                    </div>

                    <div className="space-y-3.5 max-h-[50vh] overflow-y-auto pr-1">
                      {/* Cook Preference / Level Cards */}
                      <div>
                        <label className="block text-[11px] font-extrabold text-slate-600 mb-1.5 uppercase tracking-wider">Cook Category / Level *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {cookLevels.map(lvl => (
                            <div
                              key={lvl.id}
                              onClick={() => setHomeCookLevel(lvl.name)}
                              className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                                homeCookLevel.includes(lvl.name) || homeCookLevel === lvl.id || homeCookLevel.startsWith(lvl.name)
                                  ? 'border-[#0866ed] bg-blue-50/50 shadow-xs'
                                  : 'border-slate-200 hover:border-slate-300 bg-white'
                              }`}
                            >
                              <div className="flex justify-between items-center mb-1">
                                <span className="font-extrabold text-[13.5px] text-slate-900">{lvl.name}</span>
                                <span className="text-[10.5px] font-black bg-[#0866ed]/10 text-[#0866ed] px-2 py-0.5 rounded-full">{lvl.badge}</span>
                              </div>
                              <p className="text-[11.5px] text-slate-500 line-clamp-2">{lvl.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Food Preference */}
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Food Preference *</label>
                          <select 
                            value={homeFoodPref}
                            onChange={(e) => setHomeFoodPref(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                          >
                            {(masterStates.cookingPreferences && masterStates.cookingPreferences.length > 0 ? masterStates.cookingPreferences : domesticFoodPreferences).map(f => (
                              <option key={f} value={f}>{f}</option>
                            ))}
                          </select>
                        </div>

                        {/* Gender Preference */}
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Gender Preference</label>
                          <select 
                            value={homeGenderPref}
                            onChange={(e) => setHomeGenderPref(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                          >
                            <option value="Anyone">Anyone (No Preference)</option>
                            <option value="Female">Female Cook</option>
                            <option value="Male">Male Cook</option>
                          </select>
                        </div>

                        {/* Service Timing / Duration */}
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Service Timing / Duration *</label>
                          <select 
                            value={homeDuration}
                            onChange={(e) => setHomeDuration(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                          >
                            {serviceDurations.map(d => (
                              <option key={d} value={d}>{d}</option>
                            ))}
                          </select>
                        </div>

                        {/* Family Members */}
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Family Members *</label>
                          <select 
                            value={homeFamilyMembers}
                            onChange={(e) => setHomeFamilyMembers(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                          >
                            {(masterStates.familyMembers && masterStates.familyMembers.length > 0 ? masterStates.familyMembers : familyMemberOptions).map(m => (
                              <option key={m} value={m}>{m}</option>
                            ))}
                          </select>
                        </div>

                        {/* Expected Salary Range */}
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Expected Salary Range *</label>
                          <select 
                            value={homeSalary}
                            onChange={(e) => {
                              setHomeSalary(e.target.value);
                              setHomeSalaryCustom(e.target.value === 'Custom Range');
                            }}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                          >
                            {(masterStates.domesticSalaries && masterStates.domesticSalaries.length > 0 ? masterStates.domesticSalaries : domesticSalaries).map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          {homeSalaryCustom && (
                            <input 
                              type="text"
                              placeholder="Enter custom salary (e.g. ₹20,000 – ₹25,000)"
                              value={homeSalaryCustomVal}
                              onChange={(e) => setHomeSalaryCustomVal(e.target.value)}
                              className="mt-2 w-full px-3 py-2 rounded-xl border border-blue-300 bg-blue-50/40 text-[12.5px] font-medium outline-none"
                            />
                          )}
                        </div>

                        {/* Experience Range */}
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Experience Range</label>
                          <select 
                            value={homeExp}
                            onChange={(e) => setHomeExp(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                          >
                            {domesticExpOptions.map(exp => (
                              <option key={exp} value={exp}>{exp}</option>
                            ))}
                          </select>
                          {homeExp === 'Custom' && (
                            <input 
                              type="text"
                              placeholder="Enter custom experience (e.g. 5+ Years in Delhi NCR)"
                              value={homeExpCustomVal}
                              onChange={(e) => setHomeExpCustomVal(e.target.value)}
                              className="mt-2 w-full px-3 py-2 rounded-xl border border-blue-300 bg-blue-50/40 text-[12.5px] font-medium outline-none"
                            />
                          )}
                        </div>

                        {/* Joining Timeline */}
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Joining Timeline</label>
                          <select 
                            value={homeJoining}
                            onChange={(e) => setHomeJoining(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                          >
                            {domesticJoiningOptions.map(j => (
                              <option key={j} value={j}>{j}</option>
                            ))}
                          </select>
                          {homeJoining === 'Custom' && (
                            <input 
                              type="text"
                              placeholder="Enter custom joining timeline"
                              value={homeJoiningCustomVal}
                              onChange={(e) => setHomeJoiningCustomVal(e.target.value)}
                              className="mt-2 w-full px-3 py-2 rounded-xl border border-blue-300 bg-blue-50/40 text-[12.5px] font-medium outline-none"
                            />
                          )}
                        </div>

                        {/* Monthly Leaves */}
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Allowed Monthly Leaves</label>
                          <select 
                            value={homeLeave}
                            onChange={(e) => setHomeLeave(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                          >
                            {domesticLeaveOptions.map(l => (
                              <option key={l} value={l}>{l}</option>
                            ))}
                          </select>
                        </div>

                        {/* Travel / Daily Fare */}
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Travel / Daily Fare Reimbursement</label>
                          <select 
                            value={homeFare}
                            onChange={(e) => setHomeFare(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                          >
                            {domesticFareOptions.map(f => (
                              <option key={f} value={f}>{f}</option>
                            ))}
                          </select>
                          {homeFare === 'Custom' && (
                            <input 
                              type="text"
                              placeholder="Enter fare details (e.g. ₹50/day auto fare)"
                              value={homeFareCustomVal}
                              onChange={(e) => setHomeFareCustomVal(e.target.value)}
                              className="mt-2 w-full px-3 py-2 rounded-xl border border-blue-300 bg-blue-50/40 text-[12.5px] font-medium outline-none"
                            />
                          )}
                        </div>

                        {/* Start Date */}
                        <div>
                          <label className="block text-[11px] font-extrabold text-slate-600 mb-1 uppercase tracking-wider">Expected Start Date *</label>
                          <input 
                            type="date"
                            value={homeStartDate}
                            onChange={(e) => setHomeStartDate(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-[13px] cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={handleProceedToStep3}
                        className="inline-flex items-center gap-1.5 bg-[#0866ed] hover:bg-[#0652ba] text-white px-7 py-2.5 rounded-xl font-bold text-[13.5px] shadow-[0_4px_12px_rgba(8,102,232,0.3)] transition-all cursor-pointer"
                      >
                        <span>Continue →</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* TAB 3: Daily Basis Requirement */
                  <div className="space-y-3.5">
                    <div>
                      <h2 className="text-[19px] font-extrabold text-[#0f2441] tracking-tight">Daily Staff Requirement</h2>
                      <p className="text-[12.5px] text-slate-500">Configure daily staff roles, gender preference, hours and number of people.</p>
                    </div>

                    <div className="space-y-3 max-h-[46vh] overflow-y-auto pr-1">
                      {dailyStaffList.map((item, index) => (
                        <div key={item.id || index} className="p-4 rounded-2xl border border-slate-200 bg-white space-y-3 relative shadow-2xs">
                          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                            <span className="font-extrabold text-[13.5px] text-[#0f2441] flex items-center gap-2">
                              <span className="w-5 h-5 rounded-full bg-blue-50 text-[#0866ed] text-[11px] font-black flex items-center justify-center border border-blue-100">
                                {index + 1}
                              </span>
                              Staff Requirement #{index + 1}
                            </span>
                            {dailyStaffList.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeDailyStaffRow(index)}
                                className="text-red-500 hover:text-red-700 text-[12px] font-bold inline-flex items-center gap-1 px-2 py-1 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Remove
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[12px] font-bold text-slate-700 mb-1">Staff Role</label>
                              <select 
                                value={item.role}
                                onChange={(e) => updateDailyStaffRow(index, { role: e.target.value })}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                {dailyRoles.map(r => <option key={r.role} value={r.role}>{r.role} (₹{r.rate}/day)</option>)}
                              </select>
                            </div>

                            <div>
                              <label className="block text-[12px] font-bold text-slate-700 mb-1">Prefer Gender</label>
                              <select 
                                value={item.genderPref || 'Any Gender'}
                                onChange={(e) => updateDailyStaffRow(index, { genderPref: e.target.value })}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              >
                                <option value="Any Gender">Any Gender (No Preference)</option>
                                <option value="Female">Female</option>
                                <option value="Male">Male</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-[12px] font-bold text-slate-700 mb-1">Number of Staff</label>
                              <div className="flex items-center rounded-xl border border-slate-200 bg-white overflow-hidden focus-within:border-[#0866ed] transition-colors">
                                <button
                                  type="button"
                                  onClick={() => updateDailyStaffRow(index, { count: Math.max(1, (Number(item.count) || 1) - 1) })}
                                  className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 active:bg-slate-200 transition-colors font-extrabold text-[16px] select-none cursor-pointer shrink-0"
                                >
                                  −
                                </button>
                                <input 
                                  type="text"
                                  inputMode="numeric"
                                  value={item.count === 0 ? '' : item.count}
                                  onFocus={(e) => e.target.select()}
                                  onChange={(e) => {
                                    const val = e.target.value.replace(/[^0-9]/g, '');
                                    if (val === '') {
                                      updateDailyStaffRow(index, { count: '' as any });
                                    } else {
                                      const num = parseInt(val, 10);
                                      updateDailyStaffRow(index, { count: Math.min(50, num) });
                                    }
                                  }}
                                  onBlur={() => {
                                    if (!item.count || Number(item.count) < 1) {
                                      updateDailyStaffRow(index, { count: 1 });
                                    }
                                  }}
                                  className="w-full h-10 px-1 text-[14px] font-extrabold text-slate-800 outline-none text-center bg-transparent border-x border-slate-100"
                                />
                                <button
                                  type="button"
                                  onClick={() => updateDailyStaffRow(index, { count: Math.min(50, (Number(item.count) || 1) + 1) })}
                                  className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 active:bg-slate-200 transition-colors font-extrabold text-[16px] select-none cursor-pointer shrink-0"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            <div>
                              <label className="block text-[12px] font-bold text-slate-700 mb-1">Number of Days</label>
                              <div className="flex items-center rounded-xl border border-slate-200 bg-white overflow-hidden focus-within:border-[#0866ed] transition-colors">
                                <button
                                  type="button"
                                  onClick={() => updateDailyStaffRow(index, { days: Math.max(1, (Number(item.days) || 1) - 1) })}
                                  className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 active:bg-slate-200 transition-colors font-extrabold text-[16px] select-none cursor-pointer shrink-0"
                                >
                                  −
                                </button>
                                <input 
                                  type="text"
                                  inputMode="numeric"
                                  value={item.days === 0 ? '' : item.days}
                                  onFocus={(e) => e.target.select()}
                                  onChange={(e) => {
                                    const val = e.target.value.replace(/[^0-9]/g, '');
                                    if (val === '') {
                                      updateDailyStaffRow(index, { days: '' as any });
                                    } else {
                                      const num = parseInt(val, 10);
                                      updateDailyStaffRow(index, { days: Math.min(90, num) });
                                    }
                                  }}
                                  onBlur={() => {
                                    if (!item.days || Number(item.days) < 1) {
                                      updateDailyStaffRow(index, { days: 1 });
                                    }
                                  }}
                                  className="w-full h-10 px-1 text-[14px] font-extrabold text-slate-800 outline-none text-center bg-transparent border-x border-slate-100"
                                />
                                <button
                                  type="button"
                                  onClick={() => updateDailyStaffRow(index, { days: Math.min(90, (Number(item.days) || 1) + 1) })}
                                  className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 active:bg-slate-200 transition-colors font-extrabold text-[16px] select-none cursor-pointer shrink-0"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
                            <div>
                              <label className="block text-[12px] font-bold text-slate-700 mb-1">
                                Start Date <span className="text-red-500">*</span>
                              </label>
                              <input 
                                type="date"
                                value={item.startDate || new Date().toISOString().split('T')[0]}
                                onChange={(e) => updateDailyStaffRow(index, { startDate: e.target.value })}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              />
                            </div>

                            <div>
                              <label className="block text-[12px] font-bold text-slate-700 mb-1">
                                Start Time <span className="text-red-500">*</span>
                              </label>
                              <input 
                                type="time"
                                value={item.startTime || '10:00'}
                                onChange={(e) => updateDailyStaffRow(index, { startTime: e.target.value })}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              />
                            </div>

                            <div>
                              <label className="block text-[12px] font-bold text-slate-700 mb-1">
                                End Time <span className="text-red-500">*</span>
                              </label>
                              <input 
                                type="time"
                                value={item.endTime || '20:00'}
                                onChange={(e) => updateDailyStaffRow(index, { endTime: e.target.value })}
                                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-[13px] font-medium text-slate-800 outline-none focus:border-[#0866ed]"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={addDailyStaffRow}
                      className="w-full py-2.5 px-4 rounded-xl border-2 border-dashed border-[#0866ed] bg-[#f0f6ff] hover:bg-[#e4efff] text-[#0866ed] font-extrabold text-[13.5px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                    >
                      <Plus className="w-4 h-4 stroke-[3]" />
                      <span>+ Add More Staff</span>
                    </button>

                    <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-[13px]"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={handleProceedToStep3}
                        className="inline-flex items-center gap-1.5 bg-[#0866ed] hover:bg-[#0652ba] text-white px-7 py-2.5 rounded-xl font-bold text-[13.5px] shadow-[0_4px_12px_rgba(8,102,232,0.3)] transition-all"
                      >
                        <span>Continue →</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ================= STEP 3: Menu Details (For Party) OR Booking Summary (Others) ================= */}
            {step === 3 && !bookingSuccess && (
              <div className="space-y-4 animate-in fade-in">
                {isPartyTab ? (
                  /* TAB 4: Chef for Party -> Step 3: Menu Details */
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-[20px] font-extrabold text-[#132b5c] tracking-tight">Menu Details</h2>
                      <p className="text-[13px] text-slate-500">
                        For each meal, choose whether you want to select dishes now or decide the dishes later.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {partyDates.map((event, dateIdx) => (
                        <div key={dateIdx} className="p-4 sm:p-5 rounded-2xl border border-[#dce4ef] bg-white shadow-xs space-y-4">
                          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-[#eaf2ff] text-[#0866ed] flex items-center justify-center font-extrabold text-[14px]">
                                {dateIdx + 1}
                              </div>
                              <div>
                                <span className="font-extrabold text-[15.5px] text-slate-900">Day {dateIdx + 1}</span>
                                <span className="text-[12px] text-slate-500 ml-2">{formatDate(event.date)}</span>
                              </div>
                            </div>
                            <span className="px-3 py-1 bg-blue-50 text-[#0866ed] font-bold text-[12px] rounded-lg border border-blue-100">
                              {event.eventType}
                            </span>
                          </div>

                          {/* Meals for this Day */}
                          <div className="space-y-3.5">
                            {event.meals.map((meal, mealIdx) => (
                              <div key={mealIdx} className="p-4 rounded-xl border border-slate-200 bg-[#fbfdff] space-y-3">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <span className="font-extrabold text-[15px] text-slate-900">{meal.name}</span>
                                    <span className="text-[12px] text-slate-500 ml-2 font-semibold">({meal.guests} Guests)</span>
                                  </div>

                                  {meal.menuMode && (
                                    <button
                                      type="button"
                                      onClick={() => resetMenuMode(dateIdx, mealIdx)}
                                      className="px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-[11.5px]"
                                    >
                                      Change Option
                                    </button>
                                  )}
                                </div>

                                {/* No Mode Selected */}
                                {!meal.menuMode && (
                                  <div className="space-y-2 pt-1">
                                    <div className="text-[13px] font-bold text-slate-700">How would you like to choose the menu?</div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                      <div 
                                        onClick={() => selectMenuMode(dateIdx, mealIdx, 'now')}
                                        className="p-3.5 rounded-xl border-2 border-[#dce4ef] hover:border-[#8bb7ff] bg-white cursor-pointer transition-all hover:bg-blue-50/20"
                                      >
                                        <div className="font-bold text-[14px] text-slate-900">Choose Menu Now</div>
                                        <div className="text-[11.5px] text-slate-500 mt-1">Select individual dishes from our menu.</div>
                                      </div>

                                      <div 
                                        onClick={() => selectMenuMode(dateIdx, mealIdx, 'later')}
                                        className="p-3.5 rounded-xl border-2 border-[#dce4ef] hover:border-[#8bb7ff] bg-white cursor-pointer transition-all hover:bg-blue-50/20"
                                      >
                                        <div className="font-bold text-[14px] text-slate-900">I'll Choose Later</div>
                                        <div className="text-[11.5px] text-slate-500 mt-1">Tell us how many items you need in each category.</div>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* Mode: Choose Now */}
                                {meal.menuMode === 'now' && (
                                  <div className="space-y-3 pt-1">
                                    <div className="p-3 rounded-xl border-2 border-[#0866ed] bg-[#f3f8ff]">
                                      <div className="font-bold text-[13.5px] text-[#0866ed]">✓ Choose Menu Now</div>
                                      <div className="text-[11.5px] text-slate-600 mt-0.5">Select dishes below.</div>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => openMenuModal(dateIdx, mealIdx)}
                                      className="w-full sm:w-auto py-2.5 px-4 rounded-xl border border-dashed border-[#72a8ff] bg-[#f7fbff] hover:bg-blue-50 text-[#0866ed] font-bold text-[13px] transition-colors text-center"
                                    >
                                      ＋ Select Menu Items
                                    </button>

                                    {meal.menu.length > 0 && (
                                      <div className="flex flex-wrap gap-1.5 pt-1">
                                        {meal.menu.map(item => {
                                          const food = dynamicMenuCatalog.find(x => x.name === item) || menuCatalog.find(x => x.name === item);
                                          return (
                                            <div key={item} className="inline-flex items-center gap-1.5 p-1.5 pr-2 border border-[#dce4ef] bg-white rounded-xl shadow-xs max-w-full">
                                              {food && (
                                                <img src={food.image} alt={item} className="w-7 h-7 rounded-lg object-cover shrink-0" />
                                              )}
                                              <span className="text-[12px] font-bold text-slate-800 truncate">{item}</span>
                                              <button
                                                type="button"
                                                onClick={() => removeSingleMenuItem(dateIdx, mealIdx, item)}
                                                className="w-4.5 h-4.5 rounded-full bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center text-xs font-bold transition-colors ml-0.5 shrink-0"
                                              >
                                                ×
                                              </button>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>
                                )}

                                {/* Mode: Choose Later */}
                                {meal.menuMode === 'later' && (
                                  <div className="space-y-3 pt-1">
                                    <div className="p-3 rounded-xl border-2 border-[#0866ed] bg-[#f3f8ff]">
                                      <div className="font-bold text-[13.5px] text-[#0866ed]">✓ I'll Choose Later</div>
                                      <div className="text-[11.5px] text-slate-600 mt-0.5">Enter the number of dishes required in each category.</div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] space-y-3">
                                      <div>
                                        <div className="font-bold text-[13.5px] text-slate-900">Number of Menu Items</div>
                                        <div className="text-[11.5px] text-slate-500">The amount will be calculated according to the number of items.</div>
                                      </div>

                                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                                        {[
                                          { key: 'starter' as const, label: 'Starters (₹250)' },
                                          { key: 'mainCourse' as const, label: 'Main Course (₹250)' },
                                          { key: 'breads' as const, label: 'Breads (₹150)' },
                                          { key: 'rice' as const, label: 'Rice (₹200)' },
                                          { key: 'drinks' as const, label: 'Drinks (₹100)' },
                                          { key: 'sides' as const, label: 'Sides (₹100)' }
                                        ].map(cat => (
                                          <div key={cat.key} className="p-2.5 bg-white border border-[#dce4ef] rounded-xl flex items-center justify-between">
                                            <span className="text-[12px] font-bold text-slate-700">{cat.label}</span>
                                            <div className="flex items-center gap-1.5">
                                              <button
                                                type="button"
                                                onClick={() => changePartyCategoryCount(dateIdx, mealIdx, cat.key, -1)}
                                                className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center transition-colors"
                                              >
                                                -
                                              </button>
                                              <span className="w-5 text-center font-bold text-[13px] text-slate-900">
                                                {meal.categories[cat.key] || 0}
                                              </span>
                                              <button
                                                type="button"
                                                onClick={() => changePartyCategoryCount(dateIdx, mealIdx, cat.key, 1)}
                                                className="w-6 h-6 rounded-lg bg-[#0866ed] hover:bg-[#0652ba] text-white font-bold text-xs flex items-center justify-center transition-colors"
                                              >
                                                +
                                              </button>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Back & Next Navigation */}
                    <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-[13px]"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={handleProceedToStep4}
                        className="inline-flex items-center gap-1.5 bg-[#0866ed] hover:bg-[#0652ba] text-white px-7 py-2.5 rounded-xl font-bold text-[13.5px] shadow-[0_4px_12px_rgba(8,102,232,0.3)] transition-all"
                      >
                        <span>Continue →</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Non-Party Step 3: Booking Summary */
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-[19px] font-extrabold text-[#0f2441] tracking-tight">Booking Summary</h2>
                      <p className="text-[12.5px] text-slate-500">Review your full requirement details and pricing breakdown before proceeding.</p>
                    </div>

                    <div className="space-y-3.5 max-h-[50vh] overflow-y-auto pr-1">
                      
                      {/* Customer Info Card */}
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-[12.5px] space-y-2">
                        <div className="font-extrabold text-slate-900 text-[13.5px] border-b border-slate-200 pb-1.5 flex items-center justify-between">
                          <span>Customer Details</span>
                          <span className="text-[11.5px] font-bold text-[#0866ed] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                            {activeTab === 'commercial' ? 'Commercial Staff Hiring' : activeTab === 'homecook' ? 'Domestic Home Cook' : 'Daily Basis Staff'}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-slate-600 font-medium">
                          <div><strong className="text-slate-800 font-bold">Name:</strong> {name}</div>
                          <div><strong className="text-slate-800 font-bold">Mobile:</strong> +91 {phone}</div>
                          {email && <div><strong className="text-slate-800 font-bold">Email:</strong> {email}</div>}
                          <div><strong className="text-slate-800 font-bold">City:</strong> {city}</div>
                          
                          {activeTab === 'commercial' && (
                            <div><strong className="text-slate-800 font-bold">Business Name:</strong> {commercialBusinessName}</div>
                          )}
                          
                          {activeTab === 'daily' && (
                            <>
                              <div><strong className="text-slate-800 font-bold">Hiring Purpose:</strong> {dailyHiringPurpose === 'commercial' ? 'Commercial' : 'Domestic / Event'}</div>
                              {dailyHiringPurpose === 'commercial' && (
                                <div><strong className="text-slate-800 font-bold">Outlet Name:</strong> {dailyOutletName} ({dailyBusinessType})</div>
                              )}
                            </>
                          )}

                          <div className="sm:col-span-2">
                            <strong className="text-slate-800 font-bold">Address:</strong>{' '}
                            {activeTab === 'commercial' ? commercialAddress : activeTab === 'homecook' ? homeAddress : dailyAddress}
                          </div>

                          {activeTab === 'commercial' && commercialStaffList[0]?.facilities && (
                            <div className="sm:col-span-2">
                              <strong className="text-slate-800 font-bold">Facilities Provided:</strong>{' '}
                              {commercialStaffList[0].facilities}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* TAB 1: Commercial Staff List Breakdown */}
                      {activeTab === 'commercial' && (
                        <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2.5">
                          <div className="font-extrabold text-slate-900 text-[13.5px] border-b border-slate-100 pb-1.5 flex items-center justify-between">
                            <span>Commercial Staff Requirements ({commercialStaffList.length})</span>
                            <span className="text-[11.5px] font-bold text-slate-500">Processing Fee: ₹299</span>
                          </div>
                          <div className="space-y-3">
                            {commercialStaffList.map((staff, idx) => (
                              <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2 text-[12.5px]">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <span className="font-extrabold text-slate-900 text-[13.5px]">{staff.role || (staff as any).staffCategory}</span>
                                    {staff.isUrgent && (
                                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-100 text-rose-700 border border-rose-200">
                                        Urgent
                                      </span>
                                    )}
                                  </div>
                                  <span className="px-2.5 py-0.5 bg-blue-50 text-[#0866ed] font-extrabold rounded-lg border border-blue-100 text-[12px]">
                                    {staff.vacancies || (staff as any).noOfStaff} Vacanc{(Number(staff.vacancies || (staff as any).noOfStaff) > 1) ? 'ies' : 'y'}
                                  </span>
                                </div>
                                <div className="text-[11.5px] text-slate-500 font-medium">
                                  {staff.category || (staff as any).serviceCategory}
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1.5 border-t border-slate-200/70 text-[11.5px]">
                                  <div>
                                    <span className="text-slate-400 font-bold block text-[10px]">SALARY</span>
                                    <span className="font-bold text-slate-800">{staff.salaryCustom ? staff.salaryCustomVal : (staff.salary || (staff as any).salaryRange)}</span>
                                  </div>
                                  <div>
                                    <span className="text-slate-400 font-bold block text-[10px]">EXPERIENCE</span>
                                    <span className="font-bold text-slate-800">{staff.expCustom ? staff.expCustomVal : staff.experience}</span>
                                  </div>
                                  <div>
                                    <span className="text-slate-400 font-bold block text-[10px]">SHIFT</span>
                                    <span className="font-bold text-slate-800">{staff.shiftType || 'Full Time'}</span>
                                  </div>
                                  <div>
                                    <span className="text-slate-400 font-bold block text-[10px]">LEAVE</span>
                                    <span className="font-bold text-slate-800">{staff.allowedLeave || '2 days/month'}</span>
                                  </div>
                                  <div>
                                    <span className="text-slate-400 font-bold block text-[10px]">JOINING</span>
                                    <span className="font-bold text-slate-800">{staff.joiningTimeline || 'Immediate'}</span>
                                  </div>
                                  <div>
                                    <span className="text-slate-400 font-bold block text-[10px]">FACILITIES</span>
                                    <span className="font-bold text-slate-800">{staff.facilities || 'Food & Accommodation'}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* TAB 2: Domestic Home Cook Requirement Details */}
                      {activeTab === 'homecook' && (
                        <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2.5">
                          <div className="font-extrabold text-slate-900 text-[13.5px] border-b border-slate-100 pb-1.5 flex items-center justify-between">
                            <span>Domestic Cook Requirement Details</span>
                            <span className="text-[11.5px] font-bold text-slate-500">Processing Fee: ₹299</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                              <span className="text-slate-500 text-[11px] font-bold block">COOK LEVEL / CATEGORY</span>
                              <span className="font-extrabold text-slate-900">{homeCookLevel || 'Standard Cook'}</span>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                              <span className="text-slate-500 text-[11px] font-bold block">GENDER PREFERENCE</span>
                              <span className="font-extrabold text-slate-900">{homeGenderPref}</span>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                              <span className="text-slate-500 text-[11px] font-bold block">FOOD PREFERENCE</span>
                              <span className="font-extrabold text-slate-900">{homeFoodPref}</span>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                              <span className="text-slate-500 text-[11px] font-bold block">SERVICE DURATION</span>
                              <span className="font-extrabold text-slate-900">{homeDuration}</span>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                              <span className="text-slate-500 text-[11px] font-bold block">FAMILY MEMBERS</span>
                              <span className="font-extrabold text-slate-900">{homeFamilyMembers}</span>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                              <span className="text-slate-500 text-[11px] font-bold block">SALARY RANGE</span>
                              <span className="font-extrabold text-slate-900">{homeSalaryCustom ? homeSalaryCustomVal : homeSalary}</span>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                              <span className="text-slate-500 text-[11px] font-bold block">EXPERIENCE</span>
                              <span className="font-extrabold text-slate-900">{homeExp === 'Custom' ? homeExpCustomVal : homeExp}</span>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                              <span className="text-slate-500 text-[11px] font-bold block">JOINING TIMELINE</span>
                              <span className="font-extrabold text-slate-900">{homeJoining === 'Other' ? homeJoiningCustomVal : homeJoining}</span>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                              <span className="text-slate-500 text-[11px] font-bold block">ALLOWED LEAVE</span>
                              <span className="font-extrabold text-slate-900">{homeLeave}</span>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80">
                              <span className="text-slate-500 text-[11px] font-bold block">TRAVEL CHARGES</span>
                              <span className="font-extrabold text-slate-900">{homeFare === 'Other Amount' ? homeFareCustomVal : homeFare}</span>
                            </div>
                            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80 sm:col-span-2">
                              <span className="text-slate-500 text-[11px] font-bold block">START DATE</span>
                              <span className="font-extrabold text-slate-900">{homeStartDate}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* TAB 3: Daily Basis Staff List & Financial Breakdown */}
                      {activeTab === 'daily' && (
                        <div className="space-y-3">
                          <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2.5">
                            <div className="font-extrabold text-slate-900 text-[13.5px] border-b border-slate-100 pb-1.5 flex items-center justify-between">
                              <span>Staff Requirements ({dailyStaffList.length})</span>
                              <span className="text-[11.5px] font-bold text-[#0866ed]">Total Staff: {dailyStaffList.reduce((acc, curr) => acc + (curr.count || 1), 0)}</span>
                            </div>
                            <div className="space-y-2">
                              {dailyStaffList.map((item, idx) => (
                                <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px]">
                                  <div>
                                    <div className="font-extrabold text-slate-900 flex items-center gap-1.5">
                                      <span>{item.role}</span>
                                      <span className="text-[11px] font-bold px-2 py-0.5 bg-blue-50 text-[#0866ed] rounded-full border border-blue-100">
                                        {item.genderPref || 'Any Gender'}
                                      </span>
                                    </div>
                                    <div className="text-[11.5px] text-slate-500 mt-0.5">
                                      {item.count} Staff × {item.days} Day(s) @ ₹{item.ratePerDay}/day
                                    </div>
                                    <div className="text-[11px] text-[#0866ed] font-semibold mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                                      <span>📅 Start: {item.startDate || 'Today'}</span>
                                      <span>⏰ Time: {item.startTime || '10:00'} - {item.endTime || '20:00'}</span>
                                    </div>
                                  </div>
                                  <div className="font-extrabold text-[14px] text-slate-900">
                                    ₹{((item.ratePerDay || 999) * item.count * item.days).toLocaleString()}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Daily Financial Charges Breakdown Card */}
                          <div className="p-4 bg-[#f8fafc] rounded-2xl border border-slate-200 space-y-2 text-[13px]">
                            <div className="flex justify-between text-slate-600 font-medium">
                              <span>Total Staff Charges</span>
                              <span className="font-bold text-slate-900">₹{dailyStaffAmount.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-slate-600 font-medium">
                              <span>Platform Booking Fee (10%)</span>
                              <span className="font-bold text-slate-900">₹{dailyPlatformFee.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-slate-600 font-medium">
                              <span>GST (18% on platform fee)</span>
                              <span className="font-bold text-slate-900">₹{dailyGst.toLocaleString()}</span>
                            </div>
                            <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                              <span className="font-extrabold text-slate-900 text-[14px]">Total Booking Amount</span>
                              <span className="font-black text-slate-900 text-[16px]">₹{dailyTotalAmount.toLocaleString()}</span>
                            </div>
                            <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl flex justify-between items-center text-[#0866ed]">
                              <span className="font-black text-[13.5px]">25% Booking Advance Payable Now</span>
                              <span className="font-black text-[17px]">₹{dailyAdvanceAmount.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>

                    <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-[13px]"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="inline-flex items-center gap-1.5 bg-[#0866ed] hover:bg-[#0652ba] text-white px-7 py-2.5 rounded-xl font-bold text-[13.5px] shadow-[0_4px_12px_rgba(8,102,232,0.3)] transition-all"
                      >
                        <span>Proceed to Payment →</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ================= STEP 4: Booking Summary (For Party) OR Payment (Others) ================= */}
            {step === 4 && !bookingSuccess && (
              <div className="space-y-4 animate-in fade-in">
                {isPartyTab ? (
                  /* TAB 4: Chef for Party -> Step 4: Booking Summary */
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-[20px] font-extrabold text-[#132b5c] tracking-tight">Booking Summary</h2>
                      <p className="text-[13px] text-slate-500">
                        Review all dates, meals, guests, menu selections and charges.
                      </p>
                    </div>

                    {/* Date-wise Summary Breakdown */}
                    <div className="space-y-4 max-h-[36vh] overflow-y-auto pr-1">
                      {partyDates.map((event, dateIdx) => {
                        let dateMealSum = 0;
                        return (
                          <div key={dateIdx} className="rounded-2xl border border-[#dce4ef] overflow-hidden bg-white shadow-xs">
                            <div className="bg-[#f2f6fc] px-4 py-3 border-b border-[#e2e8f0] flex items-center justify-between">
                              <span className="font-extrabold text-[14px] text-slate-900">
                                Day {dateIdx + 1} — {formatDate(event.date)}
                              </span>
                              <span className="text-[12px] font-bold text-[#0866ed] bg-white px-2.5 py-0.5 rounded-full border border-blue-100">
                                {event.eventType}
                              </span>
                            </div>

                            <div className="divide-y divide-[#edf0f5]">
                              {event.meals.map((meal, mealIdx) => {
                                let mealMenuPrice = 0;
                                let itemCount = 0;
                                let selectedItemsText = '';

                                if (meal.menuMode === 'now') {
                                  mealMenuPrice = meal.menu.length * CATEGORY_RATES.mainCourse;
                                  itemCount = meal.menu.length;
                                  selectedItemsText = meal.menu.length > 0 ? meal.menu.join(', ') : 'None';
                                } else if (meal.menuMode === 'later') {
                                  const c = meal.categories;
                                  mealMenuPrice = (c.starter || 0) * CATEGORY_RATES.starter
                                    + (c.mainCourse || 0) * CATEGORY_RATES.mainCourse
                                    + (c.breads || 0) * CATEGORY_RATES.breads
                                    + (c.rice || 0) * CATEGORY_RATES.rice
                                    + (c.drinks || 0) * CATEGORY_RATES.drinks
                                    + (c.sides || 0) * CATEGORY_RATES.sides;
                                  itemCount = (c.starter || 0) + (c.mainCourse || 0) + (c.breads || 0) + (c.rice || 0) + (c.drinks || 0) + (c.sides || 0);
                                  const parts = [];
                                  if (c.starter) parts.push(`Starters: ${c.starter}`);
                                  if (c.mainCourse) parts.push(`Main: ${c.mainCourse}`);
                                  if (c.breads) parts.push(`Breads: ${c.breads}`);
                                  if (c.rice) parts.push(`Rice: ${c.rice}`);
                                  if (c.drinks) parts.push(`Drinks: ${c.drinks}`);
                                  if (c.sides) parts.push(`Sides: ${c.sides}`);
                                  selectedItemsText = parts.length > 0 ? parts.join(', ') : 'None';
                                }
                                const mealGuestPrice = meal.guests * GUEST_RATE;
                                const mealTotalPrice = mealMenuPrice + mealGuestPrice;
                                dateMealSum += mealTotalPrice;

                                let icon = '☀️';
                                let iconBg = 'bg-[#fff8e6] text-[#e5a01a]';
                                if (meal.name === 'Lunch') {
                                  icon = '🍱';
                                  iconBg = 'bg-[#eaf8ee] text-[#22a050]';
                                } else if (meal.name === 'Dinner') {
                                  icon = '🛎️';
                                  iconBg = 'bg-[#fdeee9] text-[#e05638]';
                                }

                                return (
                                  <div key={mealIdx} className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 text-[12.5px]">
                                    <div className="flex items-start gap-3">
                                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-[18px] shrink-0 ${iconBg}`}>
                                        {icon}
                                      </div>
                                      <div className="space-y-1">
                                        <div className="font-extrabold text-[15px] text-slate-900 leading-snug">
                                          {meal.name}
                                        </div>
                                        <div className="text-slate-600 font-medium text-[12px]">
                                          Charges for Guest : {meal.guests} = <span className="text-[#0866ed] font-bold">Rs. {mealGuestPrice.toLocaleString('en-IN')}/-</span>
                                        </div>
                                        <div className="text-slate-600 font-medium text-[12px]">
                                          Charges on selected items : {itemCount} = <span className="text-[#0866ed] font-bold">Rs. {mealMenuPrice.toLocaleString('en-IN')}/-</span>
                                        </div>
                                        <div className="text-slate-500 text-[11.5px] font-medium pt-0.5">
                                          Selected Items : <span className="text-slate-700 font-semibold">{selectedItemsText}</span>
                                        </div>
                                      </div>
                                    </div>

                                    <div className="flex items-center justify-between sm:justify-end gap-1.5 shrink-0 pt-2 sm:pt-0.5 border-t sm:border-t-0 border-slate-100">
                                      <span className="sm:hidden text-[12px] font-bold text-slate-500">Meal Total:</span>
                                      <span className="font-extrabold text-[16px] text-[#0866ed]">
                                        ₹{mealTotalPrice.toLocaleString('en-IN')}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}

                              <div className="p-3 bg-slate-50/70 flex justify-between items-center text-[13.5px] font-extrabold text-slate-900">
                                <span>Day {dateIdx + 1} Total</span>
                                <span>₹{dateMealSum.toLocaleString('en-IN')}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Have a Coupon Code Section */}
                    <div className="p-4 rounded-2xl border border-blue-100 bg-[#f4f8ff] space-y-3">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center font-black text-[18px]">
                            %
                          </div>
                          <div>
                            <h4 className="font-extrabold text-[15px] text-[#132b5c]">Have a Coupon Code?</h4>
                            <p className="text-[12px] text-slate-500">Apply your coupon and get instant discounts!</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 w-full sm:w-auto max-w-full">
                          <input 
                            type="text"
                            value={couponInput}
                            onChange={(e) => {
                              setCouponInput(e.target.value.toUpperCase());
                              setCouponError(null);
                            }}
                            placeholder="Enter coupon code (e.g. ZOMO20)"
                            className="min-w-0 flex-1 w-full sm:w-56 px-3.5 py-2 rounded-xl border border-slate-200 focus:border-[#0866ed] bg-white text-[13px] font-bold outline-none uppercase placeholder:normal-case truncate placeholder:truncate"
                          />
                          {appliedCoupon ? (
                            <button
                              type="button"
                              onClick={() => {
                                setAppliedCoupon(null);
                                setAppliedCouponInfo(null);
                                setCouponInput('');
                                setCouponError(null);
                              }}
                              className="shrink-0 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[13px] rounded-xl transition-all border border-red-200"
                            >
                              Remove
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={isValidatingCoupon}
                              onClick={() => handleApplyCouponCode()}
                              className="shrink-0 px-5 py-2 bg-[#0866ed] hover:bg-[#0652ba] disabled:bg-slate-300 text-white font-bold text-[13px] rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5"
                            >
                              {isValidatingCoupon ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Apply'}
                            </button>
                          )}
                        </div>
                      </div>

                      {couponError && (
                        <p className="text-[12px] font-semibold text-red-600 pt-0.5">{couponError}</p>
                      )}

                      {/* Available Offers Cards */}
                      <div className="pt-2">
                        <div className="text-[12.5px] font-extrabold text-slate-800 mb-2">Available Offers</div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {availableOffers.map((o: any) => {
                            const isApplied = appliedCoupon === o.code;
                            const subtitleText = o.subtitle || o.title || (o.offerType === 'PERCENTAGE' ? `${o.discountValue}% OFF` : `₹${o.discountValue} Flat OFF`);
                            return (
                              <div 
                                key={o.code || o._id} 
                                className={`p-3 rounded-xl border bg-white flex items-center justify-between gap-2 ${isApplied ? 'border-green-500 bg-green-50/30' : 'border-slate-200'}`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="w-8 h-8 rounded-lg bg-pink-50 text-pink-500 flex items-center justify-center shrink-0 text-[14px]">
                                    🏷️
                                  </div>
                                  <div className="min-w-0">
                                    <div className="font-black text-[13px] text-slate-900">{o.code}</div>
                                    <div className="text-[11px] text-slate-500 truncate">{subtitleText}</div>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleApplyCouponCode(o.code)}
                                  className="text-[12px] font-bold text-[#0866ed] hover:underline whitespace-nowrap"
                                >
                                  {isApplied ? 'Applied' : 'Use Code'}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Price Calculation Box */}
                    <div className="p-4 sm:p-5 rounded-2xl border border-[#dce4ef] bg-[#f8fafc] text-[13px] space-y-2.5">
                      <div className="flex justify-between text-slate-600">
                        <span>Menu Charges</span>
                        <strong className="text-slate-900">₹{partyPricing.menuTotal.toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Cook Charges (Based on Guests)</span>
                        <strong className="text-slate-900">₹{partyPricing.guestTotal.toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Subtotal</span>
                        <strong className="text-slate-900">₹{partyPricing.subtotal.toLocaleString('en-IN')}</strong>
                      </div>
                      {partyPricing.discount > 0 && (
                        <div className="flex justify-between text-emerald-600 font-bold">
                          <span>Discount ({appliedCoupon})</span>
                          <strong>- ₹{partyPricing.discount.toLocaleString('en-IN')}</strong>
                        </div>
                      )}
                      <div className="flex justify-between text-slate-600 font-medium">
                        <span>GST (18%)</span>
                        <strong className="text-slate-900">₹{partyPricing.gst.toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="flex justify-between items-center font-extrabold text-[#132b5c] text-[18px] sm:text-[20px] pt-3 border-t border-slate-200">
                        <span>Total Amount</span>
                        <span className="text-[#0866ed]">₹{partyPricing.finalAmount.toLocaleString('en-IN')}</span>
                      </div>

                      {partyPricing.discount > 0 && (
                        <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[13px] font-bold flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Great! You saved ₹{partyPricing.discount.toLocaleString('en-IN')} with coupon {appliedCoupon}</span>
                        </div>
                      )}
                    </div>

                    {/* Back & Next Navigation */}
                    <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-[13px]"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(5)}
                        className="inline-flex items-center gap-1.5 bg-[#0866ed] hover:bg-[#0652ba] text-white px-7 py-2.5 rounded-xl font-bold text-[13.5px] shadow-[0_4px_12px_rgba(8,102,232,0.3)] transition-all"
                      >
                        <span>Continue →</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Non-Party Step 4: Payment Confirmation */
                  <div className="space-y-4 animate-in fade-in text-center max-w-md mx-auto py-2">
                    <div className="w-12 h-12 rounded-full bg-blue-100 text-[#0866ed] flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>

                    <div>
                      <h2 className="text-[20px] font-black text-[#0f2441] tracking-tight">Confirm Your Booking</h2>
                      <p className="text-[12.5px] text-slate-500 mt-1">
                        {activeTab === 'daily'
                          ? `Pay ₹${dailyAdvanceAmount} (25% advance) to secure your daily staff requirement.`
                          : 'Pay ₹299 processing fee to confirm your requirement.'}
                      </p>
                    </div>

                    <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50/40 rounded-2xl border border-blue-100 text-center">
                      <span className="text-[12px] font-bold text-slate-500 uppercase tracking-wider block">
                        {activeTab === 'daily' ? '25% Booking Advance' : 'Processing Fee'}
                      </span>
                      <span className="text-[32px] font-black text-[#0866ed] tracking-tight block">
                        ₹{activeTab === 'daily' ? dailyAdvanceAmount : '299'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleFinalSubmitAndPay}
                      disabled={isSubmitting}
                      className="w-full bg-[#0866ed] hover:bg-[#0652ba] disabled:bg-slate-300 text-white py-3 rounded-xl font-extrabold text-[15px] shadow-[0_6px_20px_rgba(8,102,232,0.35)] transition-all flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                      <span>Pay ₹{activeTab === 'daily' ? dailyAdvanceAmount : '299'} & Confirm</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="text-[12.5px] font-bold text-slate-500 hover:text-slate-800"
                    >
                      ← Back to Summary
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ================= STEP 5: Payment (For Party Chef) ================= */}
            {step === 5 && !bookingSuccess && isPartyTab && (
              <div className="space-y-4 animate-in fade-in">
                <div>
                  <h2 className="text-[20px] font-extrabold text-[#132b5c] tracking-tight">Payment</h2>
                  <p className="text-[13px] text-slate-500">
                    Complete your payment to confirm your chef booking.
                  </p>
                </div>

                {/* Total Payable Card */}
                <div className="p-4 sm:p-5 rounded-2xl border border-[#dce4ef] bg-white shadow-xs space-y-2">
                  <h3 className="font-extrabold text-[15px] text-slate-900">Booking Amount</h3>
                  <div className="flex justify-between items-center font-extrabold text-[18px] sm:text-[21px] text-[#132b5c] pt-2 border-t border-slate-100">
                    <span>Total Payable</span>
                    <span className="text-[#0866ed]">₹{partyPricing.finalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Payment Option - Direct UPI Only */}
                <div className="p-4 sm:p-5 rounded-2xl border border-[#dce4ef] bg-white shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-[15px] text-slate-900">Payment Method</h3>
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      ⚡ Instant & Secure
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl border-2 border-[#0866ed] bg-blue-50/40 shadow-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#0866ed] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <div>
                        <div className="text-[14px] font-extrabold text-slate-900 flex items-center gap-1.5">
                          <span>📱 UPI Payment</span>
                        </div>
                        <div className="text-[12px] text-slate-500 font-medium mt-0.5">
                          Google Pay, PhonePe, Paytm, BHIM & all UPI apps
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                      <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-bold text-slate-700 shadow-2xs">
                        GPay
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-bold text-slate-700 shadow-2xs">
                        PhonePe
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-bold text-slate-700 shadow-2xs">
                        Paytm
                      </span>
                    </div>
                  </div>
                </div>

                {/* General Terms & Conditions Card */}
                <div className="p-4 sm:p-5 rounded-2xl border border-[#dce4ef] bg-white shadow-xs space-y-3.5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <h3 className="font-extrabold text-[15px] text-slate-900 flex items-center gap-1.5">
                      <span>📜 General Terms & Conditions</span>
                      <span className="text-red-500">*</span>
                    </h3>
                  </div>

                  {/* 6 numbered guidelines */}
                  <div className="space-y-2 text-[12.5px] text-slate-600">
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-blue-50 text-[#0866ed] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">1</span>
                      <span className="font-medium">Chef and Assistant cook do not carry grocery items.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-blue-50 text-[#0866ed] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">2</span>
                      <span className="font-medium">Chef and Assistant do not carry utensils, knife or burner.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-blue-50 text-[#0866ed] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">3</span>
                      <span className="font-medium">Assistant cook will clean the kitchen slab, pot basin and gas stove.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-blue-50 text-[#0866ed] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">4</span>
                      <span className="font-medium">Ingredients list is shared after booking.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-blue-50 text-[#0866ed] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">5</span>
                      <span className="font-medium">Chef will arrive as per selected time slots by you. Once entered in the kitchen, duty starts to perform for 6 hours.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-blue-50 text-[#0866ed] font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">6</span>
                      <span className="font-medium">Overtime charges are <strong className="text-slate-900 font-bold">₹7/min</strong> if you extend service.</span>
                    </div>
                  </div>

                  {/* Payment Terms Callout */}
                  <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-[12px] text-amber-900">
                    <div className="font-extrabold flex items-center gap-1.5 mb-0.5 text-amber-950">
                      <span>💳 Payment - Terms and conditions:</span>
                    </div>
                    <p className="font-medium text-amber-900 leading-relaxed">
                      This booking is confirmed on <strong className="font-bold text-amber-950">25% advance</strong>. Rest amount to be deposited at the end of the event.
                    </p>
                  </div>

                  {/* Agreement Checkbox */}
                  <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 text-[12.5px] text-slate-800 font-semibold cursor-pointer transition-colors">
                    <input 
                      type="checkbox"
                      checked={partyAgreeTerms}
                      onChange={(e) => setPartyAgreeTerms(e.target.checked)}
                      className="w-4 h-4 text-[#0866ed] rounded mt-0.5 cursor-pointer"
                    />
                    <span>Yes, I agree with the cancellation policy and terms and conditions.</span>
                  </label>
                </div>

                {/* Back & Pay Now Navigation */}
                <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-[13px]"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={handleFinalSubmitAndPay}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 bg-[#0866ed] hover:bg-[#0652ba] disabled:bg-slate-300 text-white px-8 py-3 rounded-xl font-extrabold text-[14.5px] shadow-[0_4px_14px_rgba(8,102,232,0.35)] transition-all"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    <span>Pay Now →</span>
                  </button>
                </div>
              </div>
            )}

            {/* ================= SUCCESS SCREEN ================= */}
            {bookingSuccess && (
              <div className="py-8 text-center space-y-4 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>

                <div>
                  <h2 className="text-[22px] font-black text-slate-900">Booking Confirmed Successfully!</h2>
                  <p className="text-[13.5px] text-slate-600 mt-1 max-w-md mx-auto">
                    Your requirement has been received with Reference ID: <strong className="text-[#0866ed]">{bookingRef}</strong>.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 max-w-md mx-auto text-left text-[13px] space-y-1.5 text-slate-600">
                  <div><strong className="text-slate-800">Customer:</strong> {name} (+91 {phone})</div>
                  <div><strong className="text-slate-800">Service:</strong> {activeTab === 'commercial' ? 'Commercial Staff Hiring' : activeTab === 'homecook' ? 'Domestic Home Cook' : activeTab === 'daily' ? 'Daily Basis Staff' : 'Chef for Party'}</div>
                  <div><strong className="text-slate-800">Status:</strong> <span className="text-green-600 font-bold">Verified & Active</span></div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBookingSuccess(false);
                    onClose();
                  }}
                  className="bg-[#0866ed] hover:bg-[#0652ba] text-white px-8 py-2.5 rounded-xl font-bold text-[14px] shadow-md transition-all"
                >
                  Done
                </button>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* ================= MENU SELECTION MODAL ================= */}
      {isMenuModalOpen && (() => {
        const filteredMenuItems = dynamicMenuCatalog.filter(item => {
          // Food Type filter
          if (foodTypeFilter === 'veg' && item.isNonVeg) return false;
          if (foodTypeFilter === 'non-veg' && !item.isNonVeg) return false;

          const matchesCuisine = selectedCuisines.length === 0 || 
            selectedCuisines.includes(item.cuisine) || 
            (selectedCuisines.includes('Non-Veg') && item.isNonVeg);

          const q = menuSearchQuery.trim().toLowerCase();
          const matchesSearch = !q || 
            item.name.toLowerCase().includes(q) || 
            item.cuisine.toLowerCase().includes(q) || 
            item.category.toLowerCase().includes(q);

          return matchesCuisine && matchesSearch;
        });

        return (
          <div 
            className="fixed inset-0 z-[10000] flex items-center justify-center p-2.5 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
            onClick={() => setIsMenuModalOpen(false)}
          >
            <div 
              className="w-full max-w-xl max-h-[92vh] sm:max-h-[90vh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-3.5 sm:p-6 overflow-hidden flex flex-col space-y-3 sm:space-y-4 animate-in zoom-in-95 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="border-b border-slate-100 pb-2.5 sm:pb-3 space-y-2.5 sm:space-y-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[17px] sm:text-[19px] font-extrabold text-slate-900 tracking-tight truncate">Select Menu Items</h3>
                    <p className="text-[11.5px] sm:text-[12.5px] text-slate-500 truncate">Select dishes for this meal.</p>
                  </div>

                  {/* Desktop Food Type Toggle + Close Button */}
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:flex flex-col items-end">
                      <span className="text-[11px] font-bold text-slate-500 mb-1">Food Type</span>
                      <div className="inline-flex p-1 bg-slate-100/90 rounded-xl border border-slate-200/80 gap-1">
                        <button
                          type="button"
                          onClick={() => setFoodTypeFilter('all')}
                          className={`px-3 py-1 rounded-lg text-[12px] font-bold transition-all cursor-pointer ${
                            foodTypeFilter === 'all'
                              ? 'bg-[#0866ed] text-white shadow-xs'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                          }`}
                        >
                          All
                        </button>
                        <button
                          type="button"
                          onClick={() => setFoodTypeFilter('veg')}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-bold transition-all cursor-pointer ${
                            foodTypeFilter === 'veg'
                              ? 'bg-[#0866ed] text-white shadow-xs'
                              : 'text-slate-600 hover:text-emerald-700 hover:bg-white/60'
                          }`}
                        >
                          <span>🌿</span>
                          <span>Veg</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setFoodTypeFilter('non-veg')}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-bold transition-all cursor-pointer ${
                            foodTypeFilter === 'non-veg'
                              ? 'bg-[#0866ed] text-white shadow-xs'
                              : 'text-slate-600 hover:text-rose-700 hover:bg-white/60'
                          }`}
                        >
                          <span>🍗</span>
                          <span>Non-Veg</span>
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsMenuModalOpen(false)}
                      className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Mobile Full-Width Segmented Control */}
                <div className="sm:hidden">
                  <div className="grid grid-cols-3 p-1 bg-slate-100/90 rounded-xl border border-slate-200/80 gap-1">
                    <button
                      type="button"
                      onClick={() => setFoodTypeFilter('all')}
                      className={`py-1.5 px-2 rounded-lg text-[12px] font-bold transition-all text-center cursor-pointer ${
                        foodTypeFilter === 'all'
                          ? 'bg-[#0866ed] text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                      }`}
                    >
                      All
                    </button>
                    <button
                      type="button"
                      onClick={() => setFoodTypeFilter('veg')}
                      className={`inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-[12px] font-bold transition-all text-center cursor-pointer ${
                        foodTypeFilter === 'veg'
                          ? 'bg-[#0866ed] text-white shadow-xs'
                          : 'text-slate-600 hover:text-emerald-700 hover:bg-white/60'
                      }`}
                    >
                      <span>🌿</span>
                      <span>Veg</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFoodTypeFilter('non-veg')}
                      className={`inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-[12px] font-bold transition-all text-center cursor-pointer ${
                        foodTypeFilter === 'non-veg'
                          ? 'bg-[#0866ed] text-white shadow-xs'
                          : 'text-slate-600 hover:text-rose-700 hover:bg-white/60'
                      }`}
                    >
                      <span>🍗</span>
                      <span>Non-Veg</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Cuisine Filter Section */}
              <div className="space-y-1.5 sm:space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] sm:text-[13.5px] font-bold text-slate-900">
                    Cuisine <span className="text-slate-400 font-normal text-[11px] sm:text-[12px]">(Select multiple)</span>
                  </span>
                  {selectedCuisines.length > 0 && (
                    <button
                      type="button"
                      onClick={clearAllCuisines}
                      className="text-[11.5px] sm:text-[12.5px] font-bold text-[#0866ed] hover:underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {/* Cuisine Filter Chips */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 max-h-[96px] sm:max-h-[120px] overflow-y-auto pr-1">
                  {primaryCuisineList.map(c => {
                    const isSelected = selectedCuisines.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => toggleCuisineSelection(c.id)}
                        className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-[11.5px] sm:text-[12.5px] font-bold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#0866ed] text-white border-[#0866ed] shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        {isSelected && (
                          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px] sm:text-[10px] text-white font-black">
                            ✓
                          </span>
                        )}
                        <span>{c.icon}</span>
                        <span>{c.name}</span>
                      </button>
                    );
                  })}

                  {showMoreCuisines && secondaryCuisineList.map(c => {
                    const isSelected = selectedCuisines.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => toggleCuisineSelection(c.id)}
                        className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-[11.5px] sm:text-[12.5px] font-bold border transition-all cursor-pointer animate-in fade-in duration-150 ${
                          isSelected
                            ? 'bg-[#0866ed] text-white border-[#0866ed] shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        {isSelected && (
                          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px] sm:text-[10px] text-white font-black">
                            ✓
                          </span>
                        )}
                        <span>{c.icon}</span>
                        <span>{c.name}</span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setShowMoreCuisines(!showMoreCuisines)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-[11.5px] sm:text-[12.5px] font-bold border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
                  >
                    <span>{showMoreCuisines ? '- Less' : '+ More'}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showMoreCuisines ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={menuSearchQuery}
                  onChange={(e) => setMenuSearchQuery(e.target.value)}
                  placeholder="Search menu items..."
                  className="w-full pl-9 pr-8 py-2 sm:py-2.5 bg-slate-50/70 hover:bg-slate-50 focus:bg-white border border-slate-200 rounded-xl text-[13px] sm:text-[13.5px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0866ed] focus:ring-1 focus:ring-[#0866ed] transition-all"
                />
                {menuSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setMenuSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Items List */}
              <div className="space-y-2 sm:space-y-2.5 overflow-y-auto flex-1 min-h-0 pr-1 max-h-[46vh] sm:max-h-[42vh]">
                {filteredMenuItems.length === 0 ? (
                  <div className="text-center py-8 px-4 bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                    <p className="text-[13.5px] font-bold text-slate-700">No dishes found</p>
                    <p className="text-[12px] text-slate-400 mt-0.5">Try searching for something else or clearing cuisine filters.</p>
                    {(selectedCuisines.length > 0 || menuSearchQuery || foodTypeFilter !== 'all') && (
                      <button
                        type="button"
                        onClick={clearAllCuisines}
                        className="mt-3 px-4 py-1.5 rounded-xl bg-[#0866ed] text-white hover:bg-[#0652ba] font-bold text-[12px] transition-colors shadow-xs cursor-pointer"
                      >
                        Reset All Filters
                      </button>
                    )}
                  </div>
                ) : (
                  filteredMenuItems.map(food => {
                    const isChecked = tempSelectedMenu.includes(food.name);
                    return (
                      <div
                        key={food.name}
                        onClick={() => toggleMenuItemSelection(food.name)}
                        className={`flex items-center justify-between gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-2xl border cursor-pointer transition-all ${
                          isChecked 
                            ? 'border-[#0866ed] bg-[#f4f8ff] shadow-2xs ring-1 ring-[#0866ed]/30' 
                            : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/70 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                          <div
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                              isChecked
                                ? 'bg-[#0866ed] border-[#0866ed] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>

                          <img 
                            src={food.image} 
                            alt={food.name} 
                            className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover shadow-2xs shrink-0" 
                          />

                          <div className="min-w-0 flex-1">
                            <div className="font-extrabold text-[13px] sm:text-[14px] text-slate-900 leading-snug truncate">
                              {food.name}
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px] sm:text-[11.5px] text-slate-500 font-medium mt-0.5 truncate">
                              <span className="truncate">{food.cuisine}</span>
                              <span className="text-slate-300 sm:hidden">•</span>
                              <span className="text-slate-600 font-semibold truncate sm:hidden">{food.category}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                          {food.isNonVeg ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-[10.5px] sm:text-[11px] font-extrabold bg-rose-50 text-rose-700 border border-rose-200 whitespace-nowrap">
                              <span>🍗</span>
                              <span>Non-Veg</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-[10.5px] sm:text-[11px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                              <span>🌿</span>
                              <span>Veg</span>
                            </span>
                          )}

                          <span className={`hidden sm:inline-flex px-2.5 py-1 rounded-lg text-[11px] font-extrabold border whitespace-nowrap ${getCategoryBadgeStyle(food.category)}`}>
                            {food.category}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Save Button */}
              <div className="pt-2 border-t border-slate-100 shrink-0">
                <button
                  type="button"
                  onClick={saveMenuModalItems}
                  className="w-full bg-[#0866ed] hover:bg-[#0652ba] text-white py-2.5 sm:py-3 rounded-xl font-extrabold text-[14px] sm:text-[14.5px] shadow-md transition-all cursor-pointer active:scale-[0.99]"
                >
                  Save Menu ({tempSelectedMenu.length} Selected)
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Exit Confirmation Popup Dialog */}
      {showExitConfirm && (
        <div 
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setShowExitConfirm(false)}
        >
          <div 
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-[390px] w-full text-center relative shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top-right close button */}
            <button 
              type="button"
              onClick={() => setShowExitConfirm(false)}
              className="absolute top-4 right-4 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-400 hover:text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Exit badge with door icon and sparkle rays */}
            <div className="relative w-16 h-16 rounded-full bg-[#fee2e2]/60 flex items-center justify-center mx-auto mb-4">
              {/* Sparkle rays at top-right */}
              <svg className="absolute -top-1 right-1 w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="6" y1="14" x2="2" y2="10" />
                <line x1="12" y1="10" x2="14" y2="4" />
                <line x1="16" y1="16" x2="22" y2="13" />
              </svg>
              
              {/* Exit Door + Arrow Icon */}
              <svg 
                className="w-8 h-8 text-[#ef4444]" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </div>

            {/* Heading */}
            <h3 className="text-slate-900 font-extrabold text-[20px] mb-2 tracking-tight">
              Are you sure you want to Exit?
            </h3>

            {/* Description */}
            <p className="text-slate-500 text-[13.5px] leading-relaxed mb-6 font-medium">
              Your booking details may be lost if you exit now.
            </p>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 w-full">
              <a 
                href="tel:+919519808734"
                className="bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold py-3 px-2 rounded-xl flex items-center justify-center gap-1.5 text-[13.5px] shadow-sm transition-all active:scale-95"
              >
                <Phone className="w-4 h-4 fill-white shrink-0" />
                <span>Call Zomocook</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setShowExitConfirm(false);
                  onClose();
                }}
                className="bg-white hover:bg-red-50 text-[#ef4444] border-2 border-[#ef4444] font-bold py-3 px-2 rounded-xl flex items-center justify-center text-[13.5px] transition-all active:scale-95 cursor-pointer"
              >
                Yes Exits
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
