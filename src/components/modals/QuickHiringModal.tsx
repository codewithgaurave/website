'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowRight,
  Home as HomeIcon,
  UtensilsCrossed,
  Zap,
  Users,
  Check,
  Loader2,
  MapPin,
} from 'lucide-react';
import Swal from 'sweetalert2';
import { getApiBaseUrl } from '@/lib/apiConfig';
import { notifyHiringAdmin } from '@/lib/notifyHiring';
import { INDIA_STATES_AND_DISTRICTS } from '@/lib/indiaData';
import { fetchSavedCustomerProfile, saveCustomerProfileLocal } from '@/lib/customerProfileSync';
import BookingSuccessModal, { BookingSuccessData } from './BookingSuccessModal';

interface QuickHiringModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialFlow?: 'selector' | 'homecook' | 'commercial';
  inlinePage?: boolean;
}

type FlowMode = 'selector' | 'homecook' | 'commercial';

interface CommercialStaffReq {
  category: string;
  role: string;
  count: number;
  salary: string;
}

const COMMERCIAL_CATEGORIES = [
  'Kitchen Staff',
  'Service Staff',
  'Management Staff',
  'Housekeeping Staff',
];

const COMMERCIAL_ROLES: Record<string, string[]> = {
  'Kitchen Staff': [
    'Executive Chef',
    'Head Chef',
    'Sous Chef',
    'Chef de Cuisine',
    'CDP (Chef de Partie)',
    'DCDP',
    'Commis 1',
    'Commis 2',
    'Commis 3',
    'Indian Chef',
    'North Indian Chef',
    'South Indian Chef',
    'Chinese Chef',
    'Continental Chef',
    'Tandoor Chef',
    'Bakery Chef',
    'Pastry Chef',
    'Kitchen Helper',
  ],
  'Service Staff': [
    'Restaurant Captain',
    'Waiter / Steward',
    'Senior Steward',
    'Bartender',
    'Barista',
    'Hostess',
    'Cashier',
    'Room Service Attendant',
    'Banquet Service Staff',
    'F&B Associate',
  ],
  'Management Staff': [
    'General Manager',
    'Restaurant Manager',
    'Hotel Manager',
    'F&B Manager',
    'Operations Manager',
    'Floor Manager',
    'Outlet Manager',
    'Front Office Manager',
    'Store Manager',
    'Purchase Manager',
    'Housekeeping Manager',
  ],
  'Housekeeping Staff': [
    'Housekeeping Manager',
    'Housekeeping Supervisor',
    'Housekeeping Executive',
    'Room Attendant',
    'Public Area Attendant',
    'Laundry Attendant',
    'Deep Cleaning Staff',
    'Housekeeping Helper',
  ],
};

const SALARY_RANGES = [
  '₹10,000 – ₹15,000 / month',
  '₹15,000 – ₹20,000 / month',
  '₹20,000 – ₹25,000 / month',
  '₹25,000 – ₹30,000 / month',
  '₹30,000 – ₹40,000 / month',
  '₹40,000 – ₹60,000 / month',
  'Above ₹60,000 / month',
  'Negotiable',
];

const FACILITY_OPTIONS = [
  'Both Food & Accommodation',
  'Only Food',
  'Only Accommodation',
  'Neither Food nor Accommodation',
];

const HOME_PICK_CONFIG: Record<
  'category' | 'gender' | 'duration' | 'food' | 'family' | 'facility',
  {
    title: string;
    layout: 'list' | 'grid';
    items: Array<{
      value: string;
      icon: string;
      priceTag?: string;
      desc: string;
      pills?: string[];
      badge?: string;
    }>;
  }
> = {
  category: {
    title: 'Select Cook Preference',
    layout: 'list',
    items: [
      {
        value: 'Basic Cook',
        icon: '👩‍🍳',
        priceTag: '₹15,000 – ₹18,000',
        desc: 'Ideal for everyday home cooking and regular family meals.',
        pills: ['🍽️ Daily Meals', '🏡 Home-style', '🥗 Basic Prep'],
      },
      {
        value: 'Standard Cook',
        icon: '👨‍🍳',
        priceTag: '₹18,000 – ₹25,000',
        desc: 'Experienced cook for multi-cuisine household needs.',
        pills: ['🍛 North Indian', '🥣 South Indian', '🍜 Chinese', '🔥 Tandoor'],
        badge: 'Most Popular',
      },
      {
        value: 'Premium Chef',
        icon: '🧑‍🍳',
        priceTag: 'Above ₹25,000',
        desc: 'Professional chef for specialty dishes and curated menus.',
        pills: ['🍲 Multicuisine', '🍴 Continental', '⭐ Specialty Cuisine'],
      },
    ],
  },
  gender: {
    title: 'Select Gender Preference',
    layout: 'grid',
    items: [
      { value: 'Anyone', icon: '👨‍🍳👩‍🍳', desc: 'No gender preference' },
      { value: 'Male', icon: '👨‍🍳', desc: 'Require male staff' },
      { value: 'Female', icon: '👩‍🍳', desc: 'Require female staff' },
    ],
  },
  duration: {
    title: 'Select Service Timing',
    layout: 'list',
    items: [
      {
        value: '10 Hours (Day Shift)',
        icon: '🌞',
        priceTag: 'Day shift',
        desc: 'Morning to evening (e.g. 8 AM – 6 PM)',
      },
      {
        value: '24 Hours (Live-in)',
        icon: '🌙',
        priceTag: 'Live-in',
        desc: 'Full-day service with accommodation',
      },
    ],
  },
  food: {
    title: 'Select Food Preference',
    layout: 'grid',
    items: [
      { value: 'Pure Veg', icon: '🥘', desc: 'Only vegetarian food' },
      { value: 'Non Veg', icon: '🍗', desc: 'Only non-vegetarian food' },
      { value: 'Veg + Non Veg', icon: '🍲', desc: 'Both vegetarian and non-vegetarian food' },
    ],
  },
  family: {
    title: 'Select No. of Family Members',
    layout: 'list',
    items: [
      { value: '1 – 2 Members', icon: '👥', desc: 'Couple or small household' },
      { value: '3 – 4 Members', icon: '👨‍👩‍👧', desc: 'Standard nuclear family' },
      { value: '5 – 6 Members', icon: '👨‍👩‍👧‍👦', desc: 'Medium / joint family' },
      { value: '7+ Members', icon: '🏡', desc: 'Large joint family' },
    ],
  },
  facility: {
    title: 'Select Food & Accommodation',
    layout: 'grid',
    items: [
      { value: 'Both Food & Room', icon: '🏡', desc: 'Food and accommodation provided' },
      { value: 'Only Food', icon: '🍱', desc: 'Food provided; room not provided' },
      { value: 'Only Room', icon: '🛏️', desc: 'Room provided; food not provided' },
    ],
  },
};

const ALL_INDIAN_CITIES: Array<{ city: string; state: string }> = Object.entries(
  INDIA_STATES_AND_DISTRICTS
).flatMap(([state, cities]) => cities.map((city) => ({ city, state })));

const POPULAR_FALLBACK_ADDRESSES = [
  { city: 'Lucknow', address: 'Gomti Nagar, Lucknow, Uttar Pradesh, India', label: 'Gomti Nagar, Lucknow' },
  { city: 'Noida', address: 'Sector 18, Noida, Uttar Pradesh, India', label: 'Sector 18, Noida' },
  { city: 'New Delhi', address: 'Connaught Place, New Delhi, Delhi, India', label: 'Connaught Place, New Delhi' },
  { city: 'Gurugram', address: 'DLF Phase 3, Gurugram, Haryana, India', label: 'DLF Phase 3, Gurugram' },
  { city: 'Mumbai', address: 'Andheri West, Mumbai, Maharashtra, India', label: 'Andheri West, Mumbai' },
  { city: 'Bengaluru', address: 'Indiranagar, Bengaluru, Karnataka, India', label: 'Indiranagar, Bengaluru' },
];

const formatMoney = (n: number) =>
  '₹' +
  Number(n || 0).toLocaleString('en-IN', {
    minimumFractionDigits: Number.isInteger(Number(n || 0)) ? 0 : 2,
    maximumFractionDigits: 2,
  });

export default function QuickHiringModal({
  isOpen,
  onClose,
  initialFlow = 'selector',
  inlinePage = false,
}: QuickHiringModalProps) {
  const [flow, setFlow] = useState<FlowMode>(initialFlow);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Home Cook State
  const [homeCategory, setHomeCategory] = useState('Basic Cook');
  const [homeGender, setHomeGender] = useState('Anyone');
  const [homeDuration, setHomeDuration] = useState('10 Hours (Day Shift)');
  const [homeFood, setHomeFood] = useState('Pure Veg');
  const [homeFamily, setHomeFamily] = useState('1 – 2 Members');
  const [homeFacility, setHomeFacility] = useState('Both Food & Room');
  const [homeCity, setHomeCity] = useState('');
  const [homeAddress, setHomeAddress] = useState('');
  const [showCitySug, setShowCitySug] = useState(false);
  const [showAddrSug, setShowAddrSug] = useState(false);
  const [locating, setLocating] = useState(false);
  const [liveAddressResults, setLiveAddressResults] = useState<
    Array<{ city: string; address: string; label: string }>
  >([]);

  // Commercial State
  const [dynCommCategories, setDynCommCategories] = useState<string[]>(COMMERCIAL_CATEGORIES);
  const [dynCommRoles, setDynCommRoles] = useState<Record<string, string[]>>(COMMERCIAL_ROLES);
  const [dynSalaryRanges, setDynSalaryRanges] = useState<string[]>(SALARY_RANGES);
  const [commStaff, setCommStaff] = useState<CommercialStaffReq[]>([
    { category: COMMERCIAL_CATEGORIES[0], role: COMMERCIAL_ROLES['Kitchen Staff'][0], count: 1, salary: SALARY_RANGES[1] },
  ]);
  const [commFacility, setCommFacility] = useState(FACILITY_OPTIONS[0]);

  // Package Customisation State (Shared structure, independent quantities)
  const [trialsQty, setTrialsQty] = useState(1);
  const [replacementsQty, setReplacementsQty] = useState(1);
  const [monthsQty, setMonthsQty] = useState(1);

  // Coupon State
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponMsg, setCouponMsg] = useState('');
  const [paymentPlan, setPaymentPlan] = useState<'50' | '100'>('50');

  // Login / OTP Modal State
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginStage, setLoginStage] = useState<'phone' | 'otp' | 'details'>('phone');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessCity, setBusinessCity] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [isLogged, setIsLogged] = useState(false);

  // Picker Sheet State
  const [pickerState, setPickerState] = useState<
    | { type: 'home'; field: 'category' | 'gender' | 'duration' | 'food' | 'family' | 'facility'; tempValue: string }
    | { type: 'comm-staff'; index: number; field: 'category' | 'role' | 'salary'; tempValue: string }
    | { type: 'comm-facility'; tempValue: string }
    | null
  >(null);
  const [pickerSearch, setPickerSearch] = useState('');

  useEffect(() => {
    setPickerSearch('');
  }, [pickerState?.type, (pickerState as any)?.field, (pickerState as any)?.index]);

  // Submission & Success Modal
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<BookingSuccessData | null>(null);

  const API_BASE = getApiBaseUrl();

  useEffect(() => {
    if (isOpen) {
      setFlow(initialFlow);
      setStep(1);
    }
  }, [isOpen, initialFlow]);

  useEffect(() => {
    if (!isOpen || inlinePage) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen, inlinePage]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const fetchMaster = async (cat: string): Promise<any[]> => {
      try {
        const res = await fetch(`${API_BASE}/api/masters/${cat}`);
        const json = await res.json();
        const list = Array.isArray(json?.masters) ? json.masters : (Array.isArray(json?.data) ? json.data : []);
        if (json?.success && list.length > 0) {
          return list.filter((item: any) => !item.status || item.status === 'active');
        }
      } catch {
        // fallback to defaults
      }
      return [];
    };

    const loadMasters = async () => {
      const [rawCats, rawPositions, rawSalaries] = await Promise.all([
        fetchMaster('job-categories'),
        fetchMaster('job-positions'),
        fetchMaster('salaries'),
      ]);
      if (cancelled) return;

      const toNames = (arr: any[]) =>
        Array.from(new Set(arr.map((x: any) => String(x?.name || '').trim()).filter(Boolean)));

      const catNames = toNames(rawCats);
      if (catNames.length > 0) {
        setDynCommCategories(catNames);
      }

      if (rawPositions.length > 0) {
        const grouped: Record<string, string[]> = {};
        for (const p of rawPositions) {
          const pName = String(p?.name || '').trim();
          if (!pName) continue;
          let parentName = '';
          if (p.parentId && typeof p.parentId === 'object') {
            parentName = String(p.parentId.name || '').trim();
          } else if (typeof p.parentId === 'string' && rawCats.length > 0) {
            const foundCat = rawCats.find((c: any) => String(c._id) === p.parentId);
            parentName = String(foundCat?.name || '').trim();
          }
          if (parentName) {
            if (!grouped[parentName]) grouped[parentName] = [];
            if (!grouped[parentName].includes(pName)) grouped[parentName].push(pName);
          }
        }
        if (Object.keys(grouped).length > 0) {
          setDynCommRoles((prev) => ({ ...prev, ...grouped }));
        }
      }

      const salNames = toNames(rawSalaries);
      if (salNames.length > 0) {
        setDynSalaryRanges(salNames);
      }
    };

    loadMasters();
    return () => {
      cancelled = true;
    };
  }, [isOpen, API_BASE]);

  useEffect(() => {
    const q = homeAddress.trim();
    if (q.length < 3) {
      setLiveAddressResults([]);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const query = homeCity.trim() ? `${q}, ${homeCity.trim()}, India` : `${q}, India`;
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&limit=5&addressdetails=1&q=${encodeURIComponent(
            query
          )}`,
          { signal: controller.signal }
        );
        const list = await res.json();
        if (Array.isArray(list)) {
          setLiveAddressResults(
            list.map((item: any) => ({
              city:
                item.address?.city ||
                item.address?.town ||
                item.address?.village ||
                item.address?.state_district ||
                homeCity.trim() ||
                '',
              address: item.display_name || q,
              label:
                [item.address?.suburb || item.address?.neighbourhood || item.name, item.address?.city || item.address?.town || item.address?.state_district]
                  .filter(Boolean)
                  .join(', ') || item.display_name,
            }))
          );
        }
      } catch {
        // ignore abort/network error
      }
    }, 350);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [homeAddress, homeCity]);

  if (!isOpen && !successData) return null;

  // Package math (per staff for Commercial)
  const totalCommercialStaff = commStaff.reduce((sum, s) => sum + s.count, 0);
  const staffMultiplier = flow === 'commercial' ? Math.max(1, totalCommercialStaff) : 1;
  const packageRows = [
    { label: 'Multiple Profile Shortlisting', qty: 1, unitPrice: 499 },
    { label: 'Interview & Trials Coordination', qty: trialsQty, unitPrice: 999 },
    { label: 'Document Verification', qty: 1, unitPrice: 999 },
    { label: 'Replacement Support', qty: replacementsQty, unitPrice: 499 },
    { label: 'Zomocook Support Duration', qty: monthsQty, unitPrice: 999 },
  ];
  const subtotal = packageRows.reduce(
    (sum, r) => sum + r.qty * r.unitPrice * staffMultiplier,
    0
  );
  const discountRate =
    appliedCoupon === 'ZOMO10'
      ? 0.1
      : appliedCoupon === 'ZOMO15'
      ? 0.15
      : appliedCoupon === 'ZOMO20'
      ? 0.2
      : 0;
  const discountAmount = Number((subtotal * discountRate).toFixed(2));
  const netCharges = Number((subtotal - discountAmount).toFixed(2));
  const gstAmount = Number((netCharges * 0.18).toFixed(2));
  const totalPayable = Number((netCharges + gstAmount).toFixed(2));
  const advance50Amount = Number((totalPayable * 0.5).toFixed(2));
  const remaining50Amount = Number((totalPayable - advance50Amount).toFixed(2));
  const fullPaySavings = Number((totalPayable * 0.1).toFixed(2));
  const fullPayAmount = Number((totalPayable - fullPaySavings).toFixed(2));
  const dueNow = paymentPlan === '50' ? advance50Amount : fullPayAmount;
  const remainingAfterJoining = paymentPlan === '50' ? remaining50Amount : 0;
  const effectiveTotal = paymentPlan === '50' ? totalPayable : fullPayAmount;

  const switchFlow = (target: FlowMode) => {
    setFlow(target);
    setStep(1);
    setTrialsQty(1);
    setReplacementsQty(1);
    setMonthsQty(1);
    setAppliedCoupon('');
    setCouponInput('');
    setCouponMsg('');
    setPaymentPlan('50');
  };

  const handleApplyCoupon = (code?: string) => {
    const c = (code ?? couponInput).trim().toUpperCase();
    if (!['ZOMO10', 'ZOMO15', 'ZOMO20'].includes(c)) {
      setAppliedCoupon('');
      setCouponMsg('Invalid coupon code.');
    } else {
      setAppliedCoupon(c);
      setCouponInput(c);
      setCouponMsg(`${c} applied successfully.`);
    }
  };

  const handleSendOtp = async () => {
    setOtpError('');
    const cleanPhone = mobile.trim().replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      const msg = 'Enter a valid 10-digit mobile number.';
      setOtpError(msg);
      Swal.fire({ icon: 'warning', title: 'Invalid Number', text: msg });
      return;
    }
    setOtpLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone }),
      });
      const data = await res.json();
      if (data.success) {
        setOtp('');
        setLoginStage('otp');
      } else {
        const msg = data.message || 'Could not send OTP.';
        setOtpError(msg);
        Swal.fire({ icon: 'error', title: 'OTP Failed', text: msg });
      }
    } catch {
      const msg = 'Failed to send OTP. Please try again.';
      setOtpError(msg);
      Swal.fire({ icon: 'error', title: 'Error', text: msg });
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setOtpError('');
    const cleanPhone = mobile.trim().replace(/\D/g, '');
    if (otp.trim().length < 4) {
      const msg = 'Please enter the OTP sent to your mobile.';
      setOtpError(msg);
      Swal.fire({ icon: 'warning', title: 'Invalid OTP', text: msg });
      return;
    }
    setOtpLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, otp: otp.trim(), source: 'web' }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.token && typeof window !== 'undefined') {
          localStorage.setItem('zomocook_token', data.token);
          localStorage.setItem('userToken', data.token);
        }
        const savedProfile = await fetchSavedCustomerProfile(
          API_BASE,
          cleanPhone,
          data.token,
          data.user
        );
        if (savedProfile.name) {
          setCustomerName((prev) => prev.trim() || savedProfile.name || '');
        }
        if (savedProfile.email) {
          setCustomerEmail((prev) => prev.trim() || savedProfile.email || '');
        }
        if (savedProfile.outletName) {
          setBusinessName((prev) => prev.trim() || savedProfile.outletName || '');
        }
        if (savedProfile.city) {
          setBusinessCity((prev) => prev.trim() || savedProfile.city || '');
          setHomeCity((prev) => prev.trim() || savedProfile.city || '');
        }
        if (savedProfile.address) {
          setBusinessAddress((prev) => prev.trim() || savedProfile.address || '');
          setHomeAddress((prev) => prev.trim() || savedProfile.address || '');
        }
        setOtpError('');
        setLoginStage('details');
      } else {
        const msg = data.message || 'Please check the OTP and try again.';
        setOtpError(msg);
        Swal.fire({ icon: 'error', title: 'Invalid OTP', text: msg });
      }
    } catch {
      const msg = 'OTP verification failed.';
      setOtpError(msg);
      Swal.fire({ icon: 'error', title: 'Error', text: msg });
    } finally {
      setOtpLoading(false);
    }
  };

  const handleSaveDetails = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (flow === 'homecook') {
      if (!customerName.trim()) {
        Swal.fire({ icon: 'warning', title: 'Name Required', text: 'Please enter your full name.' });
        return;
      }
      if (!emailRegex.test(customerEmail.trim())) {
        Swal.fire({ icon: 'warning', title: 'Email Required', text: 'Please enter a valid email address for booking confirmation.' });
        return;
      }
    } else {
      if (!businessName.trim()) {
        Swal.fire({ icon: 'warning', title: 'Name Required', text: 'Please enter restaurant or party name.' });
        return;
      }
      if (!businessCity.trim()) {
        Swal.fire({ icon: 'warning', title: 'City Required', text: 'Please enter your city.' });
        return;
      }
      if (!businessAddress.trim()) {
        Swal.fire({ icon: 'warning', title: 'Address Required', text: 'Please enter the complete venue address.' });
        return;
      }
      if (!emailRegex.test(customerEmail.trim())) {
        Swal.fire({ icon: 'warning', title: 'Email Required', text: 'Please enter a valid email address for booking confirmation.' });
        return;
      }
    }
    setIsLogged(true);
    setShowLoginModal(false);
    setStep(3);
  };

  const handleUseMyLocation = (target: 'home' | 'commercial') => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      Swal.fire({
        icon: 'info',
        title: 'Location Not Supported',
        text: 'Please type your city and complete address manually.',
      });
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`
          );
          const data = await res.json();
          const cityVal =
            data.address?.city ||
            data.address?.town ||
            data.address?.village ||
            data.address?.state_district ||
            '';
          const addrVal = data.display_name || cityVal;
          if (target === 'home') {
            if (cityVal) setHomeCity(cityVal);
            if (addrVal) setHomeAddress(addrVal);
          } else {
            if (cityVal) setBusinessCity(cityVal);
            if (addrVal) setBusinessAddress(addrVal);
          }
        } catch {
          Swal.fire({
            icon: 'warning',
            title: 'Location Lookup Failed',
            text: 'Could not fetch address from GPS. Please enter your address manually.',
          });
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocating(false);
        Swal.fire({
          icon: 'info',
          title: 'Location Permission Denied',
          text: 'Please allow location access or type your city and address manually.',
        });
      },
      { timeout: 10000 }
    );
  };

  const handleProceedPayment = async () => {
    setIsSubmitting(true);
    const cleanPhone = mobile.trim().replace(/\D/g, '');
    const isHome = flow === 'homecook';
    const homeSalaryLabel = homeCategory.toLowerCase().includes('basic')
      ? '₹15,000 – ₹18,000 / month'
      : homeCategory.toLowerCase().includes('premium')
        ? 'Above ₹25,000 / month'
        : '₹18,000 – ₹25,000 / month';

    const staffRequirements = isHome
      ? [
          {
            role: homeCategory || 'Domestic Cook',
            category: homeCategory,
            count: 1,
            salary: homeSalaryLabel,
            salaryRange: homeSalaryLabel,
            cookPreference: homeCategory,
            genderPref: homeGender,
            serviceDuration: homeDuration,
            foodPreference: homeFood,
            familyMembers: homeFamily,
            accommodation: homeFacility,
          },
        ]
      : commStaff.map((s) => ({
          role: s.role,
          category: s.category,
          count: s.count,
          salary: s.salary,
          salaryRange: s.salary,
          accommodation: commFacility,
        }));

    const requestPayload = {
      jobCategory: isHome ? 'home' : 'hotel',
      category: isHome ? 'domestic' : 'hotel',
      bookingType: 'regular',
      hiringPurpose: isHome ? 'domestic' : 'commercial',
      hiringType: isHome ? 'Quick Hiring - Home Cook' : 'Quick Hiring - Commercial',
      title: isHome
        ? `Quick Hiring: ${homeCategory} (${homeDuration})`
        : `Quick Hiring: ${commStaff.map((s) => `${s.role} × ${s.count}`).join(', ')}`,
      name: isHome ? customerName.trim() : businessName.trim(),
      contactName: isHome ? customerName.trim() : businessName.trim(),
      phone: cleanPhone,
      contactPhone: cleanPhone,
      email: customerEmail.trim(),
      contactEmail: customerEmail.trim(),
      city: isHome ? homeCity.trim() : businessCity.trim(),
      address: isHome ? homeAddress.trim() : businessAddress.trim(),
      location: isHome
        ? `${homeAddress.trim()}, ${homeCity.trim()}`
        : `${businessAddress.trim()}, ${businessCity.trim()}`,
      outletName: isHome ? 'Home / Residence' : businessName.trim(),
      appliedCoupon,
      ...(isHome
        ? {
            domesticStaffList: staffRequirements,
            cookPreference: homeCategory,
            genderPreference: homeGender,
            serviceDuration: homeDuration,
            foodPreference: homeFood,
            familyMembers: homeFamily,
            accommodation: homeFacility,
          }
        : {
            commercialStaffList: staffRequirements,
          }),
      selectedPlan: {
        name: 'Quick Hiring Custom Package',
        trials: trialsQty,
        replacements: replacementsQty,
        supportMonths: monthsQty,
      },
      jobPosition: isHome ? homeCategory : commStaff.map((s) => s.role).join(', '),
      salaryRange: isHome ? homeSalaryLabel : commStaff[0]?.salary || 'Negotiable',
      message: `Trials: ${trialsQty} | Replacements: ${replacementsQty} | Support: ${monthsQty} Month(s) | Payment Plan: ${paymentPlan === '50' ? `50% Advance (${formatMoney(advance50Amount)}) + 50% Post-Joining (${formatMoney(remaining50Amount)})` : `100% Full Payment (Extra 10% OFF, Saved ${formatMoney(fullPaySavings)})`} | Facility: ${isHome ? homeFacility : commFacility}${isHome ? ` | Family: ${homeFamily} | Gender: ${homeGender} | Food: ${homeFood} | Duration: ${homeDuration}` : ` | Staff: ${commStaff.map((s) => `${s.role} x${s.count} (${s.salary})`).join(', ')}`}`,
      notes: `Trials: ${trialsQty} | Replacements: ${replacementsQty} | Support: ${monthsQty} Month(s) | Payment Plan: ${paymentPlan === '50' ? `50% Advance (${formatMoney(advance50Amount)}) + 50% Post-Joining (${formatMoney(remaining50Amount)})` : `100% Full Payment (Extra 10% OFF, Saved ${formatMoney(fullPaySavings)})`} | Facility: ${isHome ? homeFacility : commFacility}${isHome ? ` | Family: ${homeFamily} | Gender: ${homeGender} | Food: ${homeFood} | Duration: ${homeDuration}` : ` | Staff: ${commStaff.map((s) => `${s.role} x${s.count} (${s.salary})`).join(', ')}`}`,
      pricing: {
        staffCharges: subtotal,
        discount: paymentPlan === '100' ? Number((discountAmount + fullPaySavings).toFixed(2)) : discountAmount,
        subtotal: netCharges,
        gst: gstAmount,
        total: effectiveTotal,
        totalAmount: effectiveTotal,
        advance: dueNow,
        advancePayable: dueNow,
        duePay: remainingAfterJoining,
      },
      source: 'web',
    };

    saveCustomerProfileLocal(requestPayload.phone, {
      name: requestPayload.name,
      email: requestPayload.email,
      city: requestPayload.city,
      address: requestPayload.address,
      outletName: requestPayload.outletName,
    });

    try {
      const res = await fetch(`${API_BASE}/api/jobs/web-commercial-booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestPayload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not create booking. Please try again.');
      }

      const refCode =
        data.jobs?.[0]?.jobCode ||
        `ZOMO-QH-${Math.floor(100000 + Math.random() * 900000)}`;

      const buildSuccess = (isPaid: boolean): BookingSuccessData => ({
        serviceType: isHome ? 'Quick Hiring · Home Cook' : 'Quick Hiring · Commercial Staff',
        bookingId: refCode,
        receiptNo: refCode,
        customerName: requestPayload.name,
        customerMobile: cleanPhone,
        customerEmail: customerEmail.trim(),
        bookingDateTime: new Date().toISOString(),
        paymentStatus: isPaid ? 'PAID' : 'PENDING',
        paymentDateTime: isPaid ? new Date().toISOString() : '',
        paymentMethod: isPaid ? 'Online (Cashfree)' : '',
        subtotal,
        discountAmount: paymentPlan === '100' ? Number((discountAmount + fullPaySavings).toFixed(2)) : discountAmount,
        gstAmount,
        totalAmount: dueNow,
        serviceLocation: requestPayload.location,
        requirements: isHome
          ? `${homeCategory} · ${homeDuration} · ${homeFood}`
          : commStaff.map((s) => `${s.role} × ${s.count}`).join(', '),
      });

      if (data.paymentSessionId) {
        if (typeof window !== 'undefined' && !(window as any).Cashfree) {
          await new Promise<void>((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
            script.async = true;
            script.onload = () => resolve();
            script.onerror = () => resolve();
            document.body.appendChild(script);
          });
        }
        if (typeof (window as any).Cashfree !== 'undefined') {
          const cfEnv =
            data.environment === 'SANDBOX' || data.environment === 'TEST'
              ? 'sandbox'
              : 'production';
          const cashfree = (window as any).Cashfree({ mode: cfEnv });
          const result = await cashfree.checkout({
            paymentSessionId: data.paymentSessionId,
            redirectTarget: '_modal',
          });
          if (result?.error) {
            Swal.fire({
              icon: 'error',
              title: 'Payment Not Completed',
              text:
                result.error?.message ||
                `Your requirement (${refCode}) was saved, but payment was cancelled.`,
            });
          } else {
            if (data.orderId) {
              try {
                const token = typeof window !== 'undefined' ? localStorage.getItem('zomocook_token') || '' : '';
                if (token) {
                  await fetch(`${API_BASE}/api/payments/verify`, {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                      orderId: data.orderId,
                      jobId: data.jobs?.[0]?._id,
                    }),
                  });
                }
              } catch {
                // Non-blocking; Cashfree webhook/return_url also verifies
              }
            }
            setSuccessData(buildSuccess(true));
            notifyHiringAdmin({
              ...requestPayload,
              staffRequirements,
              serviceType: isHome ? 'homecook' : 'commercial',
              refCode,
              paymentStatus: 'PAID',
            });
          }
        } else {
          Swal.fire({
            icon: 'warning',
            title: 'Payment Gateway Unavailable',
            text: `Your requirement (${refCode}) is saved, but Cashfree SDK could not load. Please disable ad-blockers or retry.`,
          });
        }
      } else {
        setSuccessData(buildSuccess(false));
      }
    } catch (err: any) {
      Swal.fire({
        icon: 'error',
        title: 'Submission Failed',
        text: err?.message || 'Could not submit booking. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredCitySuggestions = ALL_INDIAN_CITIES.filter((x) => {
    const q = homeCity.trim().toLowerCase();
    if (!q) {
      return ['Lucknow', 'New Delhi', 'Noida', 'Gurugram', 'Mumbai', 'Bengaluru', 'Jaipur', 'Pune'].includes(x.city);
    }
    return x.city.toLowerCase().includes(q) || x.state.toLowerCase().includes(q);
  }).slice(0, 8);

  const filteredAddrSuggestions =
    liveAddressResults.length > 0
      ? liveAddressResults
      : POPULAR_FALLBACK_ADDRESSES.filter(
          (x) =>
            !homeAddress.trim() ||
            (x.address + ' ' + x.label).toLowerCase().includes(homeAddress.trim().toLowerCase())
        ).slice(0, 4);

  return (
    <>
      {isOpen && !successData && (
        <div
          className={
            inlinePage
              ? 'min-h-[calc(100vh-80px)] bg-[#f4f7fc] flex items-start sm:items-center justify-center p-3 sm:p-6 pt-[152px] sm:pt-[136px] pb-12'
              : 'fixed inset-0 z-[900] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto'
          }
          onClick={(e) => {
            if (!inlinePage && e.target === e.currentTarget) onClose();
          }}
        >
          {/* ================= STAGE 0: URGENT HIRING SELECTOR ================= */}
          {flow === 'selector' && (
            <div className="relative w-full max-w-[780px] rounded-[24px] bg-white shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 my-auto">
              {/* Dark Green Header */}
              <div className="relative bg-gradient-to-br from-[#023e27] via-[#045d3b] to-[#067a4e] px-5 sm:px-8 pt-7 pb-8 text-center">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="absolute right-4 top-4 w-9 h-9 rounded-full bg-white text-[#064e3b] flex items-center justify-center shadow-md hover:scale-105 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="inline-flex items-center gap-2 bg-white text-[#08284f] px-6 py-2.5 rounded-full font-extrabold text-xl sm:text-2xl shadow-lg">
                  <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
                  <span>Urgent Hiring</span>
                </div>

                <div className="mt-4">
                  <span className="inline-flex items-center gap-2 bg-[#11a367]/70 border border-white/30 text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-sm">
                    <Users className="w-4 h-4" />
                    <span>
                      Most Popular <strong className="font-black text-base">78.37%</strong> of
                      Customers Choose Quick Hiring
                    </span>
                  </span>
                </div>
              </div>

              {/* 2 Choice Cards */}
              <div className="p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-2 gap-5 bg-[#f8fafc]">
                {/* Card 1: Home cook / Domestic cook */}
                <button
                  type="button"
                  onClick={() => switchFlow('homecook')}
                  className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#078f80] transition-all cursor-pointer flex flex-col"
                >
                  <div className="relative h-44 w-full overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"
                      alt="Home cook / Domestic cook"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-[#077f54] text-white flex items-center justify-center shadow-md">
                      <HomeIcon className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-extrabold text-[#0b2545] text-[17px]">
                        Home cook / Domestic cook
                      </h3>
                      <p className="text-xs text-slate-500 font-semibold mt-0.5">
                        Male and Female · 10/24 hr
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-[#077f54] text-white flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                {/* Card 2: Commercial Staff Hiring */}
                <button
                  type="button"
                  onClick={() => switchFlow('commercial')}
                  className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#078f80] transition-all cursor-pointer flex flex-col"
                >
                  <div className="relative h-44 w-full overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80"
                      alt="Commercial Staff Hiring"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-[#077f54] text-white flex items-center justify-center shadow-md">
                      <UtensilsCrossed className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-extrabold text-[#0b2545] text-[17px]">
                        Commercial Staff Hiring
                      </h3>
                      <p className="text-xs text-slate-500 font-semibold mt-0.5">
                        Chef | Helper | Waiter | Captain
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-[#077f54] text-white flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* ================= STAGE 1 & 2: 3-STEP QUICK HIRING WIZARD ================= */}
          {(flow === 'homecook' || flow === 'commercial') && (
            <div className={`relative w-full max-w-[960px] bg-[#f4f7fc] rounded-[24px] shadow-2xl flex flex-col overflow-hidden ${inlinePage ? '' : 'max-h-[94dvh]'}`}>
              {/* Topbar */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white border-b border-slate-200 shrink-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => switchFlow('selector')}
                    className="border border-slate-200 bg-white hover:bg-slate-50 rounded-xl px-3.5 py-2 text-[#194078] font-extrabold text-xs sm:text-[13px] cursor-pointer"
                  >
                    ← All Services
                  </button>
                  <span className="bg-[#078f80] text-white rounded-xl px-3.5 py-2 font-extrabold text-xs sm:text-[13px]">
                    {flow === 'homecook' ? '⚡ Quick Hiring' : '🏨 Commercial Hiring'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-lg cursor-pointer"
                >
                  ×
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto px-4 sm:px-7 py-5 space-y-5">
                {/* Intro */}
                <div className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-[#e5edff] grid place-items-center text-2xl mx-auto mb-2">
                    👋
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#172554]">
                    {flow === 'homecook' ? 'Quick Hiring' : "Let's build your team!"}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#7d8aa5] mt-1">
                    {flow === 'homecook'
                      ? 'Tell us what kind of home cook you need and customise your service support.'
                      : 'Tell us about your commercial staff requirements.'}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="flex max-w-[680px] mx-auto pt-1 pb-2">
                  {(flow === 'homecook'
                    ? ['Cook Requirement', 'Customise Package', 'Login & Summary']
                    : ['Staff Requirements', 'Customise Package', 'Review & Booking']
                  ).map((label, idx) => {
                    const num = (idx + 1) as 1 | 2 | 3;
                    const active = step === num;
                    const done = step > num;
                    return (
                      <div key={label} className="w-1/3 text-center relative">
                        {idx > 0 && (
                          <div
                            className={`absolute h-[3px] top-5 -left-1/2 w-full ${
                              done || active ? 'bg-[#078f80]' : 'bg-[#dce3ed]'
                            }`}
                          />
                        )}
                        <div
                          className={`relative z-10 w-10 h-10 rounded-full border-2 mx-auto mb-1.5 grid place-items-center text-sm font-extrabold ${
                            active || done
                              ? 'bg-[#078f80] border-[#078f80] text-white'
                              : 'bg-white border-[#dce3ed] text-[#96a1b5]'
                          }`}
                        >
                          {done ? '✓' : num}
                        </div>
                        <span
                          className={`block text-[11px] font-extrabold ${
                            active || done ? 'text-[#08796f]' : 'text-[#96a1b5]'
                          }`}
                        >
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* ================= STEP 1: HOME COOK ================= */}
                {flow === 'homecook' && step === 1 && (
                  <section className="bg-white border border-[#e0e7f1] rounded-[22px] p-5 sm:p-6 shadow-xs">
                    <div className="flex items-center justify-between border-b border-[#e8edf5] pb-3.5 mb-5">
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#172554]">
                        Cook Requirement Details
                      </h3>
                      <span className="bg-[#effbf8] text-[#08796f] rounded-full px-3 py-1.5 text-[11px] font-extrabold">
                        STEP 01 / 03
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { label: 'Cook Category', field: 'category' as const, val: homeCategory },
                        { label: 'Gender Preference', field: 'gender' as const, val: homeGender },
                        { label: 'Service Duration', field: 'duration' as const, val: homeDuration },
                        { label: 'Food Preference', field: 'food' as const, val: homeFood },
                        { label: 'No. of Family Members', field: 'family' as const, val: homeFamily },
                        { label: 'Food Facility', field: 'facility' as const, val: homeFacility },
                      ].map((item) => (
                        <div key={item.field}>
                          <label className="block text-[13px] font-extrabold text-[#31415f] mb-1.5">
                            {item.label} <span className="text-red-500">*</span>
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setPickerState({
                                type: 'home',
                                field: item.field,
                                tempValue: item.val,
                              })
                            }
                            className="w-full min-h-[50px] border border-[#d8e1ee] rounded-[14px] bg-white px-4 py-3 flex items-center justify-between text-left text-sm font-bold text-[#1f2d49] hover:border-[#078f80] cursor-pointer"
                          >
                            <span>{item.val}</span>
                            <span className="text-slate-400 text-lg leading-none">⌄</span>
                          </button>
                        </div>
                      ))}

                      {/* City */}
                      <div className="relative">
                        <label className="block text-[13px] font-extrabold text-[#31415f] mb-1.5">
                          City <span className="text-red-500">*</span>
                        </label>
                        <input
                          value={homeCity}
                          onChange={(e) => {
                            setHomeCity(e.target.value);
                            setShowCitySug(true);
                          }}
                          onFocus={() => setShowCitySug(true)}
                          onBlur={() => setTimeout(() => setShowCitySug(false), 180)}
                          placeholder="Search city / area"
                          className="w-full min-h-[50px] border border-[#d8e1ee] rounded-[14px] px-4 py-3 text-sm font-semibold text-[#1f2d49] outline-none focus:border-[#5277ff]"
                        />
                        {showCitySug && filteredCitySuggestions.length > 0 && (
                          <div className="absolute z-30 left-0 right-0 top-full mt-1 bg-white border border-[#dce4f0] rounded-xl shadow-lg p-1.5 max-h-56 overflow-y-auto">
                            {filteredCitySuggestions.map((s) => (
                              <button
                                key={`${s.city}-${s.state}`}
                                type="button"
                                onMouseDown={() => {
                                  setHomeCity(s.city);
                                  setShowCitySug(false);
                                }}
                                className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#f0fbf8] text-xs font-semibold text-[#263653]"
                              >
                                📍 {s.city}
                                <span className="block text-[11px] text-slate-400 font-normal">
                                  {s.state}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Complete Address */}
                      <div className="relative">
                        <label className="block text-[13px] font-extrabold text-[#31415f] mb-1.5">
                          Complete Address <span className="text-red-500">*</span>
                        </label>
                        <div className="flex gap-2">
                          <input
                            value={homeAddress}
                            onChange={(e) => {
                              setHomeAddress(e.target.value);
                              setShowAddrSug(true);
                            }}
                            onFocus={() => setShowAddrSug(true)}
                            onBlur={() => setTimeout(() => setShowAddrSug(false), 180)}
                            placeholder="Enter house no., street, locality"
                            className="flex-1 min-w-0 min-h-[50px] border border-[#d8e1ee] rounded-[14px] px-4 py-3 text-sm font-semibold text-[#1f2d49] outline-none focus:border-[#5277ff]"
                          />
                          <button
                            type="button"
                            disabled={locating}
                            onClick={() => handleUseMyLocation('home')}
                            className="border border-[#cbd9ea] bg-[#f7fbff] hover:bg-[#eaf3ff] text-[#24518c] rounded-xl px-3.5 text-xs font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-60"
                          >
                            {locating ? '◎ Locating...' : '◎ Use my location'}
                          </button>
                        </div>
                        {showAddrSug && filteredAddrSuggestions.length > 0 && (
                          <div className="absolute z-30 left-0 right-0 top-full mt-1 bg-white border border-[#dce4f0] rounded-xl shadow-lg p-1.5 max-h-56 overflow-y-auto">
                            {filteredAddrSuggestions.map((s, idx) => (
                              <button
                                key={`${s.address}-${idx}`}
                                type="button"
                                onMouseDown={() => {
                                  if (s.city) setHomeCity(s.city);
                                  setHomeAddress(s.address);
                                  setShowAddrSug(false);
                                }}
                                className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#f0fbf8] text-xs font-semibold text-[#263653]"
                              >
                                📍 {s.label}
                                <span className="block text-[11px] text-slate-400 font-normal">
                                  {s.address}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 bg-[#f0f7ff] border border-[#c9ddff] text-[#31549c] rounded-xl px-4 py-3 text-xs leading-relaxed">
                      Zomocook provides full-time domestic cook hiring for 10-hour day shifts and
                      24-hour live-in requirements.
                    </div>
                  </section>
                )}

                {/* ================= STEP 1: COMMERCIAL ================= */}
                {flow === 'commercial' && step === 1 && (
                  <section className="bg-white border border-[#e0e7f1] rounded-[22px] p-5 sm:p-6 shadow-xs">
                    <div className="flex items-center justify-between border-b border-[#e8edf5] pb-3.5 mb-5">
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#172554]">
                        Commercial Staff Requirements
                      </h3>
                      <span className="bg-[#effbf8] text-[#08796f] rounded-full px-3 py-1.5 text-[11px] font-extrabold">
                        STEP 01 / 03
                      </span>
                    </div>

                    <div className="space-y-4">
                      {commStaff.map((s, idx) => (
                        <div
                          key={idx}
                          className="border border-[#dce5f2] rounded-2xl p-4 bg-[#fbfcff]"
                        >
                          <div className="flex items-center justify-between bg-[#111827] text-white px-4 py-2.5 rounded-xl mb-4 text-xs font-extrabold">
                            <span>🏨 Staff Requirement {idx + 1}</span>
                            {commStaff.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setCommStaff((prev) => prev.filter((_, i) => i !== idx))
                                }
                                className="bg-[#364152] hover:bg-rose-600 text-white rounded-lg px-2.5 py-1 text-[11px] font-extrabold cursor-pointer"
                              >
                                Remove
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[13px] font-extrabold text-[#31415f] mb-1.5">
                                Service Category <span className="text-red-500">*</span>
                              </label>
                              <button
                                type="button"
                                onClick={() =>
                                  setPickerState({
                                    type: 'comm-staff',
                                    index: idx,
                                    field: 'category',
                                    tempValue: s.category,
                                  })
                                }
                                className="w-full min-h-[50px] border border-[#d8e1ee] rounded-[14px] bg-white px-4 py-3 flex items-center justify-between text-left text-sm font-bold text-[#1f2d49] cursor-pointer"
                              >
                                <span>{s.category}</span>
                                <span className="text-slate-400 text-lg">⌄</span>
                              </button>
                            </div>

                            <div>
                              <label className="block text-[13px] font-extrabold text-[#31415f] mb-1.5">
                                Choose Staff Role / Position <span className="text-red-500">*</span>
                              </label>
                              <button
                                type="button"
                                onClick={() =>
                                  setPickerState({
                                    type: 'comm-staff',
                                    index: idx,
                                    field: 'role',
                                    tempValue: s.role,
                                  })
                                }
                                className="w-full min-h-[50px] border border-[#d8e1ee] rounded-[14px] bg-white px-4 py-3 flex items-center justify-between text-left text-sm font-bold text-[#1f2d49] cursor-pointer"
                              >
                                <span>{s.role}</span>
                                <span className="text-slate-400 text-lg">⌄</span>
                              </button>
                            </div>

                            <div>
                              <label className="block text-[13px] font-extrabold text-[#31415f] mb-1.5">
                                No. of Staff <span className="text-red-500">*</span>
                              </label>
                              <div className="w-full min-h-[50px] border border-[#d8e1ee] rounded-[14px] bg-white px-4 py-2 flex items-center justify-between text-sm font-bold text-[#1f2d49]">
                                <span>Number of staff</span>
                                <div className="flex items-center gap-3">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setCommStaff((prev) =>
                                        prev.map((item, i) =>
                                          i === idx
                                            ? { ...item, count: Math.max(1, item.count - 1) }
                                            : item
                                        )
                                      )
                                    }
                                    className="w-8 h-8 border border-[#cdd9e8] rounded-lg font-extrabold text-[#08796f]"
                                  >
                                    −
                                  </button>
                                  <strong className="min-w-[18px] text-center">{s.count}</strong>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setCommStaff((prev) =>
                                        prev.map((item, i) =>
                                          i === idx
                                            ? { ...item, count: Math.min(100, item.count + 1) }
                                            : item
                                        )
                                      )
                                    }
                                    className="w-8 h-8 border border-[#cdd9e8] rounded-lg font-extrabold text-[#08796f]"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            </div>

                            <div>
                              <label className="block text-[13px] font-extrabold text-[#31415f] mb-1.5">
                                Salary Range <span className="text-red-500">*</span>
                              </label>
                              <button
                                type="button"
                                onClick={() =>
                                  setPickerState({
                                    type: 'comm-staff',
                                    index: idx,
                                    field: 'salary',
                                    tempValue: s.salary,
                                  })
                                }
                                className="w-full min-h-[50px] border border-[#d8e1ee] rounded-[14px] bg-white px-4 py-3 flex items-center justify-between text-left text-sm font-bold text-[#1f2d49] cursor-pointer"
                              >
                                <span>{s.salary}</span>
                                <span className="text-slate-400 text-lg">⌄</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const firstCat = dynCommCategories[0] || 'Kitchen Staff';
                        const firstRole = dynCommRoles[firstCat]?.[0] || 'Executive Chef';
                        const defaultSalary = dynSalaryRanges[1] || dynSalaryRanges[0] || '₹15,000 – ₹20,000 / month';
                        setCommStaff((prev) => [
                          ...prev,
                          {
                            category: firstCat,
                            role: firstRole,
                            count: 1,
                            salary: defaultSalary,
                          },
                        ]);
                      }}
                      className="w-full mt-4 border border-dashed border-[#0aa38e] bg-[#f5fffc] hover:bg-[#eaf9f6] text-[#08796f] rounded-2xl py-3.5 font-extrabold text-sm cursor-pointer"
                    >
                      ＋ Add More Staff Requirement
                    </button>

                    <div className="mt-4">
                      <label className="block text-[13px] font-extrabold text-[#31415f] mb-1.5">
                        Food / Stay Facility <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setPickerState({ type: 'comm-facility', tempValue: commFacility })
                        }
                        className="w-full min-h-[50px] border border-[#d8e1ee] rounded-[14px] bg-white px-4 py-3 flex items-center justify-between text-left text-sm font-bold text-[#1f2d49] cursor-pointer"
                      >
                        <span>{commFacility}</span>
                        <span className="text-slate-400 text-lg">⌄</span>
                      </button>
                    </div>

                    <div className="mt-4 bg-[#f0f7ff] border border-[#c9ddff] text-[#31549c] rounded-xl px-4 py-3 text-xs leading-relaxed">
                      Add each position separately. You can select a different staff category, role,
                      quantity and salary range for every requirement.
                    </div>
                  </section>
                )}

                {/* ================= STEP 2: CUSTOMISE PACKAGE ================= */}
                {step === 2 && (
                  <section className="bg-white border border-[#e0e7f1] rounded-[22px] p-5 sm:p-6 shadow-xs">
                    <div className="flex items-center justify-between border-b border-[#e8edf5] pb-3.5 mb-3">
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#172554]">
                        {flow === 'homecook'
                          ? 'Activate Service Support Package'
                          : 'Customise Your Service Package'}
                      </h3>
                      <span className="bg-[#effbf8] text-[#08796f] rounded-full px-3 py-1.5 text-[11px] font-extrabold">
                        STEP 02 / 03
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#7d8aa5] mb-4">
                      Select the services you need. You can add the number of trials, replacements
                      and support duration below.
                      {flow === 'commercial' && staffMultiplier > 1 && (
                        <span className="ml-1.5 inline-block bg-[#eaf9f6] text-[#08796f] border border-[#cceee5] rounded-full px-2.5 py-0.5 text-[11px] font-extrabold">
                          Charges below are per staff × {staffMultiplier} Staff
                        </span>
                      )}
                    </p>

                    <div className="space-y-3">
                      {/* 1. Profile Shortlisting */}
                      <div className="border-2 border-[#078f80] bg-[#f3fbf9] rounded-2xl p-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="w-11 h-11 rounded-xl bg-[#edf3ff] grid place-items-center text-xl shrink-0">
                            {flow === 'homecook' ? '👥' : '📋'}
                          </span>
                          <div>
                            <h4 className="font-extrabold text-[#172554] text-sm sm:text-base">
                              Multiple Profile Shortlisting
                            </h4>
                            <p className="text-xs text-[#7d8aa5]">
                              Receive suitable profiles based on your requirement.
                            </p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="inline-flex items-center gap-1 bg-[#eaf9f6] text-[#08796f] border border-[#cceee5] rounded-full px-2.5 py-1 text-[10px] font-extrabold">
                            ✓ Compulsory
                          </span>
                          <div className="font-extrabold text-[#08796f] text-base mt-1">
                            {formatMoney(499 * staffMultiplier)}
                          </div>
                        </div>
                      </div>

                      {/* 2. Trials */}
                      <div className="border border-[#dce5f2] bg-white rounded-2xl p-4 flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <span className="w-11 h-11 rounded-xl bg-[#edf3ff] grid place-items-center text-xl shrink-0">
                              🤝
                            </span>
                            <div>
                              <h4 className="font-extrabold text-[#172554] text-sm sm:text-base">
                                Interview &amp; Trials Coordination
                              </h4>
                              <p className="text-xs text-[#7d8aa5]">
                                Coordination for candidate interviews and skill trials.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-3 sm:ml-14">
                            <span className="text-[11px] font-bold text-[#7d8aa5]">
                              ₹999 per trial
                            </span>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setTrialsQty((q) => Math.max(1, q - 1))}
                                className="w-8 h-8 border border-[#cdd9e8] rounded-lg font-extrabold text-[#08796f]"
                              >
                                −
                              </button>
                              <strong className="min-w-[18px] text-center text-sm">
                                {trialsQty}
                              </strong>
                              <button
                                type="button"
                                onClick={() =>
                                  setTrialsQty((q) =>
                                    Math.min(flow === 'homecook' ? 12 : 30, q + 1)
                                  )
                                }
                                className="w-8 h-8 border border-[#cdd9e8] rounded-lg font-extrabold text-[#08796f]"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="font-extrabold text-[#08796f] text-base shrink-0">
                          {formatMoney(trialsQty * 999 * staffMultiplier)}
                        </div>
                      </div>

                      {/* 3. Document Verification */}
                      <div className="border-2 border-[#078f80] bg-[#f3fbf9] rounded-2xl p-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="w-11 h-11 rounded-xl bg-[#edf3ff] grid place-items-center text-xl shrink-0">
                            📄
                          </span>
                          <div>
                            <h4 className="font-extrabold text-[#172554] text-sm sm:text-base">
                              Document Verification
                            </h4>
                            <p className="text-xs text-[#7d8aa5]">
                              Basic identity and document verification coordination.
                            </p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="inline-flex items-center gap-1 bg-[#eaf9f6] text-[#08796f] border border-[#cceee5] rounded-full px-2.5 py-1 text-[10px] font-extrabold">
                            ✓ Compulsory
                          </span>
                          <div className="font-extrabold text-[#08796f] text-base mt-1">
                            {formatMoney(999 * staffMultiplier)}
                          </div>
                        </div>
                      </div>

                      {/* 4. Replacement Support */}
                      <div className="border border-[#dce5f2] bg-white rounded-2xl p-4 flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <span className="w-11 h-11 rounded-xl bg-[#edf3ff] grid place-items-center text-xl shrink-0">
                              🔁
                            </span>
                            <div>
                              <h4 className="font-extrabold text-[#172554] text-sm sm:text-base">
                                Replacement Support
                              </h4>
                              <p className="text-xs text-[#7d8aa5]">
                                Choose how many replacement support requests you want.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-3 sm:ml-14">
                            <span className="text-[11px] font-bold text-[#7d8aa5]">
                              ₹499 per replacement
                            </span>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setReplacementsQty((q) => Math.max(1, q - 1))}
                                className="w-8 h-8 border border-[#cdd9e8] rounded-lg font-extrabold text-[#08796f]"
                              >
                                −
                              </button>
                              <strong className="min-w-[18px] text-center text-sm">
                                {replacementsQty}
                              </strong>
                              <button
                                type="button"
                                onClick={() =>
                                  setReplacementsQty((q) =>
                                    Math.min(flow === 'homecook' ? 12 : 30, q + 1)
                                  )
                                }
                                className="w-8 h-8 border border-[#cdd9e8] rounded-lg font-extrabold text-[#08796f]"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="font-extrabold text-[#08796f] text-base shrink-0">
                          {formatMoney(replacementsQty * 499 * staffMultiplier)}
                        </div>
                      </div>

                      {/* 5. Support Duration */}
                      <div className="border border-[#dce5f2] bg-white rounded-2xl p-4 flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <span className="w-11 h-11 rounded-xl bg-[#edf3ff] grid place-items-center text-xl shrink-0">
                              🛡️
                            </span>
                            <div>
                              <h4 className="font-extrabold text-[#172554] text-sm sm:text-base">
                                Zomocook Support Duration
                              </h4>
                              <p className="text-xs text-[#7d8aa5]">
                                Ongoing assistance during your selected support period.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-3 sm:ml-14">
                            <span className="text-[11px] font-bold text-[#7d8aa5]">
                              ₹999 per month
                            </span>
                            <select
                              value={monthsQty}
                              onChange={(e) => setMonthsQty(Number(e.target.value))}
                              className="border border-[#cdd9e8] rounded-lg px-3 py-1.5 text-xs font-extrabold text-[#1f2d49]"
                            >
                              {[1, 2, 3, 6, 9, 12].map((m) => (
                                <option key={m} value={m}>
                                  {m} Month{m > 1 ? 's' : ''}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div className="font-extrabold text-[#08796f] text-base shrink-0">
                          {formatMoney(monthsQty * 999 * staffMultiplier)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 bg-[#f0f7ff] border border-[#c9ddff] text-[#31549c] rounded-xl px-4 py-3 text-xs leading-relaxed">
                      <b>Compulsory services:</b> Multiple Profile Shortlisting and Document
                      Verification are included in every Quick Hiring package. Profile shortlisting
                      will begin within 30 minutes of successful package activation.
                    </div>
                  </section>
                )}

                {/* ================= STEP 3: LOGIN & SUMMARY ================= */}
                {step === 3 && (
                  <section className="bg-white border border-[#e0e7f1] rounded-[22px] p-5 sm:p-6 shadow-xs">
                    <div className="flex items-center justify-between border-b border-[#e8edf5] pb-3.5 mb-4">
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#172554]">
                        {flow === 'homecook' ? 'Login to View Booking Summary' : 'Review & Booking'}
                      </h3>
                      <span className="bg-[#effbf8] text-[#08796f] rounded-full px-3 py-1.5 text-[11px] font-extrabold">
                        STEP 03 / 03
                      </span>
                    </div>

                    {!isLogged ? (
                      <div className="border border-[#e0e8f3] rounded-2xl p-5 sm:p-6 bg-[#fbfcff] max-w-[500px] mx-auto">
                        <h4 className="text-lg font-extrabold text-[#172554] mb-1">
                          Login to Continue
                        </h4>
                        <p className="text-xs sm:text-sm text-[#7d8aa5] mb-4">
                          Verify your mobile number and enter your details to unlock the booking summary.
                        </p>

                        {otpError && (
                          <div className="mb-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl px-3.5 py-2.5 text-xs font-bold">
                            {otpError}
                          </div>
                        )}

                        {loginStage === 'phone' && (
                          <div className="space-y-3">
                            <label className="block text-xs font-extrabold text-[#31415f]">
                              Mobile Number
                            </label>
                            <input
                              value={mobile}
                              onChange={(e) => setMobile(e.target.value)}
                              maxLength={10}
                              inputMode="numeric"
                              placeholder="10-digit mobile number"
                              className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-sm font-bold bg-white"
                            />
                            <button
                              type="button"
                              disabled={otpLoading}
                              onClick={handleSendOtp}
                              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#078a7b] to-[#079f8b] text-white font-extrabold text-sm cursor-pointer disabled:opacity-60"
                            >
                              {otpLoading ? 'Sending OTP...' : 'Send OTP'}
                            </button>
                          </div>
                        )}

                        {loginStage === 'otp' && (
                          <div className="space-y-3">
                            <div className="bg-[#f0faf5] border border-[#cceee0] text-[#08796f] rounded-xl px-3.5 py-2.5 text-xs font-bold">
                              We have sent a 6-digit OTP to{' '}
                              <span className="font-extrabold">
                                +91 {mobile.trim().slice(0, 3)}*****{mobile.trim().slice(-2)}
                              </span>
                            </div>
                            <label className="block text-xs font-extrabold text-[#31415f]">Enter OTP</label>
                            <input
                              value={otp}
                              onChange={(e) => setOtp(e.target.value)}
                              maxLength={6}
                              inputMode="numeric"
                              placeholder="••••••"
                              className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-lg font-bold tracking-[6px] text-center bg-white"
                            />
                            <button
                              type="button"
                              disabled={otpLoading}
                              onClick={handleVerifyOtp}
                              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#078a7b] to-[#079f8b] text-white font-extrabold text-sm cursor-pointer disabled:opacity-60"
                            >
                              {otpLoading ? 'Verifying...' : 'Verify Mobile Number'}
                            </button>
                            <button
                              type="button"
                              disabled={otpLoading}
                              onClick={handleSendOtp}
                              className="w-full py-2 text-xs font-bold text-[#078f80] hover:underline cursor-pointer disabled:opacity-50"
                            >
                              Resend OTP
                            </button>
                          </div>
                        )}

                        {loginStage === 'details' && (
                          <div className="space-y-3">
                            {flow === 'homecook' ? (
                              <div>
                                <label className="block text-xs font-extrabold text-[#31415f] mb-1">
                                  Your Full Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                  value={customerName}
                                  onChange={(e) => setCustomerName(e.target.value)}
                                  placeholder="Enter your full name"
                                  className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-sm font-semibold bg-white"
                                />
                              </div>
                            ) : (
                              <>
                                <div>
                                  <label className="block text-xs font-extrabold text-[#31415f] mb-1">
                                    Restaurant Name / Party Name <span className="text-red-500">*</span>
                                  </label>
                                  <input
                                    value={businessName}
                                    onChange={(e) => setBusinessName(e.target.value)}
                                    placeholder="Enter restaurant, hotel, cafe or party name"
                                    className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-sm font-semibold bg-white"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-extrabold text-[#31415f] mb-1">
                                    City <span className="text-red-500">*</span>
                                  </label>
                                  <input
                                    value={businessCity}
                                    onChange={(e) => setBusinessCity(e.target.value)}
                                    placeholder="Enter city (e.g. Lucknow, Delhi, Mumbai)"
                                    className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-sm font-semibold bg-white"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-extrabold text-[#31415f] mb-1">
                                    Complete Address <span className="text-red-500">*</span>
                                  </label>
                                  <div className="flex gap-2">
                                    <input
                                      value={businessAddress}
                                      onChange={(e) => setBusinessAddress(e.target.value)}
                                      placeholder="Enter complete venue address"
                                      className="flex-1 min-w-0 border border-[#d8e1ee] rounded-xl px-3.5 py-3 text-sm font-semibold bg-white"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => handleUseMyLocation('commercial')}
                                      className="border border-[#cfe2dd] bg-[#f5fffc] text-[#08796f] rounded-xl px-3 text-xs font-extrabold whitespace-nowrap cursor-pointer"
                                    >
                                      ⌖ Use Location
                                    </button>
                                  </div>
                                </div>
                              </>
                            )}

                            <div>
                              <label className="block text-xs font-extrabold text-[#31415f] mb-1">
                                Email Address <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="email"
                                value={customerEmail}
                                onChange={(e) => setCustomerEmail(e.target.value)}
                                placeholder="Enter email for booking confirmation"
                                className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-sm font-semibold bg-white"
                              />
                            </div>

                            <button
                              type="button"
                              onClick={handleSaveDetails}
                              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#078a7b] to-[#079f8b] text-white font-extrabold text-sm cursor-pointer"
                            >
                              Continue to Booking Summary →
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Booking Summary */}
                        <div className="border border-[#e0e8f3] rounded-2xl p-4 bg-[#fbfcff]">
                          <div className="flex items-center justify-between border-b border-[#e8edf5] pb-2.5 mb-2">
                            <h4 className="font-extrabold text-[#172554] text-base">
                              Booking Summary
                            </h4>
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="border border-[#cfe2dd] bg-[#f3fbf9] text-[#08796f] rounded-lg px-2.5 py-1 text-xs font-extrabold cursor-pointer"
                            >
                              ✎ Edit
                            </button>
                          </div>
                          {(flow === 'homecook'
                            ? [
                                ['Customer Name', customerName],
                                ['Mobile Number', `+91 ${mobile}`],
                                ['Email Address', customerEmail],
                                ['Cook Category', homeCategory],
                                ['Gender Preference', homeGender],
                                ['Service Duration', homeDuration],
                                ['Food Preference', homeFood],
                                ['No. of Family Members', homeFamily],
                                ['Food & Accommodation', homeFacility],
                                ['City', homeCity || 'Lucknow'],
                                ['Complete Address', homeAddress || '—'],
                              ]
                            : [
                                ['Mobile Number', `+91 ${mobile}`],
                                ['Email Address', customerEmail],
                                ['Restaurant / Party Name', businessName],
                                ['Complete Address', businessAddress],
                                ...commStaff.map((s, i) => [
                                  `Requirement ${i + 1}`,
                                  `${s.category} · ${s.role} · ${s.count} staff · ${s.salary}`,
                                ]),
                                ['Food / Stay Facility', commFacility],
                              ]
                          ).map(([k, v]) => (
                            <div
                              key={k}
                              className="flex justify-between gap-3 py-2 border-b border-[#edf0f5] last:border-0 text-xs sm:text-[13px]"
                            >
                              <span className="text-[#7d8aa5]">{k}</span>
                              <strong className="text-right text-[#172554]">{v}</strong>
                            </div>
                          ))}
                        </div>

                        {/* Package Summary */}
                        <div className="border border-[#e0e8f3] rounded-2xl p-4 bg-[#fbfcff]">
                          <div className="flex items-center justify-between border-b border-[#e8edf5] pb-2.5 mb-2">
                            <h4 className="font-extrabold text-[#172554] text-base">
                              Package Summary
                            </h4>
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="border border-[#cfe2dd] bg-[#f3fbf9] text-[#08796f] rounded-lg px-2.5 py-1 text-xs font-extrabold cursor-pointer"
                            >
                              ✎ Edit
                            </button>
                          </div>
                          {packageRows.map((r) => (
                            <div
                              key={r.label}
                              className="flex justify-between gap-3 py-2 border-b border-[#edf0f5] last:border-0 text-xs sm:text-[13px]"
                            >
                              <span className="text-[#7d8aa5]">
                                {r.label} ×{' '}
                                {flow === 'commercial'
                                  ? `${staffMultiplier} Staff${r.qty > 1 ? ` × ${r.qty}` : ''}`
                                  : r.qty}
                              </span>
                              <strong className="text-[#172554]">
                                {formatMoney(r.qty * r.unitPrice * staffMultiplier)}
                              </strong>
                            </div>
                          ))}
                        </div>

                        {/* Payment Breakdown */}
                        <div className="border border-[#e0e8f3] rounded-2xl p-4 bg-[#fbfcff]">
                          <div className="flex justify-between py-2 border-b border-[#edf0f5] text-xs sm:text-[13px]">
                            <span className="text-[#7d8aa5]">Service package value</span>
                            <strong className="text-[#172554]">{formatMoney(subtotal)}</strong>
                          </div>
                          <div className="flex justify-between py-2 border-b border-[#edf0f5] text-xs sm:text-[13px]">
                            <span className="text-[#7d8aa5]">Coupon discount</span>
                            <strong className="text-emerald-700">
                              − {formatMoney(discountAmount)}
                            </strong>
                          </div>
                          <div className="flex justify-between py-2 border-b border-[#edf0f5] text-xs sm:text-[13px]">
                            <span className="text-[#7d8aa5]">Net service charges</span>
                            <strong className="text-[#172554]">{formatMoney(netCharges)}</strong>
                          </div>
                          <div className="flex justify-between py-2 border-b border-[#edf0f5] text-xs sm:text-[13px]">
                            <span className="text-[#7d8aa5]">GST (18%)</span>
                            <strong className="text-[#172554]">{formatMoney(gstAmount)}</strong>
                          </div>
                          <div className="flex justify-between py-2.5 text-sm font-extrabold">
                            <span className="text-[#172554]">Net payable including GST</span>
                            <strong className="text-[#08796f] text-base">
                              {formatMoney(totalPayable)}
                            </strong>
                          </div>
                        </div>

                        {/* Coupons */}
                        <div className="border border-dashed border-[#8bcfc1] bg-[#f5fffc] rounded-2xl p-4">
                          <h4 className="font-extrabold text-[#172554] text-sm">
                            🎁 Offers &amp; Coupons
                          </h4>
                          <p className="text-xs text-[#7d8aa5] mt-0.5 mb-3">
                            Apply an eligible coupon to get a discount on service charges.
                          </p>
                          <div className="flex gap-2">
                            <input
                              value={couponInput}
                              onChange={(e) => setCouponInput(e.target.value)}
                              placeholder="Enter coupon code"
                              className="flex-1 min-w-0 border border-[#d8e1ee] rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-white"
                            />
                            <button
                              type="button"
                              onClick={() => handleApplyCoupon()}
                              className="bg-[#078f80] text-white rounded-xl px-4 font-extrabold text-xs cursor-pointer"
                            >
                              Apply
                            </button>
                          </div>
                          <div className="flex gap-2 flex-wrap mt-2.5">
                            {['ZOMO10', 'ZOMO15', 'ZOMO20'].map((c) => (
                              <button
                                key={c}
                                type="button"
                                onClick={() => handleApplyCoupon(c)}
                                className="border border-[#cde8e1] bg-white text-[#08796f] rounded-full px-3 py-1 text-[11px] font-extrabold cursor-pointer"
                              >
                                {c} · {c === 'ZOMO10' ? '10%' : c === 'ZOMO15' ? '15%' : '20%'} OFF
                              </button>
                            ))}
                          </div>
                          {couponMsg && (
                            <p className="text-xs font-bold text-[#08796f] mt-2">{couponMsg}</p>
                          )}
                        </div>

                        <div className="bg-[#f0f7ff] border border-[#c9ddff] text-[#31549c] rounded-xl px-4 py-3 text-xs leading-relaxed">
                          <b>📋 Hiring Timeline:</b> Profile shortlisting will begin within 30
                          minutes of successful package activation.
                        </div>

                        {/* Choose Your Payment Plan (50% Advance vs 100% Full with Extra 10% OFF) */}
                        <div className="border border-[#e0e8f3] rounded-2xl p-4 sm:p-5 bg-white space-y-4">
                          <div>
                            <h4 className="font-extrabold text-[#172554] text-base sm:text-lg">
                              💳 Choose Your Payment Plan
                            </h4>
                            <p className="text-xs text-[#7d8aa5] mt-0.5">
                              Choose partial payment for flexibility or pay in full to unlock an additional 10% discount.
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <button
                              type="button"
                              onClick={() => setPaymentPlan('50')}
                              className={`text-left rounded-2xl p-4 transition-all cursor-pointer border ${
                                paymentPlan === '50'
                                  ? 'border-2 border-[#079782] bg-[#f2fffc] shadow-xs'
                                  : 'border-[#dce5ef] bg-white hover:border-[#079782]/50'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                    paymentPlan === '50'
                                      ? 'border-[#079782] bg-[#079782]'
                                      : 'border-slate-300 bg-white'
                                  }`}
                                >
                                  {paymentPlan === '50' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                                </span>
                                <span className="font-extrabold text-[#172554] text-sm sm:text-[15px]">
                                  50% Advance Payment
                                </span>
                              </div>
                              <div className="text-2xl font-extrabold text-[#079782] mt-2.5">
                                {formatMoney(advance50Amount)}
                              </div>
                              <p className="text-[11.5px] text-[#7d8aa5] mt-1 leading-relaxed">
                                Pay 50% now to confirm your booking. Pay the remaining 50% after successful staff joining.
                              </p>
                              <span className="inline-block mt-2.5 bg-[#d8f8ee] text-[#008875] px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide">
                                Flexible Payment
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setPaymentPlan('100')}
                              className={`text-left rounded-2xl p-4 transition-all cursor-pointer border ${
                                paymentPlan === '100'
                                  ? 'border-2 border-[#079782] bg-[#f2fffc] shadow-xs'
                                  : 'border-[#dce5ef] bg-white hover:border-[#079782]/50'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span
                                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                    paymentPlan === '100'
                                      ? 'border-[#079782] bg-[#079782]'
                                      : 'border-slate-300 bg-white'
                                  }`}
                                >
                                  {paymentPlan === '100' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                                </span>
                                <span className="font-extrabold text-[#172554] text-sm sm:text-[15px]">
                                  100% Full Payment
                                </span>
                              </div>
                              <div className="text-2xl font-extrabold text-[#079782] mt-2.5">
                                {formatMoney(fullPayAmount)}
                              </div>
                              <p className="text-[11.5px] text-[#7d8aa5] mt-1 leading-relaxed">
                                Pay the full discounted amount now. No balance will remain after joining.
                              </p>
                              <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                                <span className="inline-block bg-[#d8f8ee] text-[#008875] px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide">
                                  Extra 10% OFF
                                </span>
                                <span className="text-[11px] font-extrabold text-[#079782]">
                                  You save {formatMoney(fullPaySavings)}
                                </span>
                              </div>
                            </button>
                          </div>

                          <div className="bg-[#f8fafc] border border-[#e5ebf3] rounded-xl p-3.5 space-y-2 text-xs sm:text-[13px]">
                            <div className="flex justify-between gap-3 py-1 border-b border-[#e6ebf2]">
                              <span className="text-[#64748b]">Total Service Charges (Including GST)</span>
                              <strong className="text-[#172554]">{formatMoney(totalPayable)}</strong>
                            </div>
                            {paymentPlan === '100' && (
                              <div className="flex justify-between gap-3 py-1 border-b border-[#e6ebf2]">
                                <span className="text-emerald-700 font-semibold">Full Payment Extra Discount (10%)</span>
                                <strong className="text-emerald-700">− {formatMoney(fullPaySavings)}</strong>
                              </div>
                            )}
                            <div className="flex justify-between gap-3 py-1 border-b border-[#e6ebf2]">
                              <span className="text-[#172554] font-bold">Payment Due Now</span>
                              <strong className="text-[#079782] font-extrabold">{formatMoney(dueNow)}</strong>
                            </div>
                            <div className="flex justify-between gap-3 py-1">
                              <span className="text-[#64748b]">Remaining After Staff Joining</span>
                              <strong className="text-[#172554]">{formatMoney(remainingAfterJoining)}</strong>
                            </div>
                          </div>

                          <div className="bg-[#eff6ff] border border-[#c9ddff] text-[#315a9c] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed">
                            {paymentPlan === '50' ? (
                              <>
                                📌 <strong>Payment Terms:</strong> 50% advance is required to confirm the booking. The remaining 50% ({formatMoney(remaining50Amount)}) is payable after successful staff joining.
                              </>
                            ) : (
                              <>
                                📌 <strong>Payment Terms:</strong> You have selected 100% full payment with an extra 10% discount. No balance will remain after staff joining.
                              </>
                            )}
                          </div>

                          <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={handleProceedPayment}
                            className="w-full py-4 rounded-xl bg-gradient-to-r from-[#078a7b] to-[#079f8b] text-white font-extrabold text-sm sm:text-base shadow-lg cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" /> Processing Booking...
                              </>
                            ) : (
                              `Proceed to Pay ${formatMoney(dueNow)} →`
                            )}
                          </button>

                          <p className="text-[11px] text-[#8a96ad] text-center">
                            By proceeding, you agree to Zomocook&apos;s Service Agreement and Payment Terms.
                          </p>
                        </div>
                      </div>
                    )}
                  </section>
                )}
              </div>

              {/* Bottom Sticky Nav */}
              <div className="px-4 sm:px-7 py-3 bg-white border-t border-slate-200 flex justify-end gap-3 shrink-0">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                    className="border border-[#dce4ef] bg-white text-[#52617b] rounded-xl px-5 py-3 font-extrabold text-sm cursor-pointer"
                  >
                    ← Back
                  </button>
                )}
                {step < 3 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (flow === 'homecook' && step === 1) {
                        if (!homeCity.trim()) {
                          Swal.fire({ icon: 'warning', title: 'City Required', text: 'Please enter or select your City.' });
                          return;
                        }
                        if (!homeAddress.trim()) {
                          Swal.fire({ icon: 'warning', title: 'Address Required', text: 'Please enter your Complete Address.' });
                          return;
                        }
                      }
                      setStep((s) => (s === 1 ? 2 : 3));
                    }}
                    className="bg-gradient-to-r from-[#078a7b] to-[#079f8b] text-white rounded-xl px-6 py-3 font-extrabold text-sm min-w-[160px] shadow-md cursor-pointer"
                  >
                    Continue →
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ================= VISUAL PICKER SHEET ================= */}
          {pickerState && (
            <div
              className="fixed inset-0 z-[940] bg-[#0d162a]/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
              onClick={(e) => {
                if (e.target === e.currentTarget) setPickerState(null);
              }}
            >
              <div className="w-full sm:max-w-[640px] max-h-[86vh] bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl">
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                  <h3 className="font-extrabold text-lg text-[#172554]">
                    {pickerState.type === 'home'
                      ? HOME_PICK_CONFIG[pickerState.field].title
                      : pickerState.type === 'comm-facility'
                      ? 'Select Food / Stay Facility'
                      : pickerState.field === 'category'
                      ? 'Select Service Category'
                      : pickerState.field === 'role'
                      ? 'Select Staff Role / Position'
                      : 'Select Salary Range'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setPickerState(null)}
                    className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 font-bold text-lg flex items-center justify-center cursor-pointer"
                  >
                    ×
                  </button>
                </div>

                {pickerState.type !== 'home' && (
                  <div className="px-4 pt-3 pb-2 border-b border-slate-100 bg-slate-50/70">
                    <input
                      type="text"
                      value={pickerSearch}
                      onChange={(e) => setPickerSearch(e.target.value)}
                      placeholder={
                        pickerState.type === 'comm-facility'
                          ? 'Search facility...'
                          : pickerState.field === 'category'
                          ? 'Search service category...'
                          : pickerState.field === 'role'
                          ? 'Search staff role / position...'
                          : 'Search salary range...'
                      }
                      className="w-full min-h-[42px] rounded-xl border border-[#d8e1ee] bg-white px-3.5 py-2 text-sm font-semibold text-[#1f2d49] focus:outline-none focus:border-[#078f80]"
                    />
                  </div>
                )}

                <div
                  className={`p-4 overflow-y-auto grid gap-2.5 ${
                    pickerState.type === 'home' &&
                    HOME_PICK_CONFIG[pickerState.field].layout === 'grid'
                      ? 'grid-cols-3'
                      : 'grid-cols-1'
                  }`}
                >
                  {pickerState.type === 'home'
                    ? HOME_PICK_CONFIG[pickerState.field].items.map((opt) => {
                        const selected = pickerState.tempValue === opt.value;
                        const isGrid = HOME_PICK_CONFIG[pickerState.field].layout === 'grid';
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              setPickerState({ ...pickerState, tempValue: opt.value })
                            }
                            className={`relative border rounded-2xl p-3 text-left transition cursor-pointer ${
                              selected
                                ? 'border-2 border-[#078f80] bg-[#f0fbf8]'
                                : 'border-[#dce4ef] bg-white'
                            } ${
                              isGrid
                                ? 'flex flex-col items-center text-center min-h-[140px]'
                                : 'flex items-center gap-3.5'
                            }`}
                          >
                            <span
                              className={`${
                                isGrid ? 'w-full h-14' : 'w-14 h-14 shrink-0'
                              } rounded-xl bg-[#eef4ff] grid place-items-center text-2xl`}
                            >
                              {opt.icon}
                            </span>
                            <div className="flex-1">
                              <strong className="block text-sm font-extrabold text-[#172554]">
                                {opt.value}{' '}
                                {opt.badge && (
                                  <span className="text-[10px] text-amber-600">{opt.badge}</span>
                                )}
                              </strong>
                              {opt.priceTag && (
                                <span className="inline-block bg-[#087d50] text-white rounded-full px-2 py-0.5 text-[10px] font-extrabold mt-1">
                                  {opt.priceTag}
                                </span>
                              )}
                              <small className="block text-[11px] text-slate-500 mt-1">
                                {opt.desc}
                              </small>
                              {opt.pills && (
                                <div className="text-[10px] text-[#08796f] font-bold mt-1.5">
                                  {opt.pills.join(' · ')}
                                </div>
                              )}
                            </div>
                            <span
                              className={`w-5 h-5 rounded-full shrink-0 ${
                                isGrid ? 'absolute top-2.5 right-2.5' : ''
                              } ${
                                selected ? 'border-[6px] border-[#078f80]' : 'border-2 border-slate-300'
                              }`}
                            />
                          </button>
                        );
                      })
                    : (() => {
                        const rawOptions =
                          pickerState.type === 'comm-facility'
                            ? FACILITY_OPTIONS
                            : pickerState.field === 'category'
                            ? dynCommCategories
                            : pickerState.field === 'role'
                            ? dynCommRoles[commStaff[pickerState.index].category] || Object.values(dynCommRoles).flat()
                            : dynSalaryRanges;
                        const q = pickerSearch.trim().toLowerCase();
                        const filtered = q
                          ? rawOptions.filter((val) => val.toLowerCase().includes(q))
                          : rawOptions;
                        if (filtered.length === 0) {
                          return (
                            <div className="py-8 text-center text-sm font-semibold text-slate-400">
                              No matching option found for &ldquo;{pickerSearch}&rdquo;
                            </div>
                          );
                        }
                        return filtered.map((val) => {
                          const selected = pickerState.tempValue === val;
                          return (
                            <button
                              key={val}
                              type="button"
                              onClick={() => setPickerState({ ...pickerState, tempValue: val })}
                              className={`border rounded-xl p-3.5 text-left font-bold text-sm flex items-center justify-between cursor-pointer ${
                                selected
                                  ? 'border-2 border-[#078f80] bg-[#f0fbf8]'
                                  : 'border-[#dce4ef] bg-white'
                              }`}
                            >
                              <span>{val}</span>
                              <span
                                className={`w-5 h-5 rounded-full ${
                                  selected ? 'border-[6px] border-[#078f80]' : 'border-2 border-slate-300'
                                }`}
                              />
                            </button>
                          );
                        });
                      })()}
                </div>

                <div className="p-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      if (pickerState.type === 'home') {
                        const v = pickerState.tempValue;
                        if (pickerState.field === 'category') setHomeCategory(v);
                        if (pickerState.field === 'gender') setHomeGender(v);
                        if (pickerState.field === 'duration') setHomeDuration(v);
                        if (pickerState.field === 'food') setHomeFood(v);
                        if (pickerState.field === 'family') setHomeFamily(v);
                        if (pickerState.field === 'facility') setHomeFacility(v);
                      } else if (pickerState.type === 'comm-facility') {
                        setCommFacility(pickerState.tempValue);
                      } else {
                        const { index, field, tempValue } = pickerState;
                        setCommStaff((prev) =>
                          prev.map((item, i) => {
                            if (i !== index) return item;
                            if (field === 'category') {
                              return {
                                ...item,
                                category: tempValue,
                                role: dynCommRoles[tempValue]?.[0] || item.role,
                              };
                            }
                            return { ...item, [field]: tempValue };
                          })
                        );
                      }
                      setPickerState(null);
                    }}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#078a7b] to-[#079f8b] text-white font-extrabold text-sm cursor-pointer"
                  >
                    ✓ &nbsp; Apply Selection
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ================= LOGIN / OTP MODAL ================= */}
          {showLoginModal && (
            <div className="fixed inset-0 z-[950] bg-[#0d162a]/60 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="w-full max-w-[440px] bg-white rounded-3xl p-6 shadow-2xl">
                <h3 className="text-xl font-extrabold text-[#172554] mb-1">Login to Continue</h3>
                <p className="text-xs sm:text-sm text-[#7d8aa5] mb-4">
                  Verify your mobile number and enter your details to unlock the booking summary.
                </p>

                {otpError && (
                  <div className="mb-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl px-3.5 py-2.5 text-xs font-bold">
                    {otpError}
                  </div>
                )}

                {loginStage === 'phone' && (
                  <div className="space-y-3">
                    <label className="block text-xs font-extrabold text-[#31415f]">
                      Mobile Number
                    </label>
                    <input
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      maxLength={10}
                      inputMode="numeric"
                      placeholder="10-digit mobile number"
                      className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-sm font-bold"
                    />
                    <button
                      type="button"
                      disabled={otpLoading}
                      onClick={handleSendOtp}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#078a7b] to-[#079f8b] text-white font-extrabold text-sm cursor-pointer disabled:opacity-60"
                    >
                      {otpLoading ? 'Sending OTP...' : 'Send OTP'}
                    </button>
                  </div>
                )}

                {loginStage === 'otp' && (
                  <div className="space-y-3">
                    <div className="bg-[#f0faf5] border border-[#cceee0] text-[#08796f] rounded-xl px-3.5 py-2.5 text-xs font-bold">
                      We have sent a 6-digit OTP to{' '}
                      <span className="font-extrabold">
                        +91 {mobile.trim().slice(0, 3)}*****{mobile.trim().slice(-2)}
                      </span>
                    </div>
                    <label className="block text-xs font-extrabold text-[#31415f]">Enter OTP</label>
                    <input
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      maxLength={6}
                      inputMode="numeric"
                      placeholder="••••••"
                      className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-lg font-bold tracking-[6px] text-center"
                    />
                    <button
                      type="button"
                      disabled={otpLoading}
                      onClick={handleVerifyOtp}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#078a7b] to-[#079f8b] text-white font-extrabold text-sm cursor-pointer disabled:opacity-60"
                    >
                      {otpLoading ? 'Verifying...' : 'Verify Mobile Number'}
                    </button>
                    <button
                      type="button"
                      disabled={otpLoading}
                      onClick={handleSendOtp}
                      className="w-full py-2 text-xs font-bold text-[#078f80] hover:underline cursor-pointer disabled:opacity-50"
                    >
                      Resend OTP
                    </button>
                  </div>
                )}

                {loginStage === 'details' && (
                  <div className="space-y-3">
                    {flow === 'homecook' ? (
                      <div>
                        <label className="block text-xs font-extrabold text-[#31415f] mb-1">
                          Your Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-sm font-semibold"
                        />
                      </div>
                    ) : (
                      <>
                        <div>
                          <label className="block text-xs font-extrabold text-[#31415f] mb-1">
                            Restaurant Name / Party Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            placeholder="Enter restaurant, hotel, cafe or party name"
                            className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-sm font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold text-[#31415f] mb-1">
                            City <span className="text-red-500">*</span>
                          </label>
                          <input
                            value={businessCity}
                            onChange={(e) => setBusinessCity(e.target.value)}
                            placeholder="Enter city (e.g. Lucknow, Delhi, Mumbai)"
                            className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-sm font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold text-[#31415f] mb-1">
                            Complete Address <span className="text-red-500">*</span>
                          </label>
                          <div className="flex gap-2">
                            <input
                              value={businessAddress}
                              onChange={(e) => setBusinessAddress(e.target.value)}
                              placeholder="Enter complete venue address"
                              className="flex-1 min-w-0 border border-[#d8e1ee] rounded-xl px-3.5 py-3 text-sm font-semibold"
                            />
                            <button
                              type="button"
                              onClick={() => handleUseMyLocation('commercial')}
                              className="border border-[#cfe2dd] bg-[#f5fffc] text-[#08796f] rounded-xl px-3 text-xs font-extrabold whitespace-nowrap cursor-pointer"
                            >
                              ⌖ Use Location
                            </button>
                          </div>
                        </div>
                      </>
                    )}

                    <div>
                      <label className="block text-xs font-extrabold text-[#31415f] mb-1">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="Enter email for booking confirmation"
                        className="w-full border border-[#d8e1ee] rounded-xl px-4 py-3 text-sm font-semibold"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveDetails}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#078a7b] to-[#079f8b] text-white font-extrabold text-sm cursor-pointer"
                    >
                      Continue to Booking Summary
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowLoginModal(false)}
                  className="w-full mt-2.5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <BookingSuccessModal
        isOpen={Boolean(successData)}
        data={successData}
        onClose={() => {
          setSuccessData(null);
          onClose();
        }}
      />
    </>
  );
}
