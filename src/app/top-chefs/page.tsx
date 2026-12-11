"use client";

import React, { useState, useMemo, useEffect } from 'react';
import Swal from 'sweetalert2';
import {
  Search,
  SlidersHorizontal,
  X,
  Check,
  MapPin,
  Clock,
  MoreVertical,
  Heart,
  Plus,
  Share2,
  Download,
  Flag,
  Mail,
  ArrowRight,
  ArrowLeftRight,
  Upload,
  CheckCircle2,
  ChefHat
} from 'lucide-react';
import HotelStaffHiringModal from '@/components/modals/HotelStaffHiringModal';
import OtpPhoneField from '@/components/forms/OtpPhoneField';

interface WorkHistoryItem {
  role: string;
  company: string;
  period: string;
  detail: string;
}

interface GalleryItem {
  src: string;
  alt: string;
  label: string;
}

interface ReviewItem {
  by: string;
  rating: string;
  text: string;
}

interface StaffProfile {
  id: string;
  name: string;
  category: 'Chef' | 'Helper' | 'Waiter' | 'Manager';
  role: string;
  state: string;
  city: string;
  salary: number;
  expectedSalary: string;
  experience: number;
  rating: number;
  reviewsCount: number;
  photo: string;
  availability: string;
  availabilityDays: number;
  noticePeriod: string;
  joiningPreference: string;
  lastUpdated: string;
  updatedOrder: number;
  about: string;
  specialities: string[];
  skills: string[];
  workHistory: WorkHistoryItem[];
  education: string;
  languages: string[];
  certifications: string[];
  gallery: GalleryItem[];
  reviews: ReviewItem[];
}

const STAFF_PROFILES: StaffProfile[] = [
  {
    id: 'rahul-sharma',
    name: 'Rahul Sharma',
    category: 'Chef',
    role: 'Executive Chef',
    state: 'Uttar Pradesh',
    city: 'Lucknow',
    salary: 45000,
    expectedSalary: '₹50,000 / month',
    experience: 12,
    rating: 4.8,
    reviewsCount: 32,
    photo: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=420&q=80',
    availability: 'Available in 15 days',
    availabilityDays: 15,
    noticePeriod: '15 Days',
    joiningPreference: 'Full-time',
    lastUpdated: 'Today',
    updatedOrder: 9,
    about: 'Experienced kitchen leader with a focus on consistent food quality, kitchen discipline, menu execution and team supervision.',
    specialities: ['North Indian', 'Multi-cuisine', 'Tandoor', 'Bulk Production'],
    skills: ['Menu Planning', 'Kitchen Operations', 'Food Costing', 'Team Leadership', 'Hygiene & SOPs'],
    workHistory: [
      { role: 'Executive Chef', company: 'Premium Hotel Kitchen', period: '2021 – Present', detail: 'Leads daily kitchen operations, menu execution and a multi-section team.' },
      { role: 'Sous Chef', company: 'Business Hotel', period: '2017 – 2021', detail: 'Managed service operations, inventory checks and quality standards.' }
    ],
    education: 'Diploma in Hotel Management · Culinary Arts',
    languages: ['Hindi', 'English'],
    certifications: ['Food Safety & Hygiene', 'Kitchen Operations'],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85', alt: 'Chef working in a professional kitchen', label: 'Kitchen Operations' },
      { src: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', alt: 'Prepared food presentation', label: 'Food Presentation' },
      { src: 'https://images.unsplash.com/photo-1556909190-eccf4a8bf4a6?auto=format&fit=crop&w=900&q=85', alt: 'Professional chef at work', label: 'Chef at Work' }
    ],
    reviews: [
      { by: 'Hotel Operations Team', rating: '★★★★★', text: 'Strong kitchen management and consistent food quality.' },
      { by: 'Previous Employer', rating: '★★★★★', text: 'Reliable, organised and capable of handling a busy kitchen.' }
    ]
  },
  {
    id: 'priya-verma',
    name: 'Priya Verma',
    category: 'Chef',
    role: 'Continental Chef',
    state: 'Delhi',
    city: 'New Delhi',
    salary: 35000,
    expectedSalary: '₹40,000 / month',
    experience: 7,
    rating: 4.9,
    reviewsCount: 21,
    photo: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=420&q=80',
    availability: 'Available immediately',
    availabilityDays: 0,
    noticePeriod: 'Immediate',
    joiningPreference: 'Full-time',
    lastUpdated: 'Yesterday',
    updatedOrder: 8,
    about: 'Continental cuisine professional experienced in organised kitchen production, presentation, recipe consistency and service coordination.',
    specialities: ['Continental', 'Italian', 'European Cuisine', 'Bakery Basics'],
    skills: ['Sauce Preparation', 'Plating', 'Recipe Standardisation', 'Food Safety', 'Kitchen Coordination'],
    workHistory: [
      { role: 'Continental Chef', company: 'Restaurant Kitchen', period: '2022 – Present', detail: 'Handles continental section, mise en place and service quality.' },
      { role: 'Commis Chef', company: 'Hotel Kitchen', period: '2019 – 2022', detail: 'Supported production, preparation and daily kitchen setup.' }
    ],
    education: 'Diploma in Culinary Arts',
    languages: ['Hindi', 'English'],
    certifications: ['Food Safety & Hygiene'],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1556909190-eccf4a8bf4a6?auto=format&fit=crop&w=900&q=85', alt: 'Chef preparing food', label: 'Kitchen Work' },
      { src: 'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=900&q=85', alt: 'Prepared plated meal', label: 'Dish Presentation' }
    ],
    reviews: [{ by: 'Restaurant Manager', rating: '★★★★★', text: 'Good presentation, discipline and section management.' }]
  },
  {
    id: 'amit-singh',
    name: 'Amit Singh',
    category: 'Chef',
    role: 'Chinese Chef',
    state: 'Uttar Pradesh',
    city: 'Noida',
    salary: 28000,
    expectedSalary: '₹32,000 / month',
    experience: 5,
    rating: 4.6,
    reviewsCount: 18,
    photo: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=420&q=80',
    availability: 'Available in 7 days',
    availabilityDays: 7,
    noticePeriod: '7 Days',
    joiningPreference: 'Full-time',
    lastUpdated: '2 days ago',
    updatedOrder: 7,
    about: 'Chinese cuisine specialist with experience in wok cooking, preparation planning and fast-paced restaurant service.',
    specialities: ['Chinese', 'Indo-Chinese', 'Wok Cooking', 'Asian Starters'],
    skills: ['Wok Handling', 'Sauces', 'Mise en Place', 'Live Counter', 'Kitchen Hygiene'],
    workHistory: [
      { role: 'Chinese Chef', company: 'Multi-cuisine Restaurant', period: '2021 – Present', detail: 'Manages Chinese section preparation and live service.' },
      { role: 'Commi 1', company: 'Casual Dining Restaurant', period: '2019 – 2021', detail: 'Prepared sauces, starters and main-course dishes.' }
    ],
    education: 'Hotel Management – Culinary Operations',
    languages: ['Hindi', 'English'],
    certifications: ['Food Safety Basics'],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=900&q=85', alt: 'Asian food preparation', label: 'Asian Cuisine' },
      { src: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=85', alt: 'Chinese meal presentation', label: 'Dish Presentation' }
    ],
    reviews: [{ by: 'Kitchen Supervisor', rating: '★★★★★', text: 'Fast during service and consistent with preparation.' }]
  },
  {
    id: 'vikram-patel',
    name: 'Vikram Patel',
    category: 'Chef',
    role: 'Head Chef',
    state: 'Maharashtra',
    city: 'Mumbai',
    salary: 62000,
    expectedSalary: '₹70,000 / month',
    experience: 15,
    rating: 4.9,
    reviewsCount: 46,
    photo: 'https://images.unsplash.com/photo-1556909190-eccf4a8bf4a6?auto=format&fit=crop&w=420&q=80',
    availability: 'Available in 30 days',
    availabilityDays: 30,
    noticePeriod: '30 Days',
    joiningPreference: 'Full-time / Contract',
    lastUpdated: '3 days ago',
    updatedOrder: 6,
    about: 'Senior kitchen professional with experience supervising teams, planning menus and maintaining quality across high-volume operations.',
    specialities: ['Indian Cuisine', 'North Indian', 'Regional Menus', 'Banquet Operations'],
    skills: ['Kitchen Leadership', 'Menu Costing', 'Vendor Coordination', 'Staff Training', 'Quality Control'],
    workHistory: [
      { role: 'Head Chef', company: 'Hotel & Banquet Kitchen', period: '2018 – Present', detail: 'Oversees kitchen planning, production, staff scheduling and service standards.' },
      { role: 'Executive Sous Chef', company: 'Hotel Kitchen', period: '2012 – 2018', detail: 'Supervised kitchen sections and supported menu development.' }
    ],
    education: 'Advanced Diploma in Hotel Management',
    languages: ['Hindi', 'English', 'Gujarati'],
    certifications: ['Food Safety & Hygiene', 'Kitchen Leadership'],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=85', alt: 'Senior chef portrait in kitchen', label: 'Professional Profile' },
      { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85', alt: 'Kitchen team work', label: 'Kitchen Operations' }
    ],
    reviews: [
      { by: 'Hotel General Manager', rating: '★★★★★', text: 'Experienced leader with strong operational understanding.' },
      { by: 'Former Colleague', rating: '★★★★★', text: 'Good at training and guiding kitchen teams.' }
    ]
  },
  {
    id: 'sanjay-kumar',
    name: 'Sanjay Kumar',
    category: 'Chef',
    role: 'Indian Chef',
    state: 'Karnataka',
    city: 'Bengaluru',
    salary: 32000,
    expectedSalary: '₹36,000 / month',
    experience: 8,
    rating: 4.5,
    reviewsCount: 25,
    photo: 'https://images.unsplash.com/photo-1595257841889-eca2678454e2?auto=format&fit=crop&w=420&q=80',
    availability: 'Available immediately',
    availabilityDays: 0,
    noticePeriod: 'Immediate',
    joiningPreference: 'Full-time',
    lastUpdated: 'Yesterday',
    updatedOrder: 8,
    about: 'Indian cuisine chef experienced in daily kitchen preparation, regional dishes and maintaining taste consistency.',
    specialities: ['Indian Cuisine', 'North Indian', 'South Indian', 'Vegetarian Menus'],
    skills: ['Gravies', 'Tandoor Basics', 'Bulk Cooking', 'Food Preparation', 'Kitchen Hygiene'],
    workHistory: [
      { role: 'Indian Chef', company: 'Family Restaurant', period: '2021 – Present', detail: 'Prepares Indian menu items and manages daily mise en place.' },
      { role: 'Commi 1', company: 'Hotel Kitchen', period: '2018 – 2021', detail: 'Supported Indian section production and buffet service.' }
    ],
    education: 'Certificate in Food Production',
    languages: ['Hindi', 'Kannada', 'English'],
    certifications: ['Food Safety Basics'],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', alt: 'Indian meal presentation', label: 'Indian Cuisine' },
      { src: 'https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=900&q=85', alt: 'Indian food preparation', label: 'Food Preparation' }
    ],
    reviews: [{ by: 'Restaurant Owner', rating: '★★★★☆', text: 'Good Indian food preparation and dependable service.' }]
  },
  {
    id: 'mohit-joshi',
    name: 'Mohit Joshi',
    category: 'Chef',
    role: 'Sous Chef',
    state: 'Rajasthan',
    city: 'Jaipur',
    salary: 24000,
    expectedSalary: '₹28,000 / month',
    experience: 3,
    rating: 4.3,
    reviewsCount: 11,
    photo: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=420&q=80',
    availability: 'Available in 10 days',
    availabilityDays: 10,
    noticePeriod: '10 Days',
    joiningPreference: 'Full-time',
    lastUpdated: '4 days ago',
    updatedOrder: 5,
    about: 'Sous chef with hands-on experience supporting kitchen leadership, coordinating sections and maintaining service readiness.',
    specialities: ['Indian Cuisine', 'Multi-cuisine', 'Kitchen Prep'],
    skills: ['Section Coordination', 'Mise en Place', 'Stock Rotation', 'Food Safety', 'Team Support'],
    workHistory: [
      { role: 'Sous Chef', company: 'Restaurant Kitchen', period: '2023 – Present', detail: 'Coordinates kitchen preparation and supports service execution.' },
      { role: 'Commi 1', company: 'Casual Dining Restaurant', period: '2021 – 2023', detail: 'Handled assigned section and preparation tasks.' }
    ],
    education: 'Diploma in Hotel Operations',
    languages: ['Hindi', 'English'],
    certifications: ['Food Safety & Hygiene'],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85', alt: 'Chef preparing in kitchen', label: 'Kitchen Work' }
    ],
    reviews: [{ by: 'Previous Supervisor', rating: '★★★★☆', text: 'Helpful team member with good preparation skills.' }]
  },
  {
    id: 'neha-gupta',
    name: 'Neha Gupta',
    category: 'Helper',
    role: 'Kitchen Helper',
    state: 'Uttar Pradesh',
    city: 'Lucknow',
    salary: 16000,
    expectedSalary: '₹18,000 / month',
    experience: 4,
    rating: 4.6,
    reviewsCount: 14,
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=420&q=80',
    availability: 'Available immediately',
    availabilityDays: 0,
    noticePeriod: 'Immediate',
    joiningPreference: 'Full-time',
    lastUpdated: 'Today',
    updatedOrder: 9,
    about: 'Kitchen support professional experienced in food preparation, cleaning routines, dishwashing coordination and maintaining a hygienic workspace.',
    specialities: ['Food Preparation', 'Kitchen Cleaning', 'Dishwashing', 'Store Assistance'],
    skills: ['Vegetable Cutting', 'Mise en Place', 'Hygiene Standards', 'Waste Segregation', 'Kitchen Support'],
    workHistory: [
      { role: 'Kitchen Helper', company: 'Hotel Kitchen', period: '2022 – Present', detail: 'Supports daily preparation, kitchen cleaning and stock movement.' }
    ],
    education: 'Basic hospitality and kitchen hygiene training',
    languages: ['Hindi'],
    certifications: ['Kitchen Hygiene Basics'],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85', alt: 'Kitchen preparation workspace', label: 'Kitchen Preparation' }
    ],
    reviews: [{ by: 'Kitchen Supervisor', rating: '★★★★★', text: 'Punctual, organised and careful about kitchen cleanliness.' }]
  },
  {
    id: 'rakesh-yadav',
    name: 'Rakesh Yadav',
    category: 'Waiter',
    role: 'Senior Waiter',
    state: 'Uttar Pradesh',
    city: 'Noida',
    salary: 18000,
    expectedSalary: '₹20,000 / month',
    experience: 6,
    rating: 4.7,
    reviewsCount: 19,
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=420&q=80',
    availability: 'Available in 7 days',
    availabilityDays: 7,
    noticePeriod: '7 Days',
    joiningPreference: 'Full-time',
    lastUpdated: '2 days ago',
    updatedOrder: 8,
    about: 'Guest-service professional with restaurant and banquet experience, focused on attentive table service and smooth guest handling.',
    specialities: ['Restaurant Service', 'Banquets', 'Fine Dining', 'Guest Handling'],
    skills: ['Table Setup', 'Order Taking', 'POS Basics', 'Food Service', 'Guest Relations'],
    workHistory: [
      { role: 'Senior Waiter', company: 'Business Hotel', period: '2020 – Present', detail: 'Handles section service, guest requests and banquet support.' }
    ],
    education: 'Hospitality service training',
    languages: ['Hindi', 'English'],
    certifications: ['Food Service & Hygiene'],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85', alt: 'Restaurant service setting', label: 'Restaurant Service' },
      { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85', alt: 'Fine dining setup', label: 'Fine Dining' }
    ],
    reviews: [{ by: 'Restaurant Manager', rating: '★★★★★', text: 'Polite with guests and dependable during busy service.' }]
  },
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    category: 'Manager',
    role: 'Restaurant Manager',
    state: 'Delhi',
    city: 'New Delhi',
    salary: 42000,
    expectedSalary: '₹48,000 / month',
    experience: 9,
    rating: 4.8,
    reviewsCount: 27,
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=420&q=80',
    availability: 'Available in 30 days',
    availabilityDays: 30,
    noticePeriod: '30 Days',
    joiningPreference: 'Full-time',
    lastUpdated: 'Yesterday',
    updatedOrder: 7,
    about: 'Restaurant operations professional with experience in team supervision, customer experience, inventory control and daily business operations.',
    specialities: ['Restaurant Operations', 'Team Management', 'Inventory', 'Customer Experience'],
    skills: ['Staff Scheduling', 'Cost Control', 'Vendor Coordination', 'Guest Recovery', 'Sales Reporting'],
    workHistory: [
      { role: 'Restaurant Manager', company: 'Multi-cuisine Restaurant', period: '2019 – Present', detail: 'Oversees daily operations, staffing, service standards and inventory.' }
    ],
    education: 'Diploma in Hotel Management',
    languages: ['Hindi', 'English'],
    certifications: ['Hospitality Operations'],
    gallery: [
      { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85', alt: 'Restaurant team and dining space', label: 'Restaurant Operations' }
    ],
    reviews: [{ by: 'Area Operations Manager', rating: '★★★★★', text: 'Responsible operator with strong team coordination.' }]
  }
];

const ROLE_OPTIONS = [
  'Executive Chef', 'Head Chef', 'Sous Chef', 'CDP', 'DCDP', 'Commi 1',
  'Indian Chef', 'Chinese Chef', 'Continental Chef', 'Kitchen Helper',
  'Senior Waiter', 'Restaurant Manager'
];

const EXP_RANGES = ['0-2', '3-5', '6-8', '9-12', '13+'];

const REPORT_ISSUES = [
  'Fake or misleading profile information',
  'Incorrect experience or work history',
  'Incorrect salary or job details',
  'Fake identity or suspicious documents',
  'Fraud, scam or payment request',
  'Inappropriate behaviour or misconduct',
  'Harassment or abusive communication',
  'Profile is duplicate or impersonating someone',
  'Chef is no longer available',
  'Other issue'
];

export default function TopChefsPage() {
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('');
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [stateFilter, setStateFilter] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [maxSalary, setMaxSalary] = useState(100000);
  const [selectedExp, setSelectedExp] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('recommended');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Interactions
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState('');

  // Modals
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [fullProfile, setFullProfile] = useState<StaffProfile | null>(null);
  const [galleryZoom, setGalleryZoom] = useState<GalleryItem | null>(null);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  // Enquiry Modal
  const [enquiryTarget, setEnquiryTarget] = useState<StaffProfile | null>(null);
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryMobile, setEnquiryMobile] = useState('');
  const [enquiryRequirement, setEnquiryRequirement] = useState('');
  const [enquirySubmitting, setEnquirySubmitting] = useState(false);

  // Report Flow Modals
  const [reportTarget, setReportTarget] = useState<StaffProfile | null>(null);
  const [reportStep, setReportStep] = useState<'none' | 'auth' | 'form' | 'success'>('none');
  const [reporterName, setReporterName] = useState('');
  const [reporterMobile, setReporterMobile] = useState('');
  const [reporterVerified, setReporterVerified] = useState(false);
  const [reportIssue, setReportIssue] = useState('');
  const [reportNotes, setReportNotes] = useState('');
  const [reportFiles, setReportFiles] = useState<File[]>([]);
  const [reportRefCode, setReportRefCode] = useState('');
  const [reportSubmitting, setReportSubmitting] = useState(false);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2600);
  };

  useEffect(() => {
    const closeMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-card-menu]')) return;
      setOpenMenuId(null);
    };
    document.addEventListener('click', closeMenu);
    return () => document.removeEventListener('click', closeMenu);
  }, []);

  const filteredProfiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = STAFF_PROFILES.filter((p) => {
      const text = [p.name, p.role, p.category, p.state, p.city, ...p.specialities, p.workHistory[0]?.company || ''].join(' ').toLowerCase();
      if (q && !text.includes(q)) return false;
      if (categoryFilter && p.category !== categoryFilter) return false;
      if (availabilityFilter) {
        if (availabilityFilter === 'immediate' && p.availabilityDays !== 0) return false;
        if (availabilityFilter !== 'immediate' && p.availabilityDays > Number(availabilityFilter)) return false;
      }
      if (selectedRoles.length > 0 && !selectedRoles.includes(p.role)) return false;
      if (stateFilter && p.state !== stateFilter) return false;
      if (cityFilter && p.city !== cityFilter) return false;
      if (p.salary > maxSalary) return false;
      if (selectedExp.length > 0) {
        const expOk = selectedExp.some((r) => {
          if (r === '0-2') return p.experience >= 0 && p.experience <= 2;
          if (r === '3-5') return p.experience >= 3 && p.experience <= 5;
          if (r === '6-8') return p.experience >= 6 && p.experience <= 8;
          if (r === '9-12') return p.experience >= 9 && p.experience <= 12;
          if (r === '13+') return p.experience >= 13;
          return true;
        });
        if (!expOk) return false;
      }
      if (p.rating < minRating) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'salary-low') sorted.sort((a, b) => a.salary - b.salary);
    else if (sortBy === 'salary-high') sorted.sort((a, b) => b.salary - a.salary);
    else if (sortBy === 'experience-high') sorted.sort((a, b) => b.experience - a.experience);
    else if (sortBy === 'rating-high') sorted.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'availability') sorted.sort((a, b) => a.availabilityDays - b.availabilityDays);
    else if (sortBy === 'updated') sorted.sort((a, b) => b.updatedOrder - a.updatedOrder);
    return sorted;
  }, [searchQuery, categoryFilter, availabilityFilter, selectedRoles, stateFilter, cityFilter, maxSalary, selectedExp, minRating, sortBy]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setCategoryFilter('');
    setAvailabilityFilter('');
    setSelectedRoles([]);
    setStateFilter('');
    setCityFilter('');
    setMaxSalary(100000);
    setSelectedExp([]);
    setMinRating(0);
    setSortBy('recommended');
  };

  const toggleShortlist = (id: string) => {
    setShortlistedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) {
        showToast('You can compare a maximum of 3 profiles.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const shareProfile = async (p: StaffProfile) => {
    const url = typeof window !== 'undefined' ? `${window.location.href.split('#')[0]}#profile-${p.id}` : '';
    try {
      if (navigator.share) {
        await navigator.share({ title: `${p.name} | Zomocook`, text: `View ${p.role} profile on Zomocook.`, url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        showToast('Profile link copied to clipboard.');
      }
    } catch {
      showToast('Unable to share on this device.');
    }
  };

  const downloadResumePdf = (p: StaffProfile) => {
    const ascii = (v: string) =>
      String(v ?? '')
        .replace(/₹/g, 'Rs. ')
        .replace(/[–—•·]/g, '-')
        .replace(/[^\x20-\x7E]/g, '');
    const esc = (v: string) => ascii(v).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    const lines: { text: string; size: number; bold?: boolean }[] = [
      { text: 'ZOMOCOOK - PROFESSIONAL STAFF RESUME', size: 10, bold: true },
      { text: p.name, size: 18, bold: true },
      { text: `${p.role} | ${p.category}`, size: 12, bold: true },
      { text: `Location: ${p.city}, ${p.state}`, size: 10 },
      { text: `Experience: ${p.experience} Years | Rating: ${p.rating}/5 (${p.reviewsCount} Reviews)`, size: 10 },
      { text: `Current Salary: Rs. ${p.salary.toLocaleString('en-IN')}/month | Expected: ${p.expectedSalary}`, size: 10 },
      { text: `Availability: ${p.availability} | Notice: ${p.noticePeriod}`, size: 10 },
      { text: 'SUMMARY', size: 12, bold: true },
      { text: p.about, size: 9 },
      { text: 'SPECIALITIES', size: 12, bold: true },
      { text: p.specialities.join(', '), size: 9 },
      { text: 'SKILLS', size: 12, bold: true },
      { text: p.skills.join(', '), size: 9 },
      { text: 'WORK HISTORY', size: 12, bold: true },
      ...p.workHistory.map((w) => ({ text: `${w.role} at ${w.company} (${w.period}) - ${w.detail}`, size: 9 })),
      { text: `Education: ${p.education}`, size: 9 },
      { text: `Languages: ${p.languages.join(', ')}`, size: 9 }
    ];

    let y = 790;
    const cmds = lines.map((l) => {
      const cmd = `BT /${l.bold ? 'F2' : 'F1'} ${l.size} Tf 48 ${y} Td (${esc(l.text.slice(0, 95))}) Tj ET`;
      y -= l.size + 8;
      return cmd;
    });
    const stream = cmds.join('\n');
    const objs = [
      '',
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [5 0 R] /Count 1 >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents 6 0 R >>',
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
    ];
    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    for (let i = 1; i < objs.length; i++) {
      offsets[i] = pdf.length;
      pdf += `${i} 0 obj\n${objs[i]}\nendobj\n`;
    }
    const xref = pdf.length;
    pdf += `xref\n0 ${objs.length}\n0000000000 65535 f \n`;
    for (let i = 1; i < objs.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;

    const blob = new Blob([pdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${p.id}-zomocook-resume.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast('Resume PDF downloaded.');
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryTarget || enquiryName.trim().length < 2 || !/^[6-9]\d{9}$/.test(enquiryMobile.trim())) {
      showToast('Please enter your name and valid 10-digit mobile number.');
      return;
    }
    setEnquirySubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: enquiryName.trim(),
          phone: enquiryMobile.trim(),
          sourceType: `Top Chefs Enquiry: ${enquiryTarget.name} (${enquiryTarget.role})`,
          message: enquiryRequirement.trim() || `Interested in hiring ${enquiryTarget.name} (${enquiryTarget.role}, ${enquiryTarget.city})`,
          sourceUrl: typeof window !== 'undefined' ? window.location.href : ''
        })
      });
      const data = await res.json();
      if (data.success) {
        const submittedName = enquiryName.trim();
        const targetName = enquiryTarget.name;
        setEnquiryTarget(null);
        setEnquiryName('');
        setEnquiryMobile('');
        setEnquiryRequirement('');
        Swal.fire({
          icon: 'success',
          title: 'Profile Enquiry Submitted!',
          text: `Thank you ${submittedName}. Our team will coordinate with ${targetName} and contact you shortly.`,
          confirmButtonColor: '#2563eb'
        });
      } else {
        showToast(data.message || 'Failed to submit enquiry.');
      }
    } catch {
      showToast('Network error. Please try again.');
    } finally {
      setEnquirySubmitting(false);
    }
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTarget || !reportIssue) {
      showToast('Please select a report issue.');
      return;
    }
    setReportSubmitting(true);
    try {
      const refCode = 'ZC-RPT-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: reporterName.trim(),
          phone: reporterMobile.trim(),
          sourceType: `Profile Report (${refCode}): ${reportTarget.name} (${reportTarget.role})`,
          queryCategory: reportIssue,
          notes: `${reportNotes.trim()}${reportFiles.length ? ` | Attachments: ${reportFiles.map(f => f.name).join(', ')}` : ''}`,
          sourceUrl: typeof window !== 'undefined' ? window.location.href : ''
        })
      });
      setReportRefCode(refCode);
      setReportStep('success');
      Swal.fire({
        icon: 'success',
        title: 'Profile Report Submitted!',
        text: `Your report (${refCode}) has been received. Our trust & safety team will review it shortly.`,
        confirmButtonColor: '#2563eb'
      });
    } catch {
      showToast('Could not submit report. Please try again.');
    } finally {
      setReportSubmitting(false);
    }
  };

  const compareProfiles = STAFF_PROFILES.filter((p) => compareIds.includes(p.id));

  const filterSidebarContent = (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#e92226]" />
          Filter Staff
        </h3>
        <button type="button" onClick={clearAllFilters} className="text-[11px] font-extrabold text-[#e92226] cursor-pointer">
          Clear All
        </button>
      </div>

      {/* Category */}
      <div className="pb-3 border-b border-slate-100">
        <h4 className="text-xs font-extrabold text-slate-800 mb-2">Staff Category</h4>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:border-[#0d4388]"
        >
          <option value="">All Staff Categories</option>
          <option value="Chef">Chef</option>
          <option value="Helper">Helper</option>
          <option value="Waiter">Waiter</option>
          <option value="Manager">Manager</option>
        </select>
      </div>

      {/* Availability */}
      <div className="pb-3 border-b border-slate-100">
        <h4 className="text-xs font-extrabold text-slate-800 mb-2">Availability</h4>
        <select
          value={availabilityFilter}
          onChange={(e) => setAvailabilityFilter(e.target.value)}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:border-[#0d4388]"
        >
          <option value="">Any Availability</option>
          <option value="immediate">Available Immediately</option>
          <option value="7">Within 7 Days</option>
          <option value="15">Within 15 Days</option>
          <option value="30">Within 30 Days</option>
        </select>
      </div>

      {/* Position / Role */}
      <div className="pb-3 border-b border-slate-100">
        <h4 className="text-xs font-extrabold text-slate-800 mb-2">Position / Role</h4>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {ROLE_OPTIONS.map((role) => (
            <label key={role} className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedRoles.includes(role)}
                onChange={() =>
                  setSelectedRoles((prev) =>
                    prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
                  )
                }
                className="accent-[#e92226] w-3.5 h-3.5"
              />
              <span>{role}</span>
            </label>
          ))}
        </div>
      </div>

      {/* State & City */}
      <div className="pb-3 border-b border-slate-100 space-y-3">
        <div>
          <h4 className="text-xs font-extrabold text-slate-800 mb-1.5">State</h4>
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 bg-white"
          >
            <option value="">All States</option>
            <option>Uttar Pradesh</option>
            <option>Delhi</option>
            <option>Maharashtra</option>
            <option>Karnataka</option>
            <option>Rajasthan</option>
          </select>
        </div>

        <div>
          <h4 className="text-xs font-extrabold text-slate-800 mb-1.5">City</h4>
          <select
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 bg-white"
          >
            <option value="">All Cities</option>
            <option>Lucknow</option>
            <option>Noida</option>
            <option>New Delhi</option>
            <option>Mumbai</option>
            <option>Bengaluru</option>
            <option>Jaipur</option>
          </select>
        </div>
      </div>

      {/* Salary */}
      <div className="pb-3 border-b border-slate-100">
        <h4 className="text-xs font-extrabold text-slate-800 mb-2">Current Monthly Salary</h4>
        <input
          type="range"
          min={10000}
          max={100000}
          step={5000}
          value={maxSalary}
          onChange={(e) => setMaxSalary(Number(e.target.value))}
          className="w-full accent-[#e92226] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-500 mt-1">
          <span>₹10,000</span>
          <strong className="text-slate-800">Up to ₹{maxSalary.toLocaleString('en-IN')}</strong>
        </div>
      </div>

      {/* Experience */}
      <div className="pb-3 border-b border-slate-100">
        <h4 className="text-xs font-extrabold text-slate-800 mb-2">Experience</h4>
        <div className="space-y-1.5">
          {EXP_RANGES.map((range) => (
            <label key={range} className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedExp.includes(range)}
                onChange={() =>
                  setSelectedExp((prev) =>
                    prev.includes(range) ? prev.filter((x) => x !== range) : [...prev, range]
                  )
                }
                className="accent-[#e92226] w-3.5 h-3.5"
              />
              <span>{range} Years</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="text-xs font-extrabold text-slate-800 mb-2">Minimum Review</h4>
        <select
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 bg-white"
        >
          <option value={0}>All Ratings</option>
          <option value={3}>3.0+ Stars</option>
          <option value={4}>4.0+ Stars</option>
          <option value={4.5}>4.5+ Stars</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#17243b]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden text-white pt-[145px] pb-12 lg:pt-[150px] lg:pb-14 bg-gradient-to-br from-[#0b3e7e] via-[#092e63] to-[#071e43]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/10 text-[#dbe8ff] text-[11px] font-extrabold tracking-widest uppercase mb-5">
                <span className="w-2 h-2 rounded-full bg-[#ffb63f]" />
                Zomocook &bull; Your Hospitality Staffing Partner
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black leading-[1.06] tracking-tight uppercase mb-3">
                DISCOVER <span className="text-[#ffd84f]">TOP</span>
                <br />
                <span className="text-[#ff9eb9]">HOSPITALITY STAFF</span>
              </h1>

              <div className="inline-block bg-[#ffd84f] text-[#122849] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold mb-4">
                Your Kitchen. Your Chef. Your Choice.
              </div>

              <p className="text-[#dce8f7] text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                Explore experienced chefs and hospitality professionals across India. Find chefs, helpers, waiters and managers by role, location, experience, availability and salary.
              </p>

              <label className="block text-xs sm:text-sm font-extrabold mb-2" htmlFor="topSearch">
                Search Our Staff Directory
              </label>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  document.getElementById('chefDirectory')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center bg-white rounded-xl p-1.5 shadow-xl max-w-xl"
              >
                <Search className="w-5 h-5 text-slate-500 ml-2.5 shrink-0" />
                <input
                  id="topSearch"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chef, helper, waiter, manager, position or city..."
                  className="flex-1 min-w-0 px-3 py-2.5 text-xs sm:text-sm text-slate-900 bg-transparent focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 sm:px-5 py-2.5 rounded-lg bg-[#ff6735] hover:bg-[#f45128] text-white text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap"
                >
                  Search ➜
                </button>
              </form>

              <div className="flex flex-wrap gap-3 mt-5">
                <a
                  href="#chefDirectory"
                  className="px-5 py-3 rounded-xl bg-white text-[#122849] text-xs sm:text-sm font-extrabold shadow hover:-translate-y-0.5 transition-transform"
                >
                  ♨ Explore Top Chefs
                </a>
                <button
                  type="button"
                  onClick={() => setIsHireModalOpen(true)}
                  className="px-5 py-3 rounded-xl bg-[#ff3d42] hover:bg-[#e12b30] text-white text-xs sm:text-sm font-extrabold shadow-lg cursor-pointer hover:-translate-y-0.5 transition-transform"
                >
                  ♟ Hire Staff Now
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex items-center justify-center min-h-[300px]">
              <div className="w-[260px] sm:w-[330px] h-[290px] sm:h-[360px] rounded-t-[190px] rounded-b-[28px] overflow-hidden relative shadow-2xl">
                <img
                  src="/chef-occasion.jpg"
                  alt="Chef at work"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041a3a]/70 via-transparent to-transparent" />
              </div>

              <div className="absolute top-8 left-0 sm:-left-2 bg-white text-slate-900 rounded-2xl px-4 py-3 text-center shadow-xl">
                <strong className="block text-[#ff4b50] text-xl font-black">50,000+</strong>
                <span className="text-[10px] font-bold text-slate-600">Hospitality Professionals</span>
              </div>

              <div className="absolute right-0 sm:-right-2 top-36 bg-white text-slate-900 rounded-2xl px-4 py-3 text-center shadow-xl">
                <strong className="block text-[#ff4b50] text-xl font-black">15,500+</strong>
                <span className="text-[10px] font-bold text-slate-600 leading-tight block">
                  Hotel Partners
                  <br />
                  Across India
                </span>
              </div>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[230px] bg-white text-slate-900 rounded-xl px-3.5 py-2.5 text-center text-[11px] font-extrabold shadow-xl">
                Trusted Chef &amp; Hospitality Staffing Platform
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTORY SECTION */}
      <section id="chefDirectory" className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[#e92226] uppercase text-[11px] tracking-widest font-black mb-1">
                Explore our talent network
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#132847] tracking-tight">
                Find Your Perfect Hospitality Professional
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                Browse chef, helper, waiter and manager profiles. Compare and shortlist the right professional for your requirement.
              </p>
            </div>
            <div className="text-xs font-semibold text-slate-500">
              A growing network of hospitality professionals
            </div>
          </div>

          <div className="grid lg:grid-cols-[270px_minmax(0,1fr)] gap-6 items-start">
            {/* Desktop Filter Sidebar */}
            <aside className="hidden lg:block bg-white border border-slate-200/80 rounded-2xl shadow-sm p-5 sticky top-28">
              {filterSidebarContent}
            </aside>

            {/* Mobile Filter Drawer */}
            {mobileFilterOpen && (
              <div className="fixed inset-0 z-50 lg:hidden flex">
                <div className="fixed inset-0 bg-slate-950/50" onClick={() => setMobileFilterOpen(false)} />
                <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-5 shadow-2xl">
                  <div className="flex justify-end mb-2">
                    <button type="button" onClick={() => setMobileFilterOpen(false)} className="p-1 text-slate-500">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  {filterSidebarContent}
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(false)}
                    className="w-full mt-4 py-2.5 rounded-xl bg-[#e92226] text-white text-xs font-extrabold"
                  >
                    Show Matching Staff ({filteredProfiles.length})
                  </button>
                </div>
              </div>
            )}

            {/* Results Column */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="text-xs text-slate-500 font-medium">
                  Showing <strong className="text-slate-900">{filteredProfiles.length}</strong> staff profiles
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(true)}
                    className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
                  </button>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none"
                  >
                    <option value="recommended">Sort: Recommended</option>
                    <option value="salary-low">Salary: Low to High</option>
                    <option value="salary-high">Salary: High to Low</option>
                    <option value="experience-high">Experience: High to Low</option>
                    <option value="rating-high">Highest Rated</option>
                    <option value="availability">Available Immediately</option>
                    <option value="updated">Recently Updated</option>
                  </select>
                </div>
              </div>

              {filteredProfiles.length === 0 ? (
                <div className="text-center py-14 px-6 bg-white border border-dashed border-slate-300 rounded-2xl text-slate-500">
                  <strong className="block text-slate-900 text-base mb-1">No staff found</strong>
                  <p className="text-xs mb-3">Try changing or clearing your filters to see more profiles.</p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-4 py-2 rounded-xl bg-[#0d4388] text-white text-xs font-bold"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredProfiles.map((p) => {
                    const isSaved = shortlistedIds.includes(p.id);
                    const isCompared = compareIds.includes(p.id);
                    const isMenuOpen = openMenuId === p.id;
                    return (
                      <article
                        key={p.id}
                        className={`relative bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all grid grid-cols-1 sm:grid-cols-[120px_minmax(0,1fr)_150px] gap-4 items-center ${isMenuOpen ? 'z-30' : ''}`}
                      >
                        <img
                          src={p.photo}
                          alt={p.name}
                          onClick={() => setFullProfile(p)}
                          className="w-24 h-28 sm:w-[120px] sm:h-[138px] rounded-xl object-cover cursor-pointer bg-slate-100"
                        />

                        <div className="min-w-0">
                          <div className="flex items-center flex-wrap gap-2 mb-0.5">
                            <button
                              type="button"
                              onClick={() => setFullProfile(p)}
                              className="text-base font-extrabold text-[#172946] hover:text-[#0d4388] cursor-pointer text-left"
                            >
                              {p.name}
                            </button>
                            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 rounded-full px-2 py-0.5 text-[10px] font-extrabold">
                              ✓ Verified
                            </span>
                          </div>
                          <p className="text-xs font-bold text-[#e92226] mb-2.5">{p.role}</p>

                          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] text-slate-600">
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span><strong>State:</strong> {p.state}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span><strong>City:</strong> {p.city}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span><strong>Exp:</strong> {p.experience} Years</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-900">₹{p.salary.toLocaleString('en-IN')} / mo</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 mt-2 text-xs">
                            <span className="text-amber-500">★★★★★</span>
                            <span className="font-bold text-slate-700">{p.rating.toFixed(1)} / 5</span>
                            <span className="text-slate-400">({p.reviewsCount} Reviews)</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                p.availabilityDays === 0
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-amber-50 text-amber-800'
                              }`}
                            >
                              • {p.availability}
                            </span>
                            {p.specialities.slice(0, 3).map((sp) => (
                              <span key={sp} className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold">
                                {sp}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions + Three-Dot Menu */}
                        <div className="relative flex sm:flex-col justify-between sm:items-end gap-2 self-stretch">
                          <div className="relative self-end" data-card-menu>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenMenuId(isMenuOpen ? null : p.id);
                              }}
                              className="p-1.5 rounded-lg hover:bg-slate-100 text-[#082d61] cursor-pointer"
                              aria-label="More options"
                            >
                              <MoreVertical className="w-5 h-5" />
                            </button>

                            {isMenuOpen && (
                              <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute right-0 top-9 w-48 bg-white border border-slate-200 rounded-xl shadow-xl p-1.5 z-30 space-y-0.5"
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    toggleShortlist(p.id);
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                                >
                                  <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
                                  <span>{isSaved ? 'Shortlisted' : 'Shortlist'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    shareProfile(p);
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                                >
                                  <Share2 className="w-3.5 h-3.5" />
                                  <span>Share</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    downloadResumePdf(p);
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-[#0d4388] hover:bg-blue-50 cursor-pointer"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  <span>Download Resume</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    toggleCompare(p.id);
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>{isCompared ? 'Remove Compare' : 'Compare'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setReportTarget(p);
                                    setReportStep('auth');
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold text-[#d9232a] bg-red-50/70 hover:bg-red-50 cursor-pointer"
                                >
                                  <Flag className="w-3.5 h-3.5" />
                                  <span>Report Profile</span>
                                </button>
                              </div>
                            )}
                          </div>

                          <div className="flex sm:flex-col gap-2 w-full mt-auto">
                            <button
                              type="button"
                              onClick={() => setFullProfile(p)}
                              className="flex-1 px-3 py-2.5 rounded-xl bg-[#0d4388] hover:bg-[#082d61] text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
                            >
                              Full Profile →
                            </button>
                            <button
                              type="button"
                              onClick={() => setEnquiryTarget(p)}
                              className="flex-1 px-3 py-2.5 rounded-xl bg-[#15986a] hover:bg-[#0d7d57] text-white text-xs font-extrabold cursor-pointer whitespace-nowrap"
                            >
                              Enquire Now
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Compare Dock */}
              {compareIds.length > 0 && (
                <div className="mt-5 p-4 bg-white border border-blue-200 rounded-2xl shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <strong className="text-xs sm:text-sm text-slate-900 block">
                      {compareIds.length} {compareIds.length === 1 ? 'profile' : 'profiles'} selected
                    </strong>
                    <span className="text-[11px] text-slate-500">
                      Select up to 3 profiles to compare salary, experience, skills and availability.
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCompareIds([])}
                      className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                    >
                      Clear
                    </button>
                    <button
                      type="button"
                      disabled={compareIds.length < 2}
                      onClick={() => setCompareModalOpen(true)}
                      className="px-4 py-2 rounded-xl bg-[#e92226] text-white text-xs font-extrabold disabled:opacity-50 cursor-pointer"
                    >
                      Compare Profiles
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FULL PROFILE MODAL */}
      {fullProfile && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-5 sm:p-7 text-white bg-gradient-to-br from-[#0b3e7e] via-[#092e63] to-[#071e43]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-200">
                  Zomocook &bull; Professional Profile
                </span>
                <button
                  type="button"
                  onClick={() => setFullProfile(null)}
                  className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src={fullProfile.photo}
                  alt={fullProfile.name}
                  className="w-24 h-28 sm:w-32 sm:h-36 rounded-xl object-cover border-2 border-white/80 shrink-0"
                />
                <div>
                  <div className="flex items-center flex-wrap gap-2 mb-1">
                    <h2 className="text-xl sm:text-2xl font-black">{fullProfile.name}</h2>
                    <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold">
                      ✓ Verified Profile
                    </span>
                  </div>
                  <p className="text-[#ffd84f] font-extrabold text-sm mb-2">
                    {fullProfile.role} &bull; {fullProfile.category}
                  </p>
                  <p className="text-xs text-blue-100 mb-3">
                    {fullProfile.city}, {fullProfile.state} &bull; {fullProfile.experience} Years Experience
                  </p>
                  <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/20">
                      ★ {fullProfile.rating.toFixed(1)} / 5 ({fullProfile.reviewsCount} Reviews)
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/20">
                      {fullProfile.joiningPreference}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto bg-[#f7f9fc] space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <small className="text-[10px] font-bold text-slate-400 block">Current Salary</small>
                  <strong className="text-sm font-black text-slate-900">₹{fullProfile.salary.toLocaleString('en-IN')}</strong>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <small className="text-[10px] font-bold text-slate-400 block">Expected Salary</small>
                  <strong className="text-sm font-black text-slate-900">{fullProfile.expectedSalary}</strong>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <small className="text-[10px] font-bold text-slate-400 block">Availability</small>
                  <strong className="text-sm font-black text-slate-900">{fullProfile.availability}</strong>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <small className="text-[10px] font-bold text-slate-400 block">Rating</small>
                  <strong className="text-sm font-black text-amber-500">★ {fullProfile.rating.toFixed(1)} / 5</strong>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <h3 className="text-xs font-black text-slate-900 mb-2">Professional Summary</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{fullProfile.about}</p>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <h3 className="text-xs font-black text-slate-900 mb-2">Specialities</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {fullProfile.specialities.map((s) => (
                        <span key={s} className="px-2.5 py-1 rounded-full bg-blue-50 text-[#0d4388] text-[11px] font-bold">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <h3 className="text-xs font-black text-slate-900 mb-2">Work Experience</h3>
                    <div className="space-y-3">
                      {fullProfile.workHistory.map((w, i) => (
                        <div key={i} className="border-l-2 border-red-300 pl-3">
                          <strong className="text-xs font-bold text-slate-900 block">
                            {w.role} &bull; {w.company}
                          </strong>
                          <small className="text-[10px] text-slate-400 block">{w.period}</small>
                          <p className="text-xs text-slate-600 mt-0.5">{w.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <h3 className="text-xs font-black text-slate-900 mb-2">Skills</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {fullProfile.skills.map((s) => (
                        <span key={s} className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {fullProfile.gallery.length > 0 && (
                    <div className="bg-white p-4 rounded-xl border border-slate-200">
                      <h3 className="text-xs font-black text-slate-900 mb-2">Photo Gallery</h3>
                      <div className="grid grid-cols-3 gap-2">
                        {fullProfile.gallery.map((g, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setGalleryZoom(g)}
                            className="rounded-lg overflow-hidden border border-slate-200 cursor-zoom-in text-left"
                          >
                            <img src={g.src} alt={g.alt} className="w-full h-16 object-cover" />
                            <span className="block text-[9px] font-semibold text-slate-600 p-1 truncate">{g.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-white p-4 rounded-xl border border-slate-200">
                    <h3 className="text-xs font-black text-slate-900 mb-2">Reviews &amp; Feedback</h3>
                    <div className="space-y-2">
                      {fullProfile.reviews.map((r, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                          <div className="flex justify-between text-[11px] mb-1">
                            <strong className="text-slate-800">{r.by}</strong>
                            <span className="text-amber-500">{r.rating}</span>
                          </div>
                          <p className="text-xs text-slate-600">{r.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-[11px] text-slate-400">
                  Zomocook protects personal contact details. Contact is managed through Zomocook.
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const target = fullProfile;
                      setFullProfile(null);
                      setReportTarget(target);
                      setReportStep('auth');
                    }}
                    className="px-4 py-2 rounded-xl border border-red-200 bg-red-50 text-red-600 text-xs font-extrabold cursor-pointer"
                  >
                    ⚑ Report Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const target = fullProfile;
                      setFullProfile(null);
                      setEnquiryTarget(target);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#15986a] text-white text-xs font-extrabold cursor-pointer"
                  >
                    Enquire Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setFullProfile(null)}
                    className="px-4 py-2 rounded-xl bg-[#0d4388] text-white text-xs font-extrabold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GALLERY ZOOM MODAL */}
      {galleryZoom && (
        <div
          onClick={() => setGalleryZoom(null)}
          className="fixed inset-0 z-[60] bg-slate-950/85 flex items-center justify-center p-4"
        >
          <div className="relative max-w-3xl">
            <button
              type="button"
              onClick={() => setGalleryZoom(null)}
              className="absolute -top-10 right-0 w-8 h-8 rounded-lg bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img src={galleryZoom.src} alt={galleryZoom.alt} className="max-h-[82vh] rounded-xl shadow-2xl" />
          </div>
        </div>
      )}

      {/* COMPARE MODAL */}
      {compareModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-[#e92226] flex items-center justify-center">
                  <ArrowLeftRight className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Compare Staff Profiles</h3>
                  <p className="text-xs text-slate-500">Review selected candidates side by side.</p>
                </div>
              </div>
              <button type="button" onClick={() => setCompareModalOpen(false)} className="p-1.5 text-slate-400 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="bg-slate-50 text-xs">
                    <th className="p-3 font-extrabold text-slate-700">Attribute</th>
                    {compareProfiles.map((p) => (
                      <th key={p.id} className="p-3">
                        <img src={p.photo} alt={p.name} className="w-12 h-12 rounded-lg object-cover mb-1" />
                        <div className="font-extrabold text-slate-900">{p.name}</div>
                        <div className="text-[11px] font-semibold text-[#e92226]">{p.role}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-xs divide-y divide-slate-100">
                  <tr><td className="p-3 font-bold text-slate-700">Location</td>{compareProfiles.map(p => <td key={p.id} className="p-3">{p.city}, {p.state}</td>)}</tr>
                  <tr><td className="p-3 font-bold text-slate-700">Experience</td>{compareProfiles.map(p => <td key={p.id} className="p-3">{p.experience} Years</td>)}</tr>
                  <tr><td className="p-3 font-bold text-slate-700">Current Salary</td>{compareProfiles.map(p => <td key={p.id} className="p-3">₹{p.salary.toLocaleString('en-IN')} / mo</td>)}</tr>
                  <tr><td className="p-3 font-bold text-slate-700">Availability</td>{compareProfiles.map(p => <td key={p.id} className="p-3">{p.availability}</td>)}</tr>
                  <tr><td className="p-3 font-bold text-slate-700">Specialities</td>{compareProfiles.map(p => <td key={p.id} className="p-3">{p.specialities.join(', ')}</td>)}</tr>
                  <tr><td className="p-3 font-bold text-slate-700">Rating</td>{compareProfiles.map(p => <td key={p.id} className="p-3">★ {p.rating.toFixed(1)} / 5</td>)}</tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ENQUIRY MODAL */}
      {enquiryTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Enquire About This Profile</h3>
                  <p className="text-xs text-slate-500">Share your hiring requirement with Zomocook.</p>
                </div>
              </div>
              <button type="button" onClick={() => setEnquiryTarget(null)} className="p-1.5 text-slate-400 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleEnquirySubmit} className="p-6 space-y-4">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="text-slate-500 block">Selected professional:</span>
                <strong className="text-slate-900">{enquiryTarget.name} &bull; {enquiryTarget.role}</strong>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={enquiryName}
                  onChange={(e) => setEnquiryName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0d4388]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={enquiryMobile}
                  onChange={(e) => setEnquiryMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="10-digit mobile number"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0d4388]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Hiring Requirement</label>
                <textarea
                  rows={3}
                  value={enquiryRequirement}
                  onChange={(e) => setEnquiryRequirement(e.target.value)}
                  placeholder="Location, joining date, duty hours or other details"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0d4388]"
                />
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setEnquiryTarget(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer">
                  Cancel
                </button>
                <button type="submit" disabled={enquirySubmitting} className="flex-1 py-2.5 rounded-xl bg-[#15986a] text-white text-xs font-extrabold cursor-pointer disabled:opacity-60">
                  {enquirySubmitting ? 'Submitting...' : 'Submit Enquiry →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REPORT PROFILE FLOW MODAL */}
      {reportStep !== 'none' && reportTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-[#e92226] flex items-center justify-center">
                  <Flag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    {reportStep === 'auth' ? 'Verify Mobile to Report' : reportStep === 'form' ? 'Report Professional Profile' : 'Report Submitted'}
                  </h3>
                  <p className="text-xs text-slate-500">Target: {reportTarget.name}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setReportStep('none');
                  setReportTarget(null);
                }}
                className="p-1.5 text-slate-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {reportStep === 'auth' && (
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={reporterName}
                    onChange={(e) => setReporterName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0d4388]"
                  />
                </div>
                <OtpPhoneField
                  phone={reporterMobile}
                  onPhoneChange={setReporterMobile}
                  verified={reporterVerified}
                  onVerifiedChange={setReporterVerified}
                  label="Mobile Number"
                />
                <button
                  type="button"
                  disabled={!reporterName.trim() || !reporterVerified}
                  onClick={() => setReportStep('form')}
                  className="w-full py-3 rounded-xl bg-[#e92226] text-white text-xs font-extrabold disabled:opacity-50 cursor-pointer"
                >
                  Continue to Report Form →
                </button>
              </div>
            )}

            {reportStep === 'form' && (
              <form onSubmit={handleReportSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Choose Report Issue *</label>
                  <select
                    required
                    value={reportIssue}
                    onChange={(e) => setReportIssue(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="">Select an issue</option>
                    {REPORT_ISSUES.map((iss) => (
                      <option key={iss} value={iss}>{iss}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Custom Notes (Optional)</label>
                  <textarea
                    rows={3}
                    value={reportNotes}
                    onChange={(e) => setReportNotes(e.target.value)}
                    placeholder="Explain the issue with this profile..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Supporting Document (Optional)</label>
                  <label className="flex flex-col items-center justify-center p-4 border border-dashed border-slate-300 rounded-xl bg-slate-50 cursor-pointer text-xs text-slate-500">
                    <Upload className="w-5 h-5 text-[#e92226] mb-1" />
                    <span className="font-bold text-slate-700">Click to upload files</span>
                    <input
                      type="file"
                      multiple
                      className="hidden"
                      onChange={(e) => setReportFiles(Array.from(e.target.files || []))}
                    />
                  </label>
                  {reportFiles.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {reportFiles.map((f, i) => (
                        <div key={i} className="text-[11px] text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                          {f.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={reportSubmitting}
                  className="w-full py-3 rounded-xl bg-[#e92226] text-white text-xs font-extrabold cursor-pointer disabled:opacity-60"
                >
                  {reportSubmitting ? 'Submitting...' : 'Submit Report →'}
                </button>
              </form>
            )}

            {reportStep === 'success' && (
              <div className="p-8 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-black text-slate-900">Report Submitted Successfully!</h4>
                <p className="text-xs text-slate-500">Thank you for helping us keep Zomocook safe. Our team will review this report.</p>
                <div className="inline-block px-4 py-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-xs font-black text-slate-800">
                  {reportRefCode}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setReportStep('none');
                    setReportTarget(null);
                  }}
                  className="w-full py-3 rounded-xl bg-[#0d4388] text-white text-xs font-extrabold cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TOAST */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] px-4 py-2.5 rounded-xl bg-[#082d61] text-white text-xs font-bold shadow-xl">
          {toastMsg}
        </div>
      )}

      {/* MASTER HIRING MODAL */}
      <HotelStaffHiringModal
        isOpen={isHireModalOpen}
        onClose={() => setIsHireModalOpen(false)}
      />
    </div>
  );
}
