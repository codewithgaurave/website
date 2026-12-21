"use client";
import React, { useState, useEffect, useRef } from 'react';
import {
  X, Check, Plus, Trash2, ArrowRight, ArrowLeft,
  CheckCircle2, Loader2, Calendar, Utensils, Search,
  ChevronDown, Building2, Home as HomeIcon, Tag, Phone,
  AlertCircle, CheckCircle, Info, KeyRound, MapPin, LocateFixed, Navigation
} from 'lucide-react';
import Swal from 'sweetalert2';
import { getApiBaseUrl } from '@/lib/apiConfig';
import { notifyHiringAdmin } from '@/lib/notifyHiring';
import BookingSuccessModal, { BookingSuccessData } from './BookingSuccessModal';
import { INDIA_STATES_AND_DISTRICTS, ALL_INDIAN_STATES } from '@/lib/indiaData';
import { fetchSavedCustomerProfile, saveCustomerProfileLocal, SavedCustomerProfile } from '@/lib/customerProfileSync';
import {
  menuCatalog,
  primaryCuisineList,
  MenuItemCatalog,
} from './partyMenuCatalog';

export type ServiceTabType = 'commercial' | 'homecook' | 'daily' | 'party';

interface HotelStaffHiringModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: ServiceTabType;
}

// =========================================================================
// MASTER DROPDOWN OPTIONS (100% PARITY WITH FLUTTER APP post_job_screen.dart)
// =========================================================================
const commercialServiceCategories = [
  'Chef / Kitchen Staff',
  'Service & Managing Staff',
  'Cleaning and Other Staff'
];

const commercialPositionsByCategory: Record<string, string[]> = {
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
    'Head Chef/ Master Chef'
  ],
  'Service & Managing Staff': [
    'Managers',
    'Front Office Staff',
    'Captain / Service Representatives',
    'Bartendor',
    'Waiter/ Steward'
  ],
  'Cleaning and Other Staff': [
    'Kitchen Helper / Commis 3',
    'Dishwasher / Utility Staff',
    'Housekeeping / Cleaning Staff'
  ]
};

const commercialSalariesList = [
  '₹10,000 – ₹15,000/month',
  '₹15,000 – ₹25,000/month',
  '₹25,000 – ₹35,000/month',
  '₹35,000 – ₹50,000/month',
  '₹50,000 – ₹75,000/month',
  '₹75,000+/month',
  'Custom Range'
];

const commercialExpOptionsList = [
  'Fresher',
  '6 months – 1 year',
  '1 – 2 years',
  '2 – 3 years',
  '3 – 5 years',
  '5+ years',
  'Custom'
];

const joiningTypeOptions = [
  'Immediate',
  'Within 3 Days',
  'Within 1 Week',
  'Within 15 Days',
  'Within 1 Month',
  'Custom'
];

const leaveOptionsList = [
  'Paid Leave',
  '4 Days/Month',
  '2 Days/Month',
  '1 Day/Month'
];

const domesticCookPreferencesList = [
  'Basic Cook ( Home style Food- Less Experience @14k-18k/Month)',
  'Standard Cook (Multicuisine- Indian, Chinese, South @18k-25k/Month )',
  'Premium Chef ( Multicuisine Professional >@25k/month)'
];

const domesticGenderPreferencesList = ['Anyone', 'Male', 'Female'];

const domesticFamilyMembersList = [
  '1–2 Members',
  '3–5 Members',
  '6–10 Members',
  '10+ Members'
];

const domesticFoodPreferencesList = ['Pure Veg', 'Non Veg', 'Veg + Non Veg'];

const domesticServiceDurationsList = [
  '10 Hours – ( Morning to Evening)',
  '24 Hours – Live-in Cook'
];

export interface CommercialStaffCardItem {
  id: string;
  category: string;
  title: string;
  openings: number;
  salary: string;
  isSalaryCustom: boolean;
  salaryCustomVal: string;
  experience: string;
  isExpCustom: boolean;
  expCustomVal: string;
}

export interface DomesticStaffCardItem {
  id: string;
  cookPreference: string;
  genderPreference: string;
  familyMembers: string;
  foodPreference: string;
  serviceDuration: string;
}

export interface DailyRoleDef {
  role: string;
  rate: number;
  description: string;
}

const dailyRolesList: DailyRoleDef[] = [
  { role: 'Chef / Main Cook', rate: 1499, description: 'Prepares all main dishes, curries, breads & gravies' },
  { role: 'North Indian Chef', rate: 1799, description: 'Expert in rich gravies, paneer, chicken curries, naan & roti' },
  { role: 'South Indian Chef', rate: 1699, description: 'Dosa, idli, sambar, uttapam & authentic south recipes' },
  { role: 'Chinese Chef', rate: 1799, description: 'Noodles, fried rice, manchurian, chilli paneer & wok items' },
  { role: 'Tandoor Chef', rate: 1999, description: 'Tikkas, kebabs, tandoori rotis, naans & clay oven grilling' },
  { role: 'Continental Chef', rate: 2199, description: 'Pastas, pizzas, sizzlers, steaks & baked delicacies' },
  { role: 'Bartender / Beverage Staff', rate: 1499, description: 'Mocktails, cocktails, beverages, shakes & bar service' },
  { role: 'Waiter / Steward', rate: 899, description: 'Guest serving, food presentation, table clearing & hospitality' },
  { role: 'Kitchen Helper', rate: 699, description: 'Vegetable chopping, pantry prep, dishwashing support & cleaning' },
  { role: 'Dishwasher / Utility Staff', rate: 649, description: 'Vessel washing, kitchen hygiene, deep cleaning & garbage disposal' },
  { role: 'Housekeeping / Cleaning Staff', rate: 599, description: 'Premises dusting, floor cleaning, restroom hygiene & maintenance' },
  { role: 'Kitchen Manager / Supervisor', rate: 2499, description: 'Staff coordination, food quality assurance, inventory & timely execution' }
];

export interface DailyStaffCardItem {
  id: string;
  role: string;
  ratePerDay: number;
  count: number;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  days: number;
}

const partyOccasionsList = [
  'Birthday Party',
  'Anniversary',
  'Wedding',
  'Engagement',
  'Corporate Event',
  'House Party',
  'Festival',
  'Other'
];

const partyMealTypesList = ['Breakfast', 'Lunch', 'High Tea', 'Dinner', 'Snacks'];
const partyFoodPreferencesList = ['Pure Veg', 'Veg + Non Veg', 'Jain'];

const partyDishCategoriesMeta = [
  { key: 'Main Course', icon: '🍽️', bg: 'bg-amber-50' },
  { key: 'Starter', icon: '🍢', bg: 'bg-rose-50' },
  { key: 'Bread', icon: '🥐', bg: 'bg-orange-50' },
  { key: 'Rice', icon: '🍚', bg: 'bg-emerald-50' },
  { key: 'Dessert', icon: '🍨', bg: 'bg-pink-50' },
  { key: 'Snacks', icon: '🥟', bg: 'bg-yellow-50' },
  { key: 'Drinks', icon: '🍹', bg: 'bg-cyan-50' },
  { key: 'Breakfast', icon: '🍳', bg: 'bg-lime-50' },
  { key: 'Sides', icon: '🥗', bg: 'bg-teal-50' }
];

const defaultPartyCategoryCounts = (): Record<string, number> => ({
  'Main Course': 3,
  Starter: 2,
  Bread: 2,
  Rice: 1,
  Dessert: 1,
  Snacks: 0,
  Drinks: 0,
  Breakfast: 0,
  Sides: 0
});

export interface PartyMealItem {
  id: string;
  mealType: string;
  servingTime: string;
  guests: number;
  foodPreference: string;
  menuChoice: 'now' | 'later';
  selectedDishes: string[];
  categoryDishCounts: Record<string, number>;
  notes: string;
}

export interface PartyDayItem {
  id: string;
  occasion: string;
  date: string;
  meals: PartyMealItem[];
}

// =========================================================================
// REUSABLE MOBILE NUMBER + OTP VERIFICATION COMPONENT
// =========================================================================
interface PhoneOtpVerificationProps {
  phone: string;
  setPhone: (val: string) => void;
  isVerified: boolean;
  setIsVerified: (val: boolean) => void;
  themeColor?: 'blue' | 'teal' | 'indigo' | 'purple';
}

function PhoneOtpVerificationInput({
  phone,
  setPhone,
  isVerified,
  setIsVerified,
  themeColor = 'blue'
}: PhoneOtpVerificationProps) {
  const API_BASE = getApiBaseUrl();
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  useEffect(() => {
    let timer: any;
    if (resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendTimer]);

  const colorStyles = {
    blue: { btn: 'bg-[#315bea] hover:bg-blue-700 text-white' },
    teal: { btn: 'bg-teal-600 hover:bg-teal-700 text-white' },
    indigo: { btn: 'bg-indigo-600 hover:bg-indigo-700 text-white' },
    purple: { btn: 'bg-purple-600 hover:bg-purple-700 text-white' }
  }[themeColor];

  const handleSendOtp = async () => {
    const cleanPhone = phone.trim().replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid Mobile Number',
        text: 'Please enter a valid 10-digit mobile number.',
        timer: 2000,
        showConfirmButton: false
      });
      return;
    }

    setIsSendingOtp(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone })
      });
      const data = await res.json();

      if (data.success) {
        setOtpSent(true);
        setResendTimer(30);
        Swal.fire({
          icon: 'success',
          title: 'OTP Sent!',
          html: `<p>A verification OTP has been sent to <b>+91 ${cleanPhone}</b>.</p>`,
          timer: 2000,
          showConfirmButton: false
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Failed to Send OTP',
          text: data.message || 'Please check your connection and try again.'
        });
      }
    } catch (err: any) {
      console.error('[Send OTP Error]:', err);
      Swal.fire({
        icon: 'error',
        title: 'Failed to Send OTP',
        text: 'Unable to send OTP right now. Please try again.'
      });
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async () => {
    const cleanPhone = phone.trim().replace(/\D/g, '');
    const cleanOtp = otpCode.trim();

    if (!cleanOtp || cleanOtp.length < 4) {
      Swal.fire({
        icon: 'warning',
        title: 'Enter OTP',
        text: 'Please enter the complete verification code.',
        timer: 2000,
        showConfirmButton: false
      });
      return;
    }

    setIsVerifyingOtp(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, otp: cleanOtp, source: 'web' })
      });
      const data = await res.json();

      if (data.success) {
        setIsVerified(true);
        setOtpSent(false);
        setOtpCode('');
        if (data.token && typeof window !== 'undefined') {
          localStorage.setItem('userToken', data.token);
          localStorage.setItem('zomocook_token', data.token);
        }

        const savedProfile = await fetchSavedCustomerProfile(
          API_BASE,
          cleanPhone,
          data.token,
          data.user
        );

        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('zomocook-profile-loaded', { detail: savedProfile }));
        }

        Swal.fire({
          icon: 'success',
          title: 'Mobile Verified!',
          text: savedProfile.name
            ? `Welcome back, ${savedProfile.name}! Your saved details have been auto-filled.`
            : 'Your phone number has been verified successfully.',
          timer: 2000,
          showConfirmButton: false
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Incorrect OTP',
          text: data.message || 'Invalid verification code. Please try again.'
        });
      }
    } catch (err: any) {
      console.error('[Verify OTP Error]:', err);
      Swal.fire({ icon: 'error', title: 'Verification Failed', text: err.message || 'Unable to verify OTP. Please try again.' });
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-[13px] font-bold text-[#283653]">
          Mobile Number <span className="text-[#e52d35]">*</span>
        </label>
        {isVerified && (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#16a36a] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Verified
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <span className="font-extrabold text-[#68748b] text-sm shrink-0">+91</span>
        <div className="relative flex-1">
          <input
            type="tel"
            inputMode="numeric"
            maxLength={10}
            disabled={isVerified}
            value={phone}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, '');
              setPhone(val);
              if (isVerified) setIsVerified(false);
            }}
            placeholder="10-digit mobile number"
            className={`w-full h-[46px] pl-3.5 pr-24 rounded-[11px] border text-sm font-semibold transition-all ${
              isVerified
                ? 'bg-emerald-50/50 border-[#16a36a] text-emerald-950 font-mono'
                : 'bg-white border-[#dfe4ed] text-[#1d2942] focus:border-[#315bea] focus:outline-none focus:ring-3 focus:ring-[#315bea]/10'
            }`}
          />

          <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
            {isVerified ? (
              <button
                type="button"
                onClick={() => {
                  setIsVerified(false);
                  setOtpSent(false);
                }}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 px-2.5 py-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Change
              </button>
            ) : (
              <button
                type="button"
                disabled={isSendingOtp || phone.trim().length !== 10}
                onClick={handleSendOtp}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${colorStyles.btn}`}
              >
                {isSendingOtp ? (
                  <>
                    <Loader2 className="w-3 h-3 animate-spin" />
                    <span>Sending</span>
                  </>
                ) : (
                  <span>{otpSent ? 'Resend' : 'Send OTP'}</span>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {!isVerified && !otpSent && (
        <p className="text-[11px] text-[#778198]">Enter your 10-digit mobile number and click Send OTP to verify.</p>
      )}

      {otpSent && !isVerified && (
        <div className="p-3 bg-[#f5f7ff] rounded-xl border border-[#dfe7ff] space-y-2 animate-in fade-in slide-in-from-top-1 duration-150 overflow-hidden">
          <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
            <span className="font-bold text-[#172554] flex items-center gap-1">
              <KeyRound className="w-3.5 h-3.5 text-[#315bea] shrink-0" />
              Enter OTP Code:
            </span>
            {resendTimer > 0 ? (
              <span className="text-[11px] text-[#778198] font-medium shrink-0">
                Resend in {resendTimer}s
              </span>
            ) : (
              <button
                type="button"
                onClick={handleSendOtp}
                className="text-[11px] font-bold text-[#315bea] hover:underline cursor-pointer shrink-0"
              >
                Resend OTP
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter OTP"
              className="flex-1 min-w-0 w-full h-[40px] px-3 rounded-lg border border-[#dfe4ed] text-sm font-mono font-bold tracking-widest text-center text-[#1d2942] focus:outline-none focus:border-[#315bea] bg-white"
            />
            <button
              type="button"
              disabled={isVerifyingOtp || otpCode.length < 4}
              onClick={handleVerifyOtp}
              className="px-3.5 h-[40px] shrink-0 rounded-lg bg-[#16a36a] hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-50"
            >
              {isVerifyingOtp ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
              <span>Verify</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// MAIN MODAL COMPONENT (4-STEP WIZARD DESIGN)
// =========================================================================
export default function HotelStaffHiringModal({
  isOpen,
  onClose,
  initialService
}: HotelStaffHiringModalProps) {
  const API_BASE = getApiBaseUrl();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<ServiceTabType>(initialService || 'commercial');
  const [showServiceSelector, setShowServiceSelector] = useState<boolean>(!initialService);
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingSuccessData, setBookingSuccessData] = useState<BookingSuccessData | null>(null);
  const [generatedBookingId, setGeneratedBookingId] = useState('');
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Custom App Selection Bottom Sheet State
  const [activeSelectionSheet, setActiveSelectionSheet] = useState<{
    title: string;
    options: string[];
    selected: string;
    onSelect: (val: string) => void;
    searchable?: boolean;
    themeColor?: 'blue' | 'teal' | 'indigo' | 'purple';
  } | null>(null);
  const [sheetSearchQuery, setSheetSearchQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialService) {
        setActiveTab(initialService);
        setShowServiceSelector(false);
      } else {
        setShowServiceSelector(true);
      }
      setCurrentStep(1);
    }
  }, [isOpen, initialService]);

  useEffect(() => {
    if (typeof window !== 'undefined' && !(window as any).Cashfree) {
      const script = document.createElement('script');
      script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // ==========================================
  // DYNAMIC MASTER DATA FROM ADMIN PANEL (/api/masters/:category)
  // ==========================================
  const [dynServiceCategories, setDynServiceCategories] = useState<string[]>(commercialServiceCategories);
  const [dynPositionsByCategory, setDynPositionsByCategory] = useState<Record<string, string[]>>(commercialPositionsByCategory);
  const [dynSalariesList, setDynSalariesList] = useState<string[]>(commercialSalariesList);
  const [dynExpOptionsList, setDynExpOptionsList] = useState<string[]>(commercialExpOptionsList);
  const [dynJoiningOptions, setDynJoiningOptions] = useState<string[]>(joiningTypeOptions);
  const [dynLeaveOptions, setDynLeaveOptions] = useState<string[]>(leaveOptionsList);
  const [dynCookPreferences, setDynCookPreferences] = useState<string[]>(domesticCookPreferencesList);
  const [dynGenderPreferences, setDynGenderPreferences] = useState<string[]>(domesticGenderPreferencesList);
  const [dynFamilyMembers, setDynFamilyMembers] = useState<string[]>(domesticFamilyMembersList);
  const [dynFoodPreferences, setDynFoodPreferences] = useState<string[]>(domesticFoodPreferencesList);
  const [dynServiceDurations, setDynServiceDurations] = useState<string[]>(domesticServiceDurationsList);
  const [dynPartyOccasions, setDynPartyOccasions] = useState<string[]>(partyOccasionsList);
  const [dynPartyMealTypes, setDynPartyMealTypes] = useState<string[]>(partyMealTypesList);
  const [dynPartyPerPersonRate, setDynPartyPerPersonRate] = useState<number>(65);
  const [dynPartyPerDishRate, setDynPartyPerDishRate] = useState<number>(180);
  const [dynPartyAddOns, setDynPartyAddOns] = useState<
    Array<{ key: string; name: string; description?: string; rate: number; isActive: boolean }>
  >([
    { key: 'burnerStove', name: 'Burner & Stove', description: 'High flame burner for bulk party cooking', rate: 350, isActive: true },
    { key: 'crockery', name: 'Crockery & Serving', description: 'Serving platters, plates & cutlery arrangements', rate: 500, isActive: true },
    { key: 'kitchenCleaner', name: 'Kitchen Cleaner', description: 'Helper to clean counter & utensils after party', rate: 400, isActive: true },
    { key: 'waiterStaff', name: 'Waiter Staff', description: 'Professional waiter for serving guests', rate: 600, isActive: true },
  ]);
  const [dynPartyOffers, setDynPartyOffers] = useState<
    Array<{ _id?: string; code: string; title?: string; subtitle?: string; offerType?: string; discountValue?: number; minOrderValue?: number }>
  >([]);
  const [partyCouponLoading, setPartyCouponLoading] = useState(false);
  const [dynDailyRolesList, setDynDailyRolesList] = useState<DailyRoleDef[]>(dailyRolesList);
  const [dynDailyOffers, setDynDailyOffers] = useState<
    Array<{ _id?: string; code: string; title?: string; subtitle?: string; offerType?: string; discountValue?: number; minOrderValue?: number }>
  >([]);
  const [dailyCouponLoading, setDailyCouponLoading] = useState(false);
  const [dynDailyGstPct, setDynDailyGstPct] = useState<number>(18);
  const [dynDailyAdvancePct, setDynDailyAdvancePct] = useState<number>(25);
  const [dynMenuCatalog, setDynMenuCatalog] = useState<Array<MenuItemCatalog & { _id?: string }>>(menuCatalog);
  const [dynCuisineList, setDynCuisineList] = useState(primaryCuisineList);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const fetchCategory = async (cat: string): Promise<any[]> => {
      try {
        const res = await fetch(`${API_BASE}/api/masters/${cat}`);
        const json = await res.json();
        const list = Array.isArray(json?.masters) ? json.masters : (Array.isArray(json?.data) ? json.data : []);
        if (json?.success && list.length > 0) {
          return list.filter((item: any) => !item.status || item.status === 'active');
        }
      } catch (e) {
        console.warn(`[MasterFetch] Failed for ${cat}:`, e);
      }
      return [];
    };

    const loadAllMasterData = async () => {
      const [
        rawCats,
        rawPositions,
        rawSalaries,
        rawExps,
        rawJoining,
        rawLeaves,
        rawCookPrefs,
        rawFoodPrefs,
        rawDurations,
        rawGenders,
        rawFamily,
        rawEvents,
        rawMeals
      ] = await Promise.all([
        fetchCategory('job-categories'),
        fetchCategory('job-positions'),
        fetchCategory('salaries'),
        fetchCategory('experiences'),
        fetchCategory('joining-types'),
        fetchCategory('leaves'),
        Promise.resolve([]),
        Promise.resolve([]),
        fetchCategory('service-durations'),
        fetchCategory('gender-preferences'),
        fetchCategory('family-members'),
        fetchCategory('events'),
        fetchCategory('meal-types')
      ]);

      if (cancelled) return;

      const toNames = (arr: any[]): string[] =>
        Array.from(new Set(arr.map((x: any) => String(x?.name || '').trim()).filter(Boolean)));

      if (rawCats.length > 0) {
        const catNames = toNames(rawCats);
        if (catNames.length > 0) setDynServiceCategories(catNames);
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
          setDynPositionsByCategory(prev => ({ ...prev, ...grouped }));
        }
      }

      const salNames = toNames(rawSalaries);
      if (salNames.length > 0) {
        if (!salNames.includes('Custom Range')) salNames.push('Custom Range');
        setDynSalariesList(salNames);
      }

      const expNames = toNames(rawExps);
      if (expNames.length > 0) {
        if (!expNames.includes('Custom')) expNames.push('Custom');
        setDynExpOptionsList(expNames);
      }

      const joinNames = toNames(rawJoining);
      if (joinNames.length > 0) {
        if (!joinNames.includes('Custom')) joinNames.push('Custom');
        setDynJoiningOptions(joinNames);
      }

      const leaveNames = toNames(rawLeaves);
      if (leaveNames.length > 0) setDynLeaveOptions(leaveNames);

      const cookNames = toNames(rawCookPrefs);
      if (cookNames.length > 0) setDynCookPreferences(cookNames);

      const foodNames = toNames(rawFoodPrefs);
      if (foodNames.length > 0) setDynFoodPreferences(foodNames);

      const durNames = toNames(rawDurations);
      if (durNames.length > 0) setDynServiceDurations(durNames);

      const genderNames = toNames(rawGenders);
      if (genderNames.length > 0) setDynGenderPreferences(genderNames);

      const famNames = toNames(rawFamily).sort((a, b) => {
        const na = parseInt(a, 10) || 0;
        const nb = parseInt(b, 10) || 0;
        return na - nb;
      });
      if (famNames.length > 0) {
        setDynFamilyMembers(famNames);
        setDomesticStaffList(prev =>
          prev.map(item => famNames.includes(item.familyMembers) ? item : { ...item, familyMembers: famNames[0] })
        );
      }

      const eventNames = toNames(rawEvents);
      if (eventNames.length > 0) setDynPartyOccasions(eventNames);

      const mealNames = toNames(rawMeals);
      if (mealNames.length > 0) setDynPartyMealTypes(mealNames);
    };

    loadAllMasterData();

    // Fetch dynamic party add-ons, daily staff categories & rates from Admin Web Settings
    fetch(`${API_BASE}/api/settings`)
      .then((r) => r.json())
      .then((json) => {
        if (cancelled) return;
        const dc = json?.settings?.dailyCharges;
        if (dc) {
          if (Number(dc.gstPercentage) > 0) setDynDailyGstPct(Number(dc.gstPercentage));
          if (Number(dc.advancePercentage) > 0) setDynDailyAdvancePct(Number(dc.advancePercentage));
          if (Array.isArray(dc.staffCategories) && dc.staffCategories.length > 0) {
            const activeCats: DailyRoleDef[] = dc.staffCategories
              .filter((c: any) => c.isActive !== false && c.label)
              .map((c: any) => ({
                role: String(c.label).trim(),
                rate: Number(c.rate) || 999,
                description: c.description ? String(c.description) : '',
              }));
            if (activeCats.length > 0) {
              setDynDailyRolesList(activeCats);
              setDailyStaffList((prev) =>
                prev.map((item) => {
                  const found = activeCats.find((c) => c.role === item.role);
                  return found ? { ...item, ratePerDay: found.rate } : item;
                })
              );
            }
          }
        }
        const pc = dc?.partyCharges;
        if (pc) {
          if (Number(pc.perPersonCookingCharge) > 0) {
            setDynPartyPerPersonRate(Number(pc.perPersonCookingCharge));
          }
          if (Number(pc.perDishCookingCharge) > 0) {
            setDynPartyPerDishRate(Number(pc.perDishCookingCharge));
          }
          if (Array.isArray(pc.addOns) && pc.addOns.length > 0) {
            setDynPartyAddOns(
              pc.addOns.map((a: any) => ({
                key: String(a.key || ''),
                name: String(a.name || ''),
                description: a.description ? String(a.description) : '',
                rate: Number(a.rate) || 0,
                isActive: a.isActive !== false,
              }))
            );
          }
        }
      })
      .catch(() => {});

    // Fetch dynamic active Party & Daily Offers from Admin Offers section
    fetch(`${API_BASE}/api/offers?activeOnly=true&platform=Website&applicableOn=Chef%20for%20Party`)
      .then((r) => r.json())
      .then((json) => {
        if (cancelled) return;
        if (json?.success && Array.isArray(json.offers)) {
          setDynPartyOffers(json.offers);
        }
      })
      .catch(() => {});

    fetch(`${API_BASE}/api/offers?activeOnly=true&platform=Website&applicableOn=Daily%20Basis%20Staff`)
      .then((r) => r.json())
      .then((json) => {
        if (cancelled) return;
        if (json?.success && Array.isArray(json.offers)) {
          setDynDailyOffers(json.offers);
        }
      })
      .catch(() => {});

    // Fetch all active Party Menu items (360+ items) from Admin Menu Items API
    fetch(`${API_BASE}/api/menu-items?limit=1000`)
      .then((r) => r.json())
      .then((json) => {
        if (cancelled) return;
        const rawList = Array.isArray(json?.data)
          ? json.data
          : Array.isArray(json?.items)
          ? json.items
          : Array.isArray(json?.menuItems)
          ? json.menuItems
          : [];
        const activeItems = rawList.filter((x: any) => x && x.isActive !== false && x.name);
        if (activeItems.length > 0) {
          const mapped = activeItems.map((x: any) => {
            const rawImg = String(x.image || '').trim();
            const imgUrl = rawImg.startsWith('http')
              ? rawImg
              : rawImg.startsWith('/')
              ? `https://api.zomocook.in${rawImg}`
              : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=60';
            return {
              _id: x._id ? String(x._id) : undefined,
              name: String(x.name).trim(),
              category: String(x.category || 'Main Course').trim(),
              cuisine: String(x.cuisine || 'North Indian').trim(),
              image: imgUrl,
              isNonVeg: Boolean(x.isNonVeg || String(x.foodType || '').toLowerCase().includes('non')),
            };
          });
          setDynMenuCatalog(mapped);

          const iconMap: Record<string, string> = {
            'North Indian': '🛎️',
            'Chinese': '🍜',
            'South Indian': '🍃',
            'Continental': '🍴',
            'Mughlai': '👨‍🍳',
            'Punjabi': '🌾',
            'Italian': '🍕',
            'Mexican': '🌮',
            'Thai': '🍲',
            'Fast Food': '🍔',
            'Tandoor & Grill': '🔥',
            'Desserts': '🍨',
            'Beverages': '🍹',
            'Street Food': '🥟',
            'Salads & Soups': '🥗',
          };
          const uniqueCuisines = Array.from(new Set(mapped.map((m: any) => m.cuisine))).filter(Boolean) as string[];
          if (uniqueCuisines.length > 0) {
            setDynCuisineList(
              uniqueCuisines.map((c) => ({
                id: c,
                name: c,
                icon: iconMap[c] || '🍽️',
              }))
            );
          }
        }
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, [isOpen, API_BASE]);

  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Theme configuration per tab
  const tabTheme = {
    commercial: {
      accentBg: 'bg-[#315bea]',
      accentGrad: 'bg-gradient-to-r from-[#315bea] to-[#5848dc]',
      accentText: 'text-[#315bea]',
      accentBorder: 'border-[#315bea]',
      tagBg: 'bg-[#edf2ff] text-[#315bea]',
      colorKey: 'blue' as const
    },
    homecook: {
      accentBg: 'bg-[#0F766E]',
      accentGrad: 'bg-gradient-to-r from-[#0F766E] to-[#0d9488]',
      accentText: 'text-[#0F766E]',
      accentBorder: 'border-[#0F766E]',
      tagBg: 'bg-teal-50 text-[#0F766E]',
      colorKey: 'teal' as const
    },
    daily: {
      accentBg: 'bg-[#4338CA]',
      accentGrad: 'bg-gradient-to-r from-[#4338CA] to-[#5b21b6]',
      accentText: 'text-[#4338CA]',
      accentBorder: 'border-[#4338CA]',
      tagBg: 'bg-indigo-50 text-[#4338CA]',
      colorKey: 'indigo' as const
    },
    party: {
      accentBg: 'bg-[#7E22CE]',
      accentGrad: 'bg-gradient-to-r from-[#7E22CE] to-[#9333ea]',
      accentText: 'text-[#7E22CE]',
      accentBorder: 'border-[#7E22CE]',
      tagBg: 'bg-purple-50 text-[#7E22CE]',
      colorKey: 'purple' as const
    }
  }[activeTab];

  // ==========================================
  // TAB 1: COMMERCIAL STATE
  // ==========================================
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cPhoneVerified, setCPhoneVerified] = useState(false);
  const [cOutlet, setCOutlet] = useState('');
  const [cState, setCState] = useState('Uttar Pradesh');
  const [cCity, setCCity] = useState('Lucknow');
  const [cAddress, setCAddress] = useState('');

  const [commercialStaffList, setCommercialStaffList] = useState<CommercialStaffCardItem[]>([
    {
      id: 'cstaff-1',
      category: 'Chef / Kitchen Staff',
      title: 'Head Chef/ Master Chef',
      openings: 1,
      salary: '₹15,000 – ₹25,000/month',
      isSalaryCustom: false,
      salaryCustomVal: '',
      experience: 'Fresher',
      isExpCustom: false,
      expCustomVal: ''
    }
  ]);

  const [cJoining, setCJoining] = useState('Immediate');
  const [cLeave, setCLeave] = useState('Paid Leave');
  const [cNotes, setCNotes] = useState('');
  const [cIsUrgent, setCIsUrgent] = useState(false);

  useEffect(() => {
    const cities = INDIA_STATES_AND_DISTRICTS[cState] || [];
    if (cities.length > 0 && !cities.includes(cCity)) setCCity(cities[0]);
  }, [cState]);

  const addCommercialStaffCard = () => {
    setCommercialStaffList([
      ...commercialStaffList,
      {
        id: `cstaff-${Date.now()}`,
        category: 'Chef / Kitchen Staff',
        title: 'North Indian Chef',
        openings: 1,
        salary: '₹15,000 – ₹25,000/month',
        isSalaryCustom: false,
        salaryCustomVal: '',
        experience: 'Fresher',
        isExpCustom: false,
        expCustomVal: ''
      }
    ]);
  };

  const removeCommercialStaffCard = (id: string) => {
    if (commercialStaffList.length <= 1) return;
    setCommercialStaffList(commercialStaffList.filter(s => s.id !== id));
  };

  const updateCommercialStaffCard = (id: string, updates: Partial<CommercialStaffCardItem>) => {
    setCommercialStaffList(commercialStaffList.map(item => {
      if (item.id !== id) return item;
      const next = { ...item, ...updates };
      if (updates.category) {
        const list = dynPositionsByCategory[updates.category] || [];
        if (list.length > 0 && !list.includes(next.title)) {
          next.title = list[0];
        }
      }
      return next;
    }));
  };

  // ==========================================
  // TAB 2: DOMESTIC STATE
  // ==========================================
  const [dName, setDName] = useState('');
  const [dPhone, setDPhone] = useState('');
  const [dEmail, setDEmail] = useState('');
  const [dPhoneVerified, setDPhoneVerified] = useState(false);
  const [dState, setDState] = useState('Uttar Pradesh');
  const [dCity, setDCity] = useState('Lucknow');
  const [dAddress, setDAddress] = useState('');

  const [domesticStaffList, setDomesticStaffList] = useState<DomesticStaffCardItem[]>([
    {
      id: 'dstaff-1',
      cookPreference: domesticCookPreferencesList[0],
      genderPreference: 'Anyone',
      familyMembers: '1–2 Members',
      foodPreference: 'Pure Veg',
      serviceDuration: domesticServiceDurationsList[0]
    }
  ]);

  const [dJoining, setDJoining] = useState('Immediate');
  const [dLeave, setDLeave] = useState('Paid Leave');
  const [dNotes, setDNotes] = useState('');

  useEffect(() => {
    const cities = INDIA_STATES_AND_DISTRICTS[dState] || [];
    if (cities.length > 0 && !cities.includes(dCity)) setDCity(cities[0]);
  }, [dState]);

  const addDomesticStaffCard = () => {
    setDomesticStaffList([
      ...domesticStaffList,
      {
        id: `dstaff-${Date.now()}`,
        cookPreference: domesticCookPreferencesList[0],
        genderPreference: 'Anyone',
        familyMembers: '1–2 Members',
        foodPreference: 'Pure Veg',
        serviceDuration: domesticServiceDurationsList[0]
      }
    ]);
  };

  const removeDomesticStaffCard = (id: string) => {
    if (domesticStaffList.length <= 1) return;
    setDomesticStaffList(domesticStaffList.filter(s => s.id !== id));
  };

  const updateDomesticStaffCard = (id: string, updates: Partial<DomesticStaffCardItem>) => {
    setDomesticStaffList(domesticStaffList.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  // ==========================================
  // TAB 3: DAILY BASIS STATE
  // ==========================================
  const todayStr = new Date().toISOString().split('T')[0];
  const [dailyHiringPurpose, setDailyHiringPurpose] = useState<'Commercial Outlet' | 'Domestic Home'>('Commercial Outlet');
  const [dailyName, setDailyName] = useState('');
  const [dailyPhone, setDailyPhone] = useState('');
  const [dailyEmail, setDailyEmail] = useState('');
  const [dailyPhoneVerified, setDailyPhoneVerified] = useState(false);
  const [dailyState, setDailyState] = useState('Uttar Pradesh');
  const [dailyCity, setDailyCity] = useState('Lucknow');
  const [dailyOutlet, setDailyOutlet] = useState('');
  const [dailyAddress, setDailyAddress] = useState('');
  const [dailyStaffList, setDailyStaffList] = useState<DailyStaffCardItem[]>([
    {
      id: 'staff-1',
      role: 'Chef / Main Cook',
      ratePerDay: 1499,
      count: 1,
      startDate: todayStr,
      endDate: todayStr,
      startTime: '10:00 AM',
      endTime: '06:00 PM',
      days: 1
    }
  ]);
  const [dailyNotes, setDailyNotes] = useState('');
  const [dailyCouponInput, setDailyCouponInput] = useState('');
  const [dailyAppliedCoupon, setDailyAppliedCoupon] = useState<string | null>(null);
  const [dailyDiscountAmount, setDailyDiscountAmount] = useState(0);

  useEffect(() => {
    const cities = INDIA_STATES_AND_DISTRICTS[dailyState] || [];
    if (cities.length > 0 && !cities.includes(dailyCity)) setDailyCity(cities[0]);
  }, [dailyState]);

  const dailyStaffTotal = dailyStaffList.reduce((sum, item) => sum + (item.ratePerDay * item.count * item.days), 0);
  const dailyTaxable = Math.max(0, dailyStaffTotal - dailyDiscountAmount);
  const dailyGst = Math.round(dailyTaxable * (dynDailyGstPct / 100));
  const dailyTotalAmount = dailyTaxable + dailyGst;
  const dailyAdvancePayable = Math.round(dailyTotalAmount * (dynDailyAdvancePct / 100));

  const handleApplyDailyCoupon = async (code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) {
      Swal.fire({ icon: 'warning', title: 'Enter Coupon Code', text: 'Please enter a coupon code first.', timer: 1800, showConfirmButton: false });
      return;
    }
    setDailyCouponLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/offers/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: clean,
          orderAmount: dailyStaffTotal,
          platform: 'Website',
          applicableOn: 'Daily Basis Staff',
        }),
      });
      const data = await res.json();
      if (data?.success && data?.valid && data?.offer) {
        const disc = Math.min(Number(data.offer.discountAmount) || 0, dailyStaffTotal);
        setDailyAppliedCoupon(data.offer.code || clean);
        setDailyCouponInput(data.offer.code || clean);
        setDailyDiscountAmount(disc);
        Swal.fire({
          icon: 'success',
          title: 'Coupon Applied!',
          text: data.message || `₹${disc} discount applied.`,
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Invalid Coupon',
          text: data?.message || 'This coupon code is invalid or not applicable.',
        });
      }
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Verification Failed',
        text: 'Could not verify coupon right now. Please try again.',
      });
    } finally {
      setDailyCouponLoading(false);
    }
  };

  const handleRemoveDailyCoupon = () => {
    setDailyAppliedCoupon(null);
    setDailyDiscountAmount(0);
    setDailyCouponInput('');
  };

  const addDailyStaffCard = () => {
    const defaultRole = dynDailyRolesList[0] || dailyRolesList[0];
    setDailyStaffList([
      ...dailyStaffList,
      {
        id: `staff-${Date.now()}`,
        role: defaultRole.role,
        ratePerDay: defaultRole.rate,
        count: 1,
        startDate: todayStr,
        endDate: todayStr,
        startTime: '10:00 AM',
        endTime: '06:00 PM',
        days: 1
      }
    ]);
  };

  const removeDailyStaffCard = (id: string) => {
    if (dailyStaffList.length <= 1) return;
    setDailyStaffList(dailyStaffList.filter(s => s.id !== id));
  };

  const updateDailyStaffCard = (id: string, updates: Partial<DailyStaffCardItem>) => {
    setDailyStaffList(dailyStaffList.map(item => {
      if (item.id !== id) return item;
      const next = { ...item, ...updates };
      if (updates.startDate || updates.endDate) {
        const s = new Date(next.startDate);
        const e = new Date(next.endDate);
        const diffDays = Math.max(1, Math.round((e.getTime() - s.getTime()) / (1000 * 3600 * 24)) + 1);
        next.days = isNaN(diffDays) ? 1 : diffDays;
      }
      if (updates.role) {
        const matched = dynDailyRolesList.find(r => r.role === updates.role);
        if (matched) next.ratePerDay = matched.rate;
      }
      return next;
    }));
  };

  // ==========================================
  // TAB 4: CHEF FOR PARTY STATE
  // ==========================================
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const [partyName, setPartyName] = useState('');
  const [partyPhone, setPartyPhone] = useState('');
  const [partyEmail, setPartyEmail] = useState('');
  const [partyPhoneVerified, setPartyPhoneVerified] = useState(false);
  const [partyState, setPartyState] = useState('Uttar Pradesh');
  const [partyCity, setPartyCity] = useState('Lucknow');
  const [partyAddress, setPartyAddress] = useState('');

  useEffect(() => {
    const handleProfileLoaded = (e: Event) => {
      const profile = (e as CustomEvent<SavedCustomerProfile>)?.detail;
      if (!profile) return;
      if (profile.name) {
        setCName((prev) => prev.trim() || profile.name || '');
        setDName((prev) => prev.trim() || profile.name || '');
        setDailyName((prev) => prev.trim() || profile.name || '');
        setPartyName((prev) => prev.trim() || profile.name || '');
      }
      if (profile.email) {
        setCEmail((prev) => prev.trim() || profile.email || '');
        setDEmail((prev) => prev.trim() || profile.email || '');
        setDailyEmail((prev) => prev.trim() || profile.email || '');
        setPartyEmail((prev) => prev.trim() || profile.email || '');
      }
      if (profile.outletName) {
        setCOutlet((prev) => prev.trim() || profile.outletName || '');
        setDailyOutlet((prev) => prev.trim() || profile.outletName || '');
      }
      if (profile.address) {
        setCAddress((prev) => prev.trim() || profile.address || '');
        setDAddress((prev) => prev.trim() || profile.address || '');
        setDailyAddress((prev) => prev.trim() || profile.address || '');
        setPartyAddress((prev) => prev.trim() || profile.address || '');
      }
      if (profile.state) {
        setCState(profile.state);
        setDState(profile.state);
        setDailyState(profile.state);
        setPartyState(profile.state);
      }
      if (profile.city) {
        const targetCity = profile.city;
        setTimeout(() => {
          setCCity(targetCity);
          setDCity(targetCity);
          setDailyCity(targetCity);
          setPartyCity(targetCity);
        }, 0);
      }
    };
    window.addEventListener('zomocook-profile-loaded', handleProfileLoaded);
    return () => window.removeEventListener('zomocook-profile-loaded', handleProfileLoaded);
  }, []);
  const [partyDaysList, setPartyDaysList] = useState<PartyDayItem[]>([
    {
      id: 'day-1',
      occasion: 'Birthday Party',
      date: tomorrowStr,
      meals: [
        {
          id: 'meal-1',
          mealType: 'Dinner',
          servingTime: '08:00 PM',
          guests: 25,
          foodPreference: 'Veg + Non Veg',
          menuChoice: 'now',
          selectedDishes: [],
          categoryDishCounts: defaultPartyCategoryCounts(),
          notes: ''
        }
      ]
    }
  ]);
  const [partyBurnerStove, setPartyBurnerStove] = useState(false);
  const [partyCrockery, setPartyCrockery] = useState(false);
  const [partyKitchenCleaner, setPartyKitchenCleaner] = useState(false);
  const [partyWaiterStaff, setPartyWaiterStaff] = useState(false);
  const [partyWaiterCount, setPartyWaiterCount] = useState(2);
  const [partyCouponInput, setPartyCouponInput] = useState('');
  const [partyAppliedCoupon, setPartyAppliedCoupon] = useState<string | null>(null);
  const [partyDiscountAmount, setPartyDiscountAmount] = useState(0);

  useEffect(() => {
    const cities = INDIA_STATES_AND_DISTRICTS[partyState] || [];
    if (cities.length > 0 && !cities.includes(partyCity)) setPartyCity(cities[0]);
  }, [partyState]);

  let totalPartyGuests = 0;
  let totalPartyDishes = 0;
  partyDaysList.forEach(day => {
    day.meals.forEach(meal => {
      totalPartyGuests += meal.guests;
      const mealDishCount = meal.menuChoice === 'now'
        ? meal.selectedDishes.length
        : Object.values(meal.categoryDishCounts || {}).reduce((sum, cnt) => sum + cnt, 0);
      totalPartyDishes += mealDishCount;
    });
  });
  if (totalPartyGuests === 0) totalPartyGuests = 25;

  const getPartyAddon = (key: string, fallbackName: string, fallbackRate: number) => {
    const found = dynPartyAddOns.find((a) => a.key === key);
    return found || { key, name: fallbackName, rate: fallbackRate, isActive: true };
  };
  const burnerAddon = getPartyAddon('burnerStove', 'Burner & Stove', 350);
  const crockeryAddon = getPartyAddon('crockery', 'Crockery & Serving', 500);
  const cleanerAddon = getPartyAddon('kitchenCleaner', 'Kitchen Cleaner', 400);
  const waiterAddon = getPartyAddon('waiterStaff', 'Waiter Staff', 600);

  const partyGuestCookingCharge = totalPartyGuests * dynPartyPerPersonRate;
  const partyDishesCookingCharge = totalPartyDishes * dynPartyPerDishRate;

  let partyAddOnsCharge = 0;
  if (partyBurnerStove && burnerAddon.isActive) partyAddOnsCharge += burnerAddon.rate;
  if (partyCrockery && crockeryAddon.isActive) partyAddOnsCharge += crockeryAddon.rate;
  if (partyKitchenCleaner && cleanerAddon.isActive) partyAddOnsCharge += cleanerAddon.rate;
  if (partyWaiterStaff && waiterAddon.isActive) partyAddOnsCharge += (partyWaiterCount * waiterAddon.rate);

  const partySubtotal = partyGuestCookingCharge + partyDishesCookingCharge + partyAddOnsCharge;
  const partyTaxable = Math.max(0, partySubtotal - partyDiscountAmount);
  const partyGst = Math.round(partyTaxable * 0.18);
  const partyTotalAmount = partyTaxable + partyGst;
  const partyAdvancePayable = Math.round(partyTotalAmount * 0.25);

  const handleApplyPartyCoupon = async (code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) {
      Swal.fire({ icon: 'warning', title: 'Enter Coupon Code', text: 'Please enter a coupon code first.', timer: 1800, showConfirmButton: false });
      return;
    }
    setPartyCouponLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/offers/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: clean,
          orderAmount: partySubtotal,
          platform: 'Website',
          applicableOn: 'Chef for Party',
        }),
      });
      const data = await res.json();
      if (data?.success && data?.valid && data?.offer) {
        const disc = Math.min(Number(data.offer.discountAmount) || 0, partySubtotal);
        setPartyAppliedCoupon(data.offer.code || clean);
        setPartyCouponInput(data.offer.code || clean);
        setPartyDiscountAmount(disc);
        Swal.fire({
          icon: 'success',
          title: 'Coupon Applied!',
          text: data.message || `₹${disc} discount applied.`,
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Invalid Coupon',
          text: data?.message || 'This coupon code is invalid or not applicable.',
        });
      }
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Verification Failed',
        text: 'Could not verify coupon right now. Please try again.',
      });
    } finally {
      setPartyCouponLoading(false);
    }
  };

  const handleRemovePartyCoupon = () => {
    setPartyAppliedCoupon(null);
    setPartyDiscountAmount(0);
    setPartyCouponInput('');
  };

  const addPartyDay = () => {
    const nextDayNum = partyDaysList.length + 1;
    const nextDate = new Date(Date.now() + (86400000 * nextDayNum)).toISOString().split('T')[0];
    setPartyDaysList([
      ...partyDaysList,
      {
        id: `day-${Date.now()}`,
        occasion: 'Birthday Party',
        date: nextDate,
        meals: [
          {
            id: `meal-${Date.now()}`,
            mealType: 'Dinner',
            servingTime: '08:00 PM',
            guests: 25,
            foodPreference: 'Veg + Non Veg',
            menuChoice: 'later',
            selectedDishes: [],
            categoryDishCounts: defaultPartyCategoryCounts(),
            notes: ''
          }
        ]
      }
    ]);
  };

  const removePartyDay = (dayId: string) => {
    if (partyDaysList.length <= 1) return;
    setPartyDaysList(partyDaysList.filter(d => d.id !== dayId));
  };

  const addPartyMealToDay = (dayId: string) => {
    setPartyDaysList(partyDaysList.map(d => {
      if (d.id === dayId) {
        return {
          ...d,
          meals: [
            ...d.meals,
            {
              id: `meal-${Date.now()}`,
              mealType: 'Lunch',
              servingTime: '01:30 PM',
              guests: 20,
              foodPreference: 'Pure Veg',
              menuChoice: 'later',
              selectedDishes: [],
              categoryDishCounts: defaultPartyCategoryCounts(),
              notes: ''
            }
          ]
        };
      }
      return d;
    }));
  };

  const removePartyMeal = (dayId: string, mealId: string) => {
    setPartyDaysList(partyDaysList.map(d => {
      if (d.id === dayId && d.meals.length > 1) {
        return { ...d, meals: d.meals.filter(m => m.id !== mealId) };
      }
      return d;
    }));
  };

  const updatePartyMeal = (dayId: string, mealId: string, updates: Partial<PartyMealItem>) => {
    setPartyDaysList(partyDaysList.map(d => {
      if (d.id === dayId) {
        return {
          ...d,
          meals: d.meals.map(m => m.id === mealId ? { ...m, ...updates } : m)
        };
      }
      return d;
    }));
  };

  // Dish Catalog Modal State
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [catalogDayId, setCatalogDayId] = useState<string | null>(null);
  const [catalogMealId, setCatalogMealId] = useState<string | null>(null);
  const [tempSelectedDishes, setTempSelectedDishes] = useState<string[]>([]);
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogCuisineFilter, setCatalogCuisineFilter] = useState<string>('all');
  const [catalogFoodTypeFilter, setCatalogFoodTypeFilter] = useState<'all' | 'veg' | 'nonveg'>('all');

  const openDishCatalog = (dayId: string, mealId: string, currentDishes: string[]) => {
    setCatalogDayId(dayId);
    setCatalogMealId(mealId);
    setTempSelectedDishes([...currentDishes]);
    setCatalogSearch('');
    setCatalogCuisineFilter('all');
    setCatalogFoodTypeFilter('all');
    setShowCatalogModal(true);
  };

  const toggleCatalogDish = (dishName: string) => {
    if (tempSelectedDishes.includes(dishName)) {
      setTempSelectedDishes(tempSelectedDishes.filter(d => d !== dishName));
    } else {
      setTempSelectedDishes([...tempSelectedDishes, dishName]);
    }
  };

  const saveCatalogDishes = () => {
    if (catalogDayId && catalogMealId) {
      updatePartyMeal(catalogDayId, catalogMealId, {
        selectedDishes: tempSelectedDishes,
        menuChoice: 'now'
      });
    }
    setShowCatalogModal(false);
  };

  const filteredCatalogDishes = dynMenuCatalog.filter(item => {
    if (catalogCuisineFilter !== 'all' && item.cuisine.toLowerCase() !== catalogCuisineFilter.toLowerCase()) {
      return false;
    }
    if (catalogFoodTypeFilter === 'veg' && item.isNonVeg) return false;
    if (catalogFoodTypeFilter === 'nonveg' && !item.isNonVeg) return false;
    if (catalogSearch.trim()) {
      const q = catalogSearch.toLowerCase();
      return item.name.toLowerCase().includes(q) || item.cuisine.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
    }
    return true;
  });

  // ==========================================
  // DROPDOWN TRIGGER (OPENS APP BOTTOM SHEET)
  // ==========================================
  const renderDropdownTrigger = (
    label: string,
    value: string,
    options: string[],
    onSelect: (val: string) => void,
    required: boolean = false,
    searchable: boolean = false,
    themeColor: 'blue' | 'teal' | 'indigo' | 'purple' = 'blue'
  ) => {
    return (
      <div>
        {label && (
          <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
            {label} {required && <span className="text-[#e52d35]">*</span>}
          </label>
        )}
        <button
          type="button"
          onClick={() => {
            setSheetSearchQuery('');
            setActiveSelectionSheet({
              title: `Select ${label.replace(/\*/g, '').trim()}`,
              options,
              selected: value,
              onSelect,
              searchable: searchable || options.length > 6,
              themeColor
            });
          }}
          className="w-full min-h-[46px] px-3.5 py-2 rounded-[11px] border border-[#dfe4ed] text-sm bg-white hover:border-slate-400 flex items-center justify-between text-left transition-colors cursor-pointer group focus:outline-none focus:border-[#315bea] focus:ring-3 focus:ring-[#315bea]/10"
        >
          <span className={value ? "text-[#1d2942] font-semibold leading-snug" : "text-[#a1a9b7] font-normal leading-snug"}>
            {label === 'Cook Preference' && value
              ? (() => {
                  const lower = value.toLowerCase();
                  if (lower.includes('basic')) return '👨‍🍳 Basic Cook (₹15,000 – ₹18,000)';
                  if (lower.includes('standard')) return '👨‍🍳 Standard Cook (₹18,000 – ₹25,000)';
                  if (lower.includes('premium')) return '👨‍🍳 Premium Chef (Above ₹25,000)';
                  return `👨‍🍳 ${value.split('(')[0].trim()}`;
                })()
              : (value || `Select ${label.replace(/\*/g, '').trim()}`)}
          </span>
          <ChevronDown className="w-4 h-4 text-[#778198] group-hover:text-[#1d2942] shrink-0 ml-2" />
        </button>
      </div>
    );
  };

  // ==========================================
  // LOCATION AUTO-FETCH (GEOLOCATION + REVERSE GEOCODE)
  // ==========================================
  const [fetchingLocation, setFetchingLocation] = useState(false);

  const setActiveAddress = (val: string) => {
    if (activeTab === 'commercial') setCAddress(val);
    else if (activeTab === 'homecook') setDAddress(val);
    else if (activeTab === 'daily') setDailyAddress(val);
    else setPartyAddress(val);
  };

  const handleFetchLocation = () => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      Swal.fire({ icon: 'error', title: 'Not Supported', text: 'Geolocation is not supported by your browser.', confirmButtonColor: '#315bea' });
      return;
    }
    setFetchingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
            { headers: { Accept: 'application/json' } }
          );
          const data = await res.json();
          const addr = data?.address || {};
          const parts = [
            addr.house_number,
            addr.road || addr.street,
            addr.suburb || addr.neighbourhood || addr.residential,
            addr.city || addr.town || addr.village || addr.state_district,
            addr.state,
            addr.postcode
          ].filter(Boolean);
          const formatted = parts.length > 0 ? parts.join(', ') : data?.display_name || `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
          setActiveAddress(formatted);

          if (addr.state) {
            const matchedState = ALL_INDIAN_STATES.find(
              (st) => st.toLowerCase() === String(addr.state).toLowerCase()
            );
            if (matchedState) {
              if (activeTab === 'commercial') setCState(matchedState);
              else if (activeTab === 'homecook') setDState(matchedState);
              else if (activeTab === 'daily') setDailyState(matchedState);
              else setPartyState(matchedState);

              const rawCity = String(addr.city || addr.town || addr.state_district || addr.county || '').toLowerCase();
              const districts = INDIA_STATES_AND_DISTRICTS[matchedState] || [];
              const matchedCity = districts.find(
                (ct) => rawCity.includes(ct.toLowerCase()) || ct.toLowerCase().includes(rawCity)
              );
              if (matchedCity) {
                if (activeTab === 'commercial') setCCity(matchedCity);
                else if (activeTab === 'homecook') setDCity(matchedCity);
                else if (activeTab === 'daily') setDailyCity(matchedCity);
                else setPartyCity(matchedCity);
              }
            }
          }
        } catch {
          Swal.fire({ icon: 'error', title: 'Location Error', text: 'Could not detect address from coordinates. Please enter manually.', confirmButtonColor: '#315bea' });
        } finally {
          setFetchingLocation(false);
        }
      },
      (err) => {
        setFetchingLocation(false);
        const msg =
          err.code === 1
            ? 'Location permission denied. Please allow location access in browser settings or enter address manually.'
            : 'Unable to detect your current location. Please enter address manually.';
        Swal.fire({ icon: 'warning', title: 'Location Access', text: msg, confirmButtonColor: '#315bea' });
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  // ==========================================
  // STEP VALIDATION & NAVIGATION
  // ==========================================
  const validateCurrentStep = (step: 1 | 2 | 3): string | null => {
    if (step === 1) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (activeTab === 'commercial') {
        if (!cName.trim()) return 'Please enter your Full Name.';
        if (!/^[6-9]\d{9}$/.test(cPhone.trim())) return 'Please enter a valid 10-digit mobile number.';
        if (!emailRegex.test(cEmail.trim())) return 'Please enter a valid Email Address for booking confirmation.';
        if (!cOutlet.trim()) return 'Please enter Outlet / Restaurant Name.';
        if (!cAddress.trim()) return 'Please enter Complete Address.';
      } else if (activeTab === 'homecook') {
        if (!dName.trim()) return 'Please enter your Full Name.';
        if (!/^[6-9]\d{9}$/.test(dPhone.trim())) return 'Please enter a valid 10-digit mobile number.';
        if (!emailRegex.test(dEmail.trim())) return 'Please enter a valid Email Address for booking confirmation.';
        if (!dAddress.trim()) return 'Please enter Complete Home Address.';
      } else if (activeTab === 'daily') {
        if (!dailyName.trim()) return 'Please enter your Full Name.';
        if (!/^[6-9]\d{9}$/.test(dailyPhone.trim())) return 'Please enter a valid 10-digit mobile number.';
        if (!emailRegex.test(dailyEmail.trim())) return 'Please enter a valid Email Address for booking confirmation.';
        if (dailyHiringPurpose === 'Commercial Outlet' && !dailyOutlet.trim()) return 'Please enter Outlet / Business Name.';
        if (!dailyAddress.trim()) return 'Please enter Complete Address.';
      } else if (activeTab === 'party') {
        if (!partyName.trim()) return 'Please enter your Full Name.';
        if (!/^[6-9]\d{9}$/.test(partyPhone.trim())) return 'Please enter a valid 10-digit mobile number.';
        if (!emailRegex.test(partyEmail.trim())) return 'Please enter a valid Email Address for booking confirmation.';
        if (!partyAddress.trim()) return 'Please enter Venue / Location Address.';
      }
    }
    return null;
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      const error = validateCurrentStep(currentStep as 1 | 2 | 3);
      if (error) {
        Swal.fire({ icon: 'warning', title: 'Required Field Missing', text: error, confirmButtonColor: '#315bea' });
        return;
      }
      setCurrentStep((currentStep + 1) as 1 | 2 | 3 | 4);
      scrollToTop();
    } else {
      handleSubmitBooking();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as 1 | 2 | 3 | 4);
      scrollToTop();
    }
  };

  // ==========================================
  // FINAL SUBMISSION LOGIC (EXACT BACKEND PAYLOAD)
  // ==========================================
  const handleSubmitBooking = async () => {
    if (!termsAccepted) {
      Swal.fire({
        icon: 'warning',
        title: 'Terms & Conditions',
        text: 'Please accept the terms and conditions before submitting.',
        confirmButtonColor: '#315bea'
      });
      return;
    }

    setIsSubmitting(true);
    let requestPayload: any = {};

    try {
      if (activeTab === 'commercial') {
        const allCommercialStaff = commercialStaffList.map(p => {
          const resolvedSalary = p.isSalaryCustom ? (p.salaryCustomVal || p.salary) : p.salary;
          return {
            role: p.title,
            category: p.category,
            count: p.openings,
            salary: resolvedSalary,
            salaryRange: resolvedSalary,
            experience: p.isExpCustom ? (p.expCustomVal || p.experience) : p.experience,
            joiningTimeline: cJoining,
            allowedLeave: cLeave,
            notes: cNotes,
            isUrgent: cIsUrgent
          };
        });

        const primary = allCommercialStaff[0];
        const totalOpenings = allCommercialStaff.reduce((sum, s) => sum + s.count, 0);

        requestPayload = {
          jobCategory: 'hotel',
          category: 'hotel',
          bookingType: 'regular',
          hiringPurpose: 'commercial',
          hiringType: 'Commercial Staff Hiring',
          title: `${primary.role} Required at ${cOutlet.trim()}`,
          name: cName.trim(),
          contactName: cName.trim(),
          phone: cPhone.trim().replace(/\D/g, ''),
          contactPhone: cPhone.trim().replace(/\D/g, ''),
          email: cEmail.trim(),
          contactEmail: cEmail.trim(),
          state: cState.trim(),
          city: cCity.trim(),
          address: cAddress.trim(),
          location: `${cAddress.trim()}, ${cCity.trim()}, ${cState.trim()}`,
          outletName: cOutlet.trim(),
          serviceCategory: primary.category,
          jobPosition: primary.role,
          vacancies: totalOpenings,
          packageOrGuestOrVacancy: `${totalOpenings} Openings`,
          salaryRange: primary.salary,
          salary: primary.salary,
          experience: primary.experience,
          experienceRange: primary.experience,
          joiningType: cJoining,
          allowedLeave: cLeave,
          notes: cNotes.trim(),
          isUrgent: cIsUrgent,
          commercialStaffList: allCommercialStaff,
          pricing: { processingFee: 299, advance: 299, total: 299 },
          source: 'web'
        };
      } else if (activeTab === 'homecook') {
        const allDomesticStaff = domesticStaffList.map(p => ({
          role: 'Domestic Cook',
          genderPref: p.genderPreference,
          count: 1,
          cookPreference: p.cookPreference,
          familyMembers: p.familyMembers,
          foodPreference: p.foodPreference,
          serviceDuration: p.serviceDuration,
          joiningTimeline: dJoining,
          allowedLeave: dLeave,
          notes: dNotes
        }));

        const primary = domesticStaffList[0];

        requestPayload = {
          jobCategory: 'home',
          category: 'domestic',
          bookingType: 'regular',
          hiringPurpose: 'domestic',
          hiringType: 'Domestic Cook / Staff Hiring',
          title: `Domestic Cook Required (${primary.cookPreference.split('@')[0].trim()})`,
          name: dName.trim(),
          contactName: dName.trim(),
          phone: dPhone.trim().replace(/\D/g, ''),
          contactPhone: dPhone.trim().replace(/\D/g, ''),
          email: dEmail.trim(),
          contactEmail: dEmail.trim(),
          state: dState.trim(),
          city: dCity.trim(),
          address: dAddress.trim(),
          location: `${dAddress.trim()}, ${dCity.trim()}, ${dState.trim()}`,
          outletName: 'Home / Residence',
          jobPosition: 'Domestic Cook',
          packageOrGuestOrVacancy: `${allDomesticStaff.length} Staff`,
          cookPreference: primary.cookPreference,
          genderPreference: primary.genderPreference,
          familyMembers: primary.familyMembers,
          foodPreference: primary.foodPreference,
          serviceDuration: primary.serviceDuration,
          joiningType: dJoining,
          allowedLeave: dLeave,
          notes: dNotes.trim(),
          domesticStaffList: allDomesticStaff.map((item) => {
            const prefLower = String(item.cookPreference || '').toLowerCase();
            const derivedSalary = prefLower.includes('basic')
              ? '₹14,000 - ₹18,000/month'
              : prefLower.includes('premium')
                ? 'Above ₹25,000/month'
                : '₹18,000 - ₹25,000/month';
            return {
              ...item,
              salary: item.salary || derivedSalary,
              salaryRange: item.salaryRange || derivedSalary,
            };
          }),
          salaryRange: (() => {
            const prefLower = String(primary.cookPreference || '').toLowerCase();
            if (prefLower.includes('basic')) return '₹14,000 - ₹18,000/month';
            if (prefLower.includes('premium')) return 'Above ₹25,000/month';
            return '₹18,000 - ₹25,000/month';
          })(),
          pricing: { processingFee: 299, advance: 299, total: 299 },
          source: 'web'
        };
      } else if (activeTab === 'daily') {
        const rolesSummary = dailyStaffList.map(s => `${s.role} x ${s.count}`).join(', ');
        requestPayload = {
          jobCategory: 'daily',
          category: 'daily',
          bookingType: 'daily',
          hiringType: 'Daily Basis Staff Hiring',
          title: `Daily Staff: ${rolesSummary}`,
          hiringPurpose: dailyHiringPurpose,
          outletName: dailyHiringPurpose === 'Commercial Outlet' ? dailyOutlet.trim() : 'Domestic Residence',
          name: dailyName.trim(),
          contactName: dailyName.trim(),
          phone: dailyPhone.trim().replace(/\D/g, ''),
          contactPhone: dailyPhone.trim().replace(/\D/g, ''),
          email: dailyEmail.trim(),
          contactEmail: dailyEmail.trim(),
          state: dailyState.trim(),
          city: dailyCity.trim(),
          address: dailyAddress.trim(),
          location: `${dailyAddress.trim()}, ${dailyCity.trim()}, ${dailyState.trim()}`,
          notes: dailyNotes.trim(),
          appliedCoupon: dailyAppliedCoupon,
          staffRequirements: dailyStaffList.map(s => ({
            role: s.role,
            count: s.count,
            days: s.days,
            ratePerDay: Number(s.ratePerDay) || 1499,
            startDate: s.startDate,
            endDate: s.endDate,
            startTime: s.startTime,
            endTime: s.endTime,
            timing: `${s.startTime} - ${s.endTime}`
          })),
          pricing: {
            staffCharges: dailyStaffTotal,
            discount: dailyDiscountAmount,
            gst: dailyGst,
            totalAmount: dailyTotalAmount,
            advance: dailyAdvancePayable,
            advancePayable: dailyAdvancePayable,
            duePay: dailyTotalAmount - dailyAdvancePayable
          },
          billingSummary: {
            staffChargesTotal: dailyStaffTotal,
            discount: dailyDiscountAmount,
            gst: dailyGst,
            totalAmount: dailyTotalAmount,
            advancePayable: dailyAdvancePayable
          },
          source: 'web'
        };
      } else if (activeTab === 'party') {
        const allDishes: string[] = [];
        partyDaysList.forEach(d => {
          d.meals.forEach(m => {
            m.selectedDishes.forEach(dish => {
              if (dish && !allDishes.includes(dish)) allDishes.push(dish);
            });
          });
        });

        requestPayload = {
          jobCategory: 'party',
          category: 'party',
          bookingType: 'party',
          hiringType: 'Chef for Party Booking',
          title: `${partyDaysList[0]?.occasion || 'Party'} - Chef for Party`,
          occasion: partyDaysList[0]?.occasion || 'Party',
          name: partyName.trim(),
          contactName: partyName.trim(),
          phone: partyPhone.trim().replace(/\D/g, ''),
          contactPhone: partyPhone.trim().replace(/\D/g, ''),
          email: partyEmail.trim(),
          contactEmail: partyEmail.trim(),
          state: partyState.trim(),
          city: partyCity.trim(),
          address: partyAddress.trim(),
          venueAddress: partyAddress.trim(),
          location: `${partyAddress.trim()}, ${partyCity.trim()}, ${partyState.trim()}`,
          dateOfEvent: partyDaysList[0]?.date || tomorrowStr,
          noOfGuests: String(totalPartyGuests),
          guestCount: totalPartyGuests,
          packageOrGuestOrVacancy: `${totalPartyGuests} Guests`,
          appliedCoupon: partyAppliedCoupon,
          eventDates: partyDaysList.map(d => ({
            occasion: d.occasion,
            date: d.date,
            meals: d.meals.map(m => {
              const plannedCount = m.menuChoice === 'now'
                ? m.selectedDishes.length
                : Object.values(m.categoryDishCounts || {}).reduce((sum, cnt) => sum + cnt, 0);
              return {
                mealType: m.mealType,
                servingTime: m.servingTime,
                guests: m.guests,
                foodPreference: m.foodPreference,
                menuChoice: m.menuChoice,
                selectedDishes: m.selectedDishes,
                categoryDishCounts: m.categoryDishCounts,
                totalDishesCount: plannedCount,
                notes: m.notes
              };
            })
          })),
          partyRequirement: {
            guestCount: totalPartyGuests,
            datesCount: partyDaysList.length,
            appliedCoupon: partyAppliedCoupon,
            dates: partyDaysList,
            addOns: {
              burnerStove: partyBurnerStove,
              crockery: partyCrockery,
              kitchenCleaner: partyKitchenCleaner,
              waiterStaff: partyWaiterStaff ? partyWaiterCount : 0
            },
            menuDetails: allDishes.join(', ')
          },
          staffRequirements: [
            {
              role: 'Chef for Party',
              genderPref: 'Any Gender',
              count: 1,
              ratePerDay: Math.max(1500, Math.round(partyTotalAmount / (partyDaysList.length || 1))),
              days: partyDaysList.length || 1,
              startDate: partyDaysList[0]?.date || tomorrowStr,
              endDate: partyDaysList[partyDaysList.length - 1]?.date || tomorrowStr
            }
          ],
          pricing: {
            guestCookingCharges: partyGuestCookingCharge,
            dishesCookingCharges: partyDishesCookingCharge,
            addOnsCharges: partyAddOnsCharge,
            subtotal: partySubtotal,
            discount: partyDiscountAmount,
            gst: partyGst,
            totalAmount: partyTotalAmount,
            advance: partyAdvancePayable,
            advancePayable: partyAdvancePayable,
            duePay: partyTotalAmount - partyAdvancePayable
          },
          source: 'web'
        };
      }

      saveCustomerProfileLocal(String(requestPayload.phone || ''), {
        name: String(requestPayload.name || ''),
        email: String(requestPayload.email || ''),
        state: String(requestPayload.state || ''),
        city: String(requestPayload.city || ''),
        address: String(requestPayload.address || ''),
        outletName: String(requestPayload.outletName || ''),
      });

      const res = await fetch(`${API_BASE}/api/jobs/web-commercial-booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestPayload)
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not submit booking. Please try again.');
      }

      let refCode = `ZOMO-${Math.floor(100000 + Math.random() * 900000)}`;
      if (data.jobs && data.jobs[0]?.jobCode) {
        refCode = data.jobs[0].jobCode;
      }
      setGeneratedBookingId(refCode);

      const buildSuccessPayload = (isPaid: boolean): BookingSuccessData => {
        const serviceLabelMap: Record<ServiceTabType, string> = {
          commercial: 'Hotel & Restaurant Staff Hiring',
          homecook: 'Home Cook / Domestic Maid',
          daily: 'Daily / Urgent Staff Booking',
          party: 'Chef for Party & Events',
        };
        const nowIso = new Date().toISOString();
        const pricingObj = (requestPayload.pricing || {}) as Record<string, unknown>;
        const totalAmt = Number(pricingObj.advancePayable || pricingObj.advance || pricingObj.totalAmount || pricingObj.total || 0);
        const gstAmt = Number(pricingObj.gst || 0);
        const subAmt = Number(pricingObj.staffCharges || pricingObj.processingFee || 0);
        const discountAmt = Number(pricingObj.discount || 0);
        const staffArr = Array.isArray(requestPayload.staffRequirements)
          ? (requestPayload.staffRequirements as Array<Record<string, unknown>>)
          : Array.isArray(requestPayload.commercialStaffList)
          ? (requestPayload.commercialStaffList as Array<Record<string, unknown>>)
          : Array.isArray(requestPayload.domesticStaffList)
          ? (requestPayload.domesticStaffList as Array<Record<string, unknown>>)
          : [];
        const reqSummary = staffArr.length > 0
          ? staffArr.map((s) => `${s.role || s.cookPreference || 'Staff'} × ${s.count || 1}`).join(', ')
          : requestPayload.title
          ? String(requestPayload.title)
          : '';

        return {
          serviceType: serviceLabelMap[activeTab],
          bookingId: refCode,
          receiptNo: refCode,
          customerName: String(requestPayload.name || ''),
          customerMobile: String(requestPayload.phone || ''),
          customerEmail: String(requestPayload.email || ''),
          bookingDateTime: nowIso,
          paymentStatus: isPaid ? 'PAID' : 'PENDING',
          paymentDateTime: isPaid ? nowIso : '',
          paymentMethod: isPaid ? 'Online (Cashfree)' : '',
          subtotal: subAmt > 0 ? subAmt : null,
          gstAmount: gstAmt > 0 ? gstAmt : null,
          discountAmount: discountAmt > 0 ? discountAmt : null,
          totalAmount: totalAmt > 0 ? totalAmt : null,
          serviceLocation: String(requestPayload.location || `${requestPayload.city || ''}, ${requestPayload.state || ''}`),
          serviceDate: requestPayload.dateOfEvent ? String(requestPayload.dateOfEvent) : '',
          requirements: reqSummary,
          notes: requestPayload.notes ? String(requestPayload.notes) : '',
        };
      };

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
          const cfEnv = (data.environment === 'SANDBOX' || data.environment === 'TEST') ? 'sandbox' : 'production';
          const cashfree = (window as any).Cashfree({ mode: cfEnv });
          const result = await cashfree.checkout({
            paymentSessionId: data.paymentSessionId,
            redirectTarget: '_modal'
          });
          if (result?.error) {
            Swal.fire({
              icon: 'error',
              title: 'Payment Not Completed',
              text: result.error?.message || `Your requirement (${refCode}) was saved as pending, but payment was cancelled or rejected.`,
              confirmButtonColor: '#315bea'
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
                      type:
                        activeTab === 'party'
                          ? 'party_job_advance'
                          : activeTab === 'daily'
                            ? 'daily_job_advance'
                            : 'job_post_fee',
                    }),
                  });
                }
              } catch {
                // Non-blocking
              }
            }
            setBookingSuccessData(buildSuccessPayload(true));
            setBookingSuccess(true);
            notifyHiringAdmin({
              ...requestPayload,
              serviceType: activeTab,
              refCode,
              paymentStatus: 'PAID',
            });
          }
        } else {
          Swal.fire({
            icon: 'warning',
            title: 'Payment Gateway Unavailable',
            text: `Your requirement (${refCode}) is saved, but the payment gateway could not load. Please retry or complete payment in the Zomocook App.`,
            confirmButtonColor: '#315bea'
          });
        }
      } else {
        setBookingSuccessData(buildSuccessPayload(false));
        setBookingSuccess(true);
      }
    } catch (err: any) {
      console.error('Submission error:', err);
      Swal.fire({
        icon: 'error',
        title: 'Submission Failed',
        text: err.message || 'Server error while submitting requirement. Please try again.',
        confirmButtonColor: '#315bea'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const stepHeadings: Record<1 | 2 | 3 | 4, { icon: string; title: string; subtitle: string }> = {
    1: { icon: '👋', title: 'Great start!', subtitle: "Let's get to know you and your location." },
    2: {
      icon: activeTab === 'party' ? '🍽️' : '👨‍🍳',
      title: activeTab === 'party' ? 'Plan Your Party Menu!' : 'Build Your Dream Team!',
      subtitle: activeTab === 'party'
        ? 'Tell us about your event dates, meals and guests.'
        : 'Tell us which staff members you need.'
    },
    3: { icon: '✨', title: 'Almost there!', subtitle: 'A few more details to find the right match.' },
    4: { icon: '🎉', title: 'One step away!', subtitle: 'Review your requirement before posting.' }
  };

  const stepLabels = [
    { num: 1, label: 'Personal\nDetails' },
    { num: 2, label: activeTab === 'party' ? 'Event &\nMeals' : 'Requirement\nDetails' },
    { num: 3, label: activeTab === 'party' ? 'Add-ons &\nCoupon' : 'Additional\nDetails' },
    { num: 4, label: 'Review &\nPost' }
  ];

  // Helper for Summary Rows in Step 4
  const SummaryRow = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between items-start gap-3 py-2.5 border-b border-[#f0f2f6] text-[13px] last:border-b-0">
      <span className="text-[#7b8491] shrink-0">{label}</span>
      <strong className="text-right text-[#172554] font-bold break-words max-w-[65%]">{value || 'Not provided'}</strong>
    </div>
  );

  const SummaryGroup = ({ title, onEdit, children }: { title: string; onEdit?: () => void; children: React.ReactNode }) => (
    <div className="mb-4">
      <div className="flex items-center justify-between gap-2 bg-[#111827] px-3.5 py-2.5 rounded-[9px] mb-2">
        <h4 className="text-[13.5px] font-extrabold text-white truncate">
          {title}
        </h4>
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="px-2.5 py-1 rounded-md bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
          >
            <span>✎</span>
            <span>Edit</span>
          </button>
        )}
      </div>
      <div className="px-1">{children}</div>
    </div>
  );

  if (showServiceSelector && !bookingSuccess) {
    const selectorCards: Array<{
      service: ServiceTabType;
      badge: string;
      badgeIcon: string;
      badgeClass: string;
      cardClass: string;
      title: string;
      desc: string;
      photo: string;
      alt: string;
    }> = [
      {
        service: 'homecook',
        badge: 'Trusted & Verified',
        badgeIcon: '✓',
        badgeClass: 'text-[#087b59] bg-[#e8f8f1] border-[#ccefe0]',
        cardClass: 'bg-gradient-to-br from-[#fff6f0] to-[#fffdfb] border-[#f6e2d7] hover:from-[#fff0e6] hover:to-[#fffaf7]',
        title: 'Domestic Cook Hiring',
        desc: 'Hire a home cook for 10-hour or 24-hour live-in service.',
        photo: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=280&h=240&fit=crop',
        alt: 'Home cook preparing a fresh meal in a modern home kitchen',
      },
      {
        service: 'commercial',
        badge: 'Most Reliable',
        badgeIcon: '★',
        badgeClass: 'text-[#1557a6] bg-[#eaf2ff] border-[#d9e8ff]',
        cardClass: 'bg-gradient-to-br from-[#eff6ff] to-[#fbfdff] border-[#dce9fb] hover:from-[#e7f1ff] hover:to-[#f7fbff]',
        title: 'Commercial Staff Hiring',
        desc: 'Chefs, waiters, helpers and managers for hotels, restaurants and cafés.',
        photo: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=280&h=240&fit=crop',
        alt: 'Professional chefs working together in a hotel commercial kitchen',
      },
      {
        service: 'daily',
        badge: 'Quick Booking',
        badgeIcon: '⚡',
        badgeClass: 'text-[#b65a08] bg-[#fff4e7] border-[#ffe2bf]',
        cardClass: 'bg-gradient-to-br from-[#f0faf5] to-[#fbfefc] border-[#dcefe4] hover:from-[#e7f7ef] hover:to-[#f7fcf9]',
        title: 'Daily / Urgent Staff',
        desc: 'Temporary chefs, cooks, helpers and waiters for short-term needs.',
        photo: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=280&h=240&fit=crop',
        alt: 'Kitchen staff preparing food during a busy restaurant service',
      },
      {
        service: 'party',
        badge: 'Most Popular',
        badgeIcon: '★',
        badgeClass: 'text-[#7143bd] bg-[#f3edff] border-[#e3d7ff]',
        cardClass: 'bg-gradient-to-br from-[#f7f2ff] to-[#fdfbff] border-[#e8def8] hover:from-[#f1eaff] hover:to-[#faf7ff]',
        title: 'Chef for Party & Events',
        desc: 'Book a private chef for birthdays, house parties and celebrations.',
        photo: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=280&h=240&fit=crop',
        alt: 'Private chef preparing a buffet for a home celebration',
      },
    ];

    return (
      <div
        className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-5 bg-[#051226]/65 backdrop-blur-sm animate-in fade-in duration-150"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="zcServiceModalTitle"
          className="relative w-full max-w-[850px] max-h-[85dvh] sm:max-h-[90dvh] flex flex-col overflow-hidden bg-white border border-white/70 rounded-[23px] sm:rounded-[25px] shadow-[0_24px_70px_rgba(5,25,54,0.22)]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative shrink-0 overflow-hidden px-5 sm:px-8 pt-5 pb-4 sm:pt-7 sm:pb-6 bg-gradient-to-br from-[#0c2d58] via-[#123f78] to-[#174b82] text-white">
            <div className="absolute w-64 h-64 rounded-full border border-white/15 -right-24 -top-36 pointer-events-none" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close popup"
              className="absolute right-3.5 sm:right-5 top-3.5 sm:top-5 z-20 w-9 h-9 rounded-full border border-white/40 bg-white/15 hover:bg-white/25 text-white text-xl flex items-center justify-center cursor-pointer transition shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="inline-block border border-white/25 bg-white/10 px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-extrabold text-[#d9e8ff]">
              Find the right service
            </span>
            <h2 id="zcServiceModalTitle" className="mt-2.5 mb-1 pr-10 text-xl sm:text-[30px] font-extrabold leading-tight tracking-tight">
              How can Zomocook help you?
            </h2>
            <p className="text-[12.5px] sm:text-[13px] text-[#dce8f7] max-w-xl leading-relaxed">
              Select a service to view details and submit your hiring requirement.
            </p>
          </div>

          <div className="p-4 sm:p-7 flex-1 overflow-y-auto overscroll-contain">
            <div className="grid sm:grid-cols-2 gap-3">
              {selectorCards.map((card) => (
                <button
                  key={card.service}
                  type="button"
                  onClick={() => {
                    setActiveTab(card.service);
                    setCurrentStep(1);
                    setShowServiceSelector(false);
                  }}
                  className={`relative w-full text-left flex items-center gap-3.5 p-3 sm:p-4 border rounded-[17px] min-h-[104px] sm:min-h-[130px] cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_13px_26px_rgba(17,55,100,0.09)] ${card.cardClass}`}
                >
                  <img
                    src={card.photo}
                    alt={card.alt}
                    className="w-[88px] h-[78px] sm:w-[112px] sm:h-[96px] rounded-[11px] sm:rounded-[13px] object-cover border border-[#e5ebf3] shadow-sm shrink-0 bg-[#edf2f8]"
                  />
                  <div className="flex flex-col items-start gap-1.5 min-w-0 flex-1 pr-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-extrabold tracking-wide border whitespace-nowrap ${card.badgeClass}`}>
                      <span aria-hidden="true">{card.badgeIcon}</span>
                      {card.badge}
                    </span>
                    <h3 className="text-[13.5px] sm:text-[15px] font-extrabold text-[#172d4d] leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-[11px] sm:text-[11.5px] text-[#718096] leading-snug">
                      {card.desc}
                    </p>
                  </div>
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 sm:top-4 sm:translate-y-0 text-[#9aabc0] text-lg font-extrabold" aria-hidden="true">
                    ›
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-[#edf1f6] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2.5">
              <p className="text-[11px] text-[#8090a5]">
                Not sure which option to choose? Our team can help you identify the right service.
              </p>
              <a
                href="tel:+919519808734"
                className="text-xs font-extrabold text-[#174d8a] hover:underline whitespace-nowrap"
              >
                Call Zomocook: +91 95198 08734
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 bg-black/65 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-150"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) setShowExitConfirm(true);
      }}
    >
      <div
        className="relative w-full max-w-[780px] bg-[#f5f7fc] sm:rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col h-full sm:h-auto sm:max-h-[94vh] border border-[#e5eaf2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* COMPACT TOP BAR (SERVICE BADGE + CLOSE BUTTON) */}
        <div className="px-4 pt-3 pb-1 flex items-center justify-between shrink-0 bg-[#f5f7fc]">
          <div className="flex items-center gap-2">
            {!initialService && !bookingSuccess && (
              <button
                type="button"
                onClick={() => setShowServiceSelector(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[10px] bg-white border border-[#dce4f0] hover:bg-slate-50 text-[#123f78] text-xs font-extrabold cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Services</span>
              </button>
            )}
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-white text-xs font-extrabold shadow-xs ${tabTheme.accentGrad}`}>
              {activeTab === 'commercial' && '👨‍🍳 Commercial Hiring'}
              {activeTab === 'homecook' && '🏠 Domestic Hiring'}
              {activeTab === 'daily' && '📅 Daily Basis Staff'}
              {activeTab === 'party' && '🍽️ Chef for Party'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowExitConfirm(true)}
            className="w-8 h-8 rounded-full bg-white border border-[#e5eaf2] hover:bg-slate-100 text-slate-600 flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* SCROLLABLE BODY */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-3.5 sm:px-6 pt-3 pb-6 space-y-4">
          {bookingSuccess ? (
            /* SUCCESS SCREEN */
            <div className="bg-white border border-[#e5eaf2] rounded-[20px] p-6 sm:p-10 text-center shadow-[0_8px_30px_rgba(28,48,95,0.06)] max-w-md mx-auto my-6">
              <div className="text-5xl mb-3">🎉</div>
              <h2 className="text-xl font-extrabold text-[#16a36a] mb-1.5">Requirement Submitted!</h2>
              <p className="text-sm text-[#778198] mb-4">
                Your hiring requirement has been submitted successfully. Our team will contact you shortly.
              </p>
              <div className="p-3 bg-[#f5f7fc] rounded-xl border border-[#e5eaf2] inline-block mb-5">
                <span className="text-[11px] text-[#778198] block font-semibold">Registration Reference</span>
                <strong className="text-base font-extrabold text-[#315bea] font-mono">{generatedBookingId}</strong>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => { setBookingSuccess(false); setCurrentStep(1); onClose(); }}
                  className={`px-6 py-3 rounded-[11px] ${tabTheme.accentGrad} text-white font-bold text-sm shadow-sm cursor-pointer`}
                >
                  Done &amp; Close
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* COMPACT HERO HEADER (NO BIG DARK GRADIENT BANNER!) */}
              <div className="text-center pt-1 pb-1">
                <div className="w-11 h-11 rounded-[15px] bg-gradient-to-br from-[#e9efff] to-[#dce7ff] flex items-center justify-center text-2xl mx-auto mb-1.5 shadow-2xs">
                  {stepHeadings[currentStep].icon}
                </div>
                <h2 className="text-[18px] sm:text-[20px] font-extrabold text-[#172554] leading-tight">
                  {stepHeadings[currentStep].title}
                </h2>
                <p className="text-[12.5px] text-[#778198] mt-0.5">
                  {stepHeadings[currentStep].subtitle}
                </p>
              </div>

              {/* 4-STEP PROGRESS BAR */}
              <div className="flex justify-between items-start px-1 sm:px-4 pb-2">
                {stepLabels.map((st, idx) => {
                  const isActive = currentStep === st.num;
                  const isDone = currentStep > st.num;
                  return (
                    <div
                      key={st.num}
                      onClick={() => {
                        if (isDone) {
                          setCurrentStep(st.num as 1 | 2 | 3 | 4);
                          scrollToTop();
                        }
                      }}
                      className={`flex-1 text-center relative ${isDone ? 'cursor-pointer' : ''}`}
                    >
                      {/* Connecting Line */}
                      {idx < stepLabels.length - 1 && (
                        <div
                          className={`absolute h-[3px] top-[16px] left-[calc(50%+18px)] w-[calc(100%-36px)] transition-colors duration-200 ${
                            isDone ? 'bg-[#16a36a]' : 'bg-[#e0e5ee]'
                          }`}
                        />
                      )}

                      {/* Circle */}
                      <div
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full mx-auto mb-1.5 flex items-center justify-center text-xs sm:text-sm font-extrabold border-2 relative z-10 transition-all ${
                          isDone
                            ? 'bg-[#16a36a] border-[#16a36a] text-white'
                            : isActive
                            ? `${tabTheme.accentBg} ${tabTheme.accentBorder} text-white shadow-xs`
                            : 'bg-white border-[#dce1ea] text-[#929bad]'
                        }`}
                      >
                        {isDone ? '✓' : st.num}
                      </div>

                      {/* Label */}
                      <div
                        className={`text-[10px] sm:text-[11px] font-bold leading-tight whitespace-pre-line ${
                          isDone
                            ? 'text-[#16a36a]'
                            : isActive
                            ? tabTheme.accentText
                            : 'text-[#929bad]'
                        }`}
                      >
                        {st.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ===================================================== */}
              {/* STEP 1: PERSONAL DETAILS (ALL 4 TABS)                 */}
              {/* ===================================================== */}
              {currentStep === 1 && (
                <section className="bg-white border border-[#e5eaf2] rounded-[20px] p-4 sm:p-5 shadow-[0_8px_30px_rgba(28,48,95,0.06)] space-y-4 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between border-b border-[#e5eaf2] pb-3">
                    <h3 className="text-[16px] sm:text-[17px] font-extrabold text-[#172554]">Personal Details</h3>
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${tabTheme.tagBg}`}>
                      STEP 01 / 04
                    </span>
                  </div>

                  {/* Daily Basis Hiring Purpose Toggle */}
                  {activeTab === 'daily' && (
                    <div>
                      <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
                        Hiring Purpose <span className="text-[#e52d35]">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setDailyHiringPurpose('Commercial Outlet')}
                          className={`py-2.5 rounded-[11px] font-bold text-xs sm:text-sm border transition-all cursor-pointer ${
                            dailyHiringPurpose === 'Commercial Outlet'
                              ? 'bg-[#4338CA] text-white border-[#4338CA] shadow-2xs'
                              : 'bg-[#f5f7fc] text-[#283653] border-[#dfe4ed] hover:bg-slate-100'
                          }`}
                        >
                          🏢 Commercial Outlet
                        </button>
                        <button
                          type="button"
                          onClick={() => setDailyHiringPurpose('Domestic Home')}
                          className={`py-2.5 rounded-[11px] font-bold text-xs sm:text-sm border transition-all cursor-pointer ${
                            dailyHiringPurpose === 'Domestic Home'
                              ? 'bg-[#16a36a] text-white border-[#16a36a] shadow-2xs'
                              : 'bg-[#f5f7fc] text-[#283653] border-[#dfe4ed] hover:bg-slate-100'
                          }`}
                        >
                          🏠 Domestic / Home
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
                      Full Name <span className="text-[#e52d35]">*</span>
                    </label>
                    <input
                      type="text"
                      value={
                        activeTab === 'commercial' ? cName
                        : activeTab === 'homecook' ? dName
                        : activeTab === 'daily' ? dailyName
                        : partyName
                      }
                      onChange={(e) => {
                        const v = e.target.value;
                        if (activeTab === 'commercial') setCName(v);
                        else if (activeTab === 'homecook') setDName(v);
                        else if (activeTab === 'daily') setDailyName(v);
                        else setPartyName(v);
                      }}
                      placeholder="Enter your full name"
                      className="w-full h-[46px] px-3.5 rounded-[11px] border border-[#dfe4ed] bg-white text-[#1d2942] font-medium text-sm focus:border-[#315bea] focus:outline-none focus:ring-3 focus:ring-[#315bea]/10"
                    />
                  </div>

                  {/* Mobile Number + OTP */}
                  <PhoneOtpVerificationInput
                    phone={
                      activeTab === 'commercial' ? cPhone
                      : activeTab === 'homecook' ? dPhone
                      : activeTab === 'daily' ? dailyPhone
                      : partyPhone
                    }
                    setPhone={(v) => {
                      if (activeTab === 'commercial') setCPhone(v);
                      else if (activeTab === 'homecook') setDPhone(v);
                      else if (activeTab === 'daily') setDailyPhone(v);
                      else setPartyPhone(v);
                    }}
                    isVerified={
                      activeTab === 'commercial' ? cPhoneVerified
                      : activeTab === 'homecook' ? dPhoneVerified
                      : activeTab === 'daily' ? dailyPhoneVerified
                      : partyPhoneVerified
                    }
                    setIsVerified={(v) => {
                      if (activeTab === 'commercial') setCPhoneVerified(v);
                      else if (activeTab === 'homecook') setDPhoneVerified(v);
                      else if (activeTab === 'daily') setDailyPhoneVerified(v);
                      else setPartyPhoneVerified(v);
                    }}
                    themeColor={tabTheme.colorKey}
                  />

                  {/* Email Address */}
                  <div>
                    <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
                      Email Address <span className="text-[#e52d35]">*</span>
                    </label>
                    <input
                      type="email"
                      value={
                        activeTab === 'commercial' ? cEmail
                        : activeTab === 'homecook' ? dEmail
                        : activeTab === 'daily' ? dailyEmail
                        : partyEmail
                      }
                      onChange={(e) => {
                        const v = e.target.value;
                        if (activeTab === 'commercial') setCEmail(v);
                        else if (activeTab === 'homecook') setDEmail(v);
                        else if (activeTab === 'daily') setDailyEmail(v);
                        else setPartyEmail(v);
                      }}
                      placeholder="Enter email for booking confirmation"
                      className="w-full h-[46px] px-3.5 rounded-[11px] border border-[#dfe4ed] bg-white text-[#1d2942] font-medium text-sm focus:border-[#315bea] focus:outline-none focus:ring-3 focus:ring-[#315bea]/10"
                    />
                  </div>

                  {/* Outlet / Restaurant Name (Commercial & Daily Commercial) */}
                  {(activeTab === 'commercial' || (activeTab === 'daily' && dailyHiringPurpose === 'Commercial Outlet')) && (
                    <div>
                      <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
                        Outlet / Restaurant Name <span className="text-[#e52d35]">*</span>
                      </label>
                      <input
                        type="text"
                        value={activeTab === 'commercial' ? cOutlet : dailyOutlet}
                        onChange={(e) => activeTab === 'commercial' ? setCOutlet(e.target.value) : setDailyOutlet(e.target.value)}
                        placeholder="Enter outlet / restaurant name"
                        className="w-full h-[46px] px-3.5 rounded-[11px] border border-[#dfe4ed] bg-white text-[#1d2942] font-medium text-sm focus:border-[#315bea] focus:outline-none focus:ring-3 focus:ring-[#315bea]/10"
                      />
                    </div>
                  )}

                  {/* State & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {renderDropdownTrigger(
                      'State',
                      activeTab === 'commercial' ? cState : activeTab === 'homecook' ? dState : activeTab === 'daily' ? dailyState : partyState,
                      ALL_INDIAN_STATES,
                      (val) => {
                        if (activeTab === 'commercial') setCState(val);
                        else if (activeTab === 'homecook') setDState(val);
                        else if (activeTab === 'daily') setDailyState(val);
                        else setPartyState(val);
                      },
                      true,
                      true,
                      tabTheme.colorKey
                    )}
                    {renderDropdownTrigger(
                      'City',
                      activeTab === 'commercial' ? cCity : activeTab === 'homecook' ? dCity : activeTab === 'daily' ? dailyCity : partyCity,
                      INDIA_STATES_AND_DISTRICTS[
                        activeTab === 'commercial' ? cState : activeTab === 'homecook' ? dState : activeTab === 'daily' ? dailyState : partyState
                      ] || [],
                      (val) => {
                        if (activeTab === 'commercial') setCCity(val);
                        else if (activeTab === 'homecook') setDCity(val);
                        else if (activeTab === 'daily') setDailyCity(val);
                        else setPartyCity(val);
                      },
                      true,
                      true,
                      tabTheme.colorKey
                    )}
                  </div>

                  {/* Complete Address */}
                  <div>
                    <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
                      {activeTab === 'party' ? 'Venue / Location Address' : 'Complete Address'} <span className="text-[#e52d35]">*</span>
                    </label>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-[12px] border border-[#dfe4ed] focus-within:border-[#315bea] focus-within:ring-3 focus-within:ring-[#315bea]/10 bg-white">
                      <MapPin className="w-4 h-4 text-[#94a3b8] shrink-0" />
                      <input
                        type="text"
                        value={
                          activeTab === 'commercial' ? cAddress
                          : activeTab === 'homecook' ? dAddress
                          : activeTab === 'daily' ? dailyAddress
                          : partyAddress
                        }
                        onChange={(e) => setActiveAddress(e.target.value)}
                        placeholder={
                          activeTab === 'commercial'
                            ? 'Enter your complete business address'
                            : activeTab === 'party'
                            ? 'Enter complete party venue address / farmhouse / hall'
                            : 'Enter your complete address'
                        }
                        className="flex-1 min-w-0 py-1.5 bg-transparent text-[#1d2942] font-medium text-sm focus:outline-none placeholder:text-[#94a3b8]"
                      />
                      <span className="h-7 w-[1px] bg-[#e2e8f0] shrink-0" />
                      <button
                        type="button"
                        onClick={handleFetchLocation}
                        disabled={fetchingLocation}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[9px] bg-[#eef2ff] hover:bg-[#e0e7ff] text-[#3730a3] text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors disabled:opacity-60"
                      >
                        {fetchingLocation ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <LocateFixed className="w-3.5 h-3.5" />
                        )}
                        <span>{fetchingLocation ? 'Detecting...' : 'Fetch Location'}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleFetchLocation}
                      disabled={fetchingLocation}
                      className="w-full mt-2 px-3.5 py-2.5 rounded-[10px] bg-[#eef2ff] hover:bg-[#e0e7ff] text-[#1e1b4b] text-xs font-semibold flex items-center gap-2 text-left cursor-pointer transition-colors disabled:opacity-60"
                    >
                      <Navigation className="w-3.5 h-3.5 text-[#3730a3] shrink-0" />
                      <span>Or detect your current location to auto-fill your address.</span>
                    </button>
                  </div>
                </section>
              )}

              {/* ===================================================== */}
              {/* STEP 2: REQUIREMENT DETAILS                           */}
              {/* ===================================================== */}
              {currentStep === 2 && (
                <section className="bg-white border border-[#e5eaf2] rounded-[20px] p-4 sm:p-5 shadow-[0_8px_30px_rgba(28,48,95,0.06)] space-y-4 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between border-b border-[#e5eaf2] pb-3">
                    <h3 className="text-[16px] sm:text-[17px] font-extrabold text-[#172554]">
                      {activeTab === 'party' ? 'Event Days & Meal Schedule' : 'Requirement Details'}
                    </h3>
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${tabTheme.tagBg}`}>
                      STEP 02 / 04
                    </span>
                  </div>

                  {/* TAB 1: COMMERCIAL STAFF CARDS */}
                  {activeTab === 'commercial' && (
                    <div className="space-y-4">
                      {commercialStaffList.map((staff, idx) => (
                        <div key={staff.id} className="bg-[#fbfcff] border border-[#e1e7f2] rounded-[15px] p-3.5 sm:p-4 space-y-3.5">
                          <div className="flex items-center justify-between gap-2 bg-[#111827] text-white px-3 py-2 rounded-[9px]">
                            <span className="text-xs font-extrabold truncate">👨‍🍳 Staff Requirement {idx + 1}</span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="bg-[#374151] text-white px-2 py-1 rounded-[7px] text-[9.5px] font-bold">
                                STAFF {idx + 1}
                              </span>
                              {commercialStaffList.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => removeCommercialStaffCard(staff.id)}
                                  className="w-7 h-7 rounded-[7px] bg-[#fff0f0] text-[#dc3030] font-extrabold text-lg flex items-center justify-center hover:bg-rose-100 cursor-pointer"
                                  title="Remove Staff"
                                >
                                  ×
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {renderDropdownTrigger(
                              'Service Category',
                              staff.category,
                              dynServiceCategories,
                              (val) => updateCommercialStaffCard(staff.id, { category: val }),
                              true,
                              false,
                              'blue'
                            )}
                            {renderDropdownTrigger(
                              'Job Title / Position',
                              staff.title,
                              dynPositionsByCategory[staff.category] || [],
                              (val) => updateCommercialStaffCard(staff.id, { title: val }),
                              true,
                              true,
                              'blue'
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {/* Quantity Stepper (- / +) */}
                            <div>
                              <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
                                Number of Staff <span className="text-[#e52d35]">*</span>
                              </label>
                              <div className="flex items-center h-[46px] border border-[#dfe4ed] rounded-[11px] overflow-hidden bg-white">
                                <button
                                  type="button"
                                  onClick={() => updateCommercialStaffCard(staff.id, { openings: Math.max(1, staff.openings - 1) })}
                                  className="w-12 h-full bg-[#edf2ff] text-[#315bea] text-xl font-extrabold hover:bg-blue-100 transition-colors cursor-pointer"
                                >
                                  −
                                </button>
                                <div className="flex-1 text-center font-extrabold text-[#172554] text-base">
                                  {staff.openings}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => updateCommercialStaffCard(staff.id, { openings: Math.min(50, staff.openings + 1) })}
                                  className="w-12 h-full bg-[#edf2ff] text-[#315bea] text-xl font-extrabold hover:bg-blue-100 transition-colors cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            {/* Experience */}
                            <div>
                              {renderDropdownTrigger(
                                'Experience Range',
                                staff.isExpCustom ? 'Custom' : staff.experience,
                                dynExpOptionsList,
                                (val) => {
                                  if (val === 'Custom') {
                                    updateCommercialStaffCard(staff.id, { isExpCustom: true });
                                  } else {
                                    updateCommercialStaffCard(staff.id, { isExpCustom: false, experience: val });
                                  }
                                },
                                true,
                                false,
                                'blue'
                              )}
                              {staff.isExpCustom && (
                                <input
                                  type="text"
                                  value={staff.expCustomVal}
                                  onChange={(e) => updateCommercialStaffCard(staff.id, { expCustomVal: e.target.value })}
                                  placeholder="Enter custom experience"
                                  className="mt-2 w-full h-[40px] px-3 rounded-[10px] border border-[#dfe4ed] text-xs font-semibold text-[#1d2942] bg-white focus:border-[#315bea] focus:outline-none"
                                />
                              )}
                            </div>
                          </div>

                          {/* Salary Range */}
                          <div>
                            {renderDropdownTrigger(
                              'Salary Range',
                              staff.isSalaryCustom ? 'Custom Range' : staff.salary,
                              dynSalariesList,
                              (val) => {
                                if (val === 'Custom Range') {
                                  updateCommercialStaffCard(staff.id, { isSalaryCustom: true });
                                } else {
                                  updateCommercialStaffCard(staff.id, { isSalaryCustom: false, salary: val });
                                }
                              },
                              true,
                              false,
                              'blue'
                            )}
                            {staff.isSalaryCustom && (
                              <input
                                type="text"
                                value={staff.salaryCustomVal}
                                onChange={(e) => updateCommercialStaffCard(staff.id, { salaryCustomVal: e.target.value })}
                                placeholder="Enter custom salary range"
                                className="mt-2 w-full h-[40px] px-3 rounded-[10px] border border-[#dfe4ed] text-xs font-semibold text-[#1d2942] bg-white focus:border-[#315bea] focus:outline-none"
                              />
                            )}
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={addCommercialStaffCard}
                        className="w-full py-3 rounded-[11px] border border-dashed border-[#9baff3] bg-[#f5f7ff] hover:bg-[#edf2ff] text-[#315bea] font-extrabold text-sm transition-colors cursor-pointer"
                      >
                        ＋ Add Another Staff Requirement
                      </button>
                    </div>
                  )}

                  {/* TAB 2: DOMESTIC STAFF CARDS */}
                  {activeTab === 'homecook' && (
                    <div className="space-y-4">
                      {domesticStaffList.map((staff, idx) => (
                        <div key={staff.id} className="bg-[#fbfcff] border border-[#e1e7f2] rounded-[15px] p-3.5 sm:p-4 space-y-3.5">
                          <div className="flex items-center justify-between gap-2 bg-[#111827] text-white px-3 py-2 rounded-[9px]">
                            <span className="text-xs font-extrabold truncate">🏠 Domestic Staff {idx + 1}</span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="bg-[#374151] text-white px-2 py-1 rounded-[7px] text-[9.5px] font-bold">
                                STAFF {idx + 1}
                              </span>
                              {domesticStaffList.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => removeDomesticStaffCard(staff.id)}
                                  className="w-7 h-7 rounded-[7px] bg-[#fff0f0] text-[#dc3030] font-extrabold text-lg flex items-center justify-center hover:bg-rose-100 cursor-pointer"
                                  title="Remove Staff"
                                >
                                  ×
                                </button>
                              )}
                            </div>
                          </div>

                          <div>
                            {renderDropdownTrigger(
                              'Cook Preference',
                              staff.cookPreference,
                              dynCookPreferences,
                              (val) => updateDomesticStaffCard(staff.id, { cookPreference: val }),
                              true,
                              false,
                              'teal'
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {renderDropdownTrigger(
                              'Gender Preference',
                              staff.genderPreference,
                              dynGenderPreferences,
                              (val) => updateDomesticStaffCard(staff.id, { genderPreference: val }),
                              true,
                              false,
                              'teal'
                            )}
                            {renderDropdownTrigger(
                              'No. of Family Members',
                              staff.familyMembers,
                              dynFamilyMembers,
                              (val) => updateDomesticStaffCard(staff.id, { familyMembers: val }),
                              true,
                              false,
                              'teal'
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {renderDropdownTrigger(
                              'Food Preference',
                              staff.foodPreference,
                              dynFoodPreferences,
                              (val) => updateDomesticStaffCard(staff.id, { foodPreference: val }),
                              true,
                              false,
                              'teal'
                            )}
                            {renderDropdownTrigger(
                              'Select Service Duration',
                              staff.serviceDuration,
                              dynServiceDurations,
                              (val) => updateDomesticStaffCard(staff.id, { serviceDuration: val }),
                              true,
                              false,
                              'teal'
                            )}
                          </div>
                        </div>
                      ))}

                      <div className="p-3 bg-blue-50/80 rounded-xl border border-blue-200/70 text-blue-900 text-xs font-medium flex items-center gap-2">
                        <Info className="w-4 h-4 text-blue-700 shrink-0" />
                        <span>We provide full-time Domestic Cook service (10 hours / 24 hours live-in).</span>
                      </div>

                      <button
                        type="button"
                        onClick={addDomesticStaffCard}
                        className="w-full py-3 rounded-[11px] border border-dashed border-teal-400 bg-teal-50/50 hover:bg-teal-50 text-[#0F766E] font-extrabold text-sm transition-colors cursor-pointer"
                      >
                        ＋ Add Another Staff Requirement
                      </button>
                    </div>
                  )}

                  {/* TAB 3: DAILY BASIS STAFF CARDS */}
                  {activeTab === 'daily' && (
                    <div className="space-y-4">
                      {dailyStaffList.map((item, idx) => {
                        const matchedRole = dynDailyRolesList.find(r => r.role === item.role);
                        return (
                          <div key={item.id} className="bg-[#fbfcff] border border-[#e1e7f2] rounded-[15px] p-3.5 sm:p-4 space-y-3.5">
                            <div className="flex items-center justify-between gap-2 bg-[#111827] text-white px-3 py-2 rounded-[9px]">
                              <span className="text-xs font-extrabold truncate">👨‍🍳 Daily Staff {idx + 1}</span>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="bg-[#374151] text-white px-2 py-1 rounded-[7px] text-[9.5px] font-bold">
                                  ₹{item.ratePerDay}/DAY
                                </span>
                                {dailyStaffList.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => removeDailyStaffCard(item.id)}
                                    className="w-7 h-7 rounded-[7px] bg-[#fff0f0] text-[#dc3030] font-extrabold text-lg flex items-center justify-center hover:bg-rose-100 cursor-pointer"
                                  >
                                    ×
                                  </button>
                                )}
                              </div>
                            </div>

                            {renderDropdownTrigger(
                              'Staff Role',
                              item.role,
                              dynDailyRolesList.map(r => r.role),
                              (val) => updateDailyStaffCard(item.id, { role: val }),
                              true,
                              true,
                              'indigo'
                            )}

                            {matchedRole?.description && (
                              <div className="p-2.5 bg-indigo-50/70 border border-indigo-200/60 rounded-xl text-indigo-950 text-xs font-medium flex items-center gap-2">
                                <Info className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                                <span>{matchedRole.description}</span>
                              </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                              <div>
                                <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
                                  Number of Staff <span className="text-[#e52d35]">*</span>
                                </label>
                                <div className="flex items-center h-[46px] border border-[#dfe4ed] rounded-[11px] overflow-hidden bg-white">
                                  <button
                                    type="button"
                                    onClick={() => updateDailyStaffCard(item.id, { count: Math.max(1, item.count - 1) })}
                                    className="w-12 h-full bg-indigo-50 text-indigo-700 text-xl font-extrabold hover:bg-indigo-100 cursor-pointer"
                                  >
                                    −
                                  </button>
                                  <div className="flex-1 text-center font-extrabold text-[#172554] text-base">
                                    {item.count}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => updateDailyStaffCard(item.id, { count: Math.min(20, item.count + 1) })}
                                    className="w-12 h-full bg-indigo-50 text-indigo-700 text-xl font-extrabold hover:bg-indigo-100 cursor-pointer"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>

                              <div className="p-3 bg-indigo-50/60 rounded-[11px] border border-indigo-100 flex flex-col justify-center">
                                <span className="text-[11px] font-bold text-indigo-600 uppercase">Subtotal ({item.days} day{item.days > 1 ? 's' : ''})</span>
                                <span className="text-lg font-extrabold text-indigo-950">₹{item.ratePerDay * item.count * item.days}</span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[12px] font-bold text-[#283653] mb-1">Start Date</label>
                                <input
                                  type="date"
                                  value={item.startDate}
                                  min={todayStr}
                                  onChange={(e) => updateDailyStaffCard(item.id, { startDate: e.target.value })}
                                  className="w-full h-[42px] px-2.5 rounded-[10px] border border-[#dfe4ed] text-xs font-semibold text-[#1d2942] bg-white focus:border-indigo-600 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[12px] font-bold text-[#283653] mb-1">End Date</label>
                                <input
                                  type="date"
                                  value={item.endDate}
                                  min={item.startDate}
                                  onChange={(e) => updateDailyStaffCard(item.id, { endDate: e.target.value })}
                                  className="w-full h-[42px] px-2.5 rounded-[10px] border border-[#dfe4ed] text-xs font-semibold text-[#1d2942] bg-white focus:border-indigo-600 focus:outline-none"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[12px] font-bold text-[#283653] mb-1">Start Time</label>
                                <input
                                  type="text"
                                  value={item.startTime}
                                  onChange={(e) => updateDailyStaffCard(item.id, { startTime: e.target.value })}
                                  placeholder="e.g. 10:00 AM"
                                  className="w-full h-[42px] px-3 rounded-[10px] border border-[#dfe4ed] text-xs font-semibold text-[#1d2942] bg-white focus:border-indigo-600 focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[12px] font-bold text-[#283653] mb-1">End Time</label>
                                <input
                                  type="text"
                                  value={item.endTime}
                                  onChange={(e) => updateDailyStaffCard(item.id, { endTime: e.target.value })}
                                  placeholder="e.g. 06:00 PM"
                                  className="w-full h-[42px] px-3 rounded-[10px] border border-[#dfe4ed] text-xs font-semibold text-[#1d2942] bg-white focus:border-indigo-600 focus:outline-none"
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      <button
                        type="button"
                        onClick={addDailyStaffCard}
                        className="w-full py-3 rounded-[11px] border border-dashed border-indigo-400 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 font-extrabold text-sm transition-colors cursor-pointer"
                      >
                        ＋ Add Another Staff Requirement
                      </button>
                    </div>
                  )}

                  {/* TAB 4: CHEF FOR PARTY EVENT DAYS & MEALS */}
                  {activeTab === 'party' && (
                    <div className="space-y-4">
                      {partyDaysList.map((dayItem, dIdx) => (
                        <div key={dayItem.id} className="bg-[#fbfcff] border border-[#e1e7f2] rounded-[15px] p-3.5 sm:p-4 space-y-3.5">
                          <div className="flex items-center justify-between gap-2 bg-[#111827] text-white px-3 py-2 rounded-[9px]">
                            <span className="text-xs font-extrabold truncate">🎉 Event Day {dIdx + 1}</span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="bg-[#374151] text-white px-2 py-1 rounded-[7px] text-[9.5px] font-bold">
                                DAY {dIdx + 1}
                              </span>
                              {partyDaysList.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => removePartyDay(dayItem.id)}
                                  className="w-7 h-7 rounded-[7px] bg-[#fff0f0] text-[#dc3030] font-extrabold text-lg flex items-center justify-center hover:bg-rose-100 cursor-pointer"
                                >
                                  ×
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {renderDropdownTrigger(
                              'Occasion',
                              dayItem.occasion,
                              dynPartyOccasions,
                              (val) => setPartyDaysList(partyDaysList.map(d => d.id === dayItem.id ? { ...d, occasion: val } : d)),
                              true,
                              true,
                              'purple'
                            )}
                            <div>
                              <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
                                Event Date <span className="text-[#e52d35]">*</span>
                              </label>
                              <input
                                type="date"
                                value={dayItem.date}
                                min={todayStr}
                                onChange={(e) => setPartyDaysList(partyDaysList.map(d => d.id === dayItem.id ? { ...d, date: e.target.value } : d))}
                                className="w-full h-[46px] px-3 rounded-[11px] border border-[#dfe4ed] text-sm font-semibold text-[#1d2942] bg-white focus:border-purple-600 focus:outline-none"
                              />
                            </div>
                          </div>

                          {/* Meals */}
                          <div className="space-y-3">
                            {dayItem.meals.map((meal, mIdx) => (
                              <div key={meal.id} className="p-3 bg-white rounded-xl border border-purple-200/80 space-y-3">
                                <div className="flex items-center justify-between border-b border-purple-100 pb-1.5">
                                  <span className="text-xs font-extrabold text-purple-900">
                                    🍽️ Meal #{mIdx + 1}: {meal.mealType}
                                  </span>
                                  {dayItem.meals.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() => removePartyMeal(dayItem.id, meal.id)}
                                      className="text-rose-500 hover:text-rose-700 text-xs font-bold cursor-pointer"
                                    >
                                      ✕ Remove
                                    </button>
                                  )}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  {renderDropdownTrigger(
                                    'Meal Type',
                                    meal.mealType,
                                    dynPartyMealTypes,
                                    (val) => updatePartyMeal(dayItem.id, meal.id, { mealType: val }),
                                    false,
                                    false,
                                    'purple'
                                  )}
                                  {renderDropdownTrigger(
                                    'Food Preference',
                                    meal.foodPreference,
                                    partyFoodPreferencesList,
                                    (val) => updatePartyMeal(dayItem.id, meal.id, { foodPreference: val }),
                                    false,
                                    false,
                                    'purple'
                                  )}
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                  <div>
                                    <label className="block text-[12px] font-bold text-[#283653] mb-1">Serving Time</label>
                                    <input
                                      type="text"
                                      value={meal.servingTime}
                                      onChange={(e) => updatePartyMeal(dayItem.id, meal.id, { servingTime: e.target.value })}
                                      placeholder="e.g. 08:00 PM"
                                      className="w-full h-[42px] px-3 rounded-[10px] border border-[#dfe4ed] text-xs font-semibold text-[#1d2942] bg-white focus:border-purple-600 focus:outline-none"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-[12px] font-bold text-[#283653] mb-1">Guests</label>
                                    <div className="flex items-center h-[42px] border border-[#dfe4ed] rounded-[10px] overflow-hidden bg-white">
                                      <button
                                        type="button"
                                        onClick={() => updatePartyMeal(dayItem.id, meal.id, { guests: Math.max(1, meal.guests - 1) })}
                                        className="w-9 h-full bg-purple-50 text-purple-700 font-extrabold hover:bg-purple-100 cursor-pointer"
                                      >
                                        −
                                      </button>
                                      <input
                                        type="number"
                                        min={1}
                                        max={500}
                                        value={meal.guests}
                                        onChange={(e) => {
                                          const val = parseInt(e.target.value, 10);
                                          if (!Number.isNaN(val)) {
                                            updatePartyMeal(dayItem.id, meal.id, { guests: Math.max(1, Math.min(500, val)) });
                                          }
                                        }}
                                        className="flex-1 w-full min-w-0 text-center font-extrabold text-[#172554] text-xs bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => updatePartyMeal(dayItem.id, meal.id, { guests: Math.min(500, meal.guests + 1) })}
                                        className="w-9 h-full bg-purple-50 text-purple-700 font-extrabold hover:bg-purple-100 cursor-pointer"
                                      >
                                        +
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                <div className="space-y-2.5 pt-1">
                                  <div className="grid grid-cols-2 gap-2.5">
                                    <button
                                      type="button"
                                      onClick={() => updatePartyMeal(dayItem.id, meal.id, { menuChoice: 'now' })}
                                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-2 ${
                                        meal.menuChoice === 'now'
                                          ? 'border-[#315bea] bg-[#f5f7ff] ring-1 ring-[#315bea]/30'
                                          : 'border-[#dfe4ed] bg-white hover:bg-slate-50'
                                      }`}
                                    >
                                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                                        meal.menuChoice === 'now' ? 'border-[#315bea]' : 'border-slate-300'
                                      }`}>
                                        {meal.menuChoice === 'now' && <div className="w-2 h-2 rounded-full bg-[#315bea]" />}
                                      </div>
                                      <div className="min-w-0">
                                        <div className={`text-xs font-extrabold leading-tight ${meal.menuChoice === 'now' ? 'text-[#1e3a8a]' : 'text-[#172554]'}`}>
                                          I choose menu now
                                        </div>
                                        <div className="text-[10.5px] text-[#778198] leading-snug mt-0.5">
                                          Customize cuisines &amp; dishes
                                        </div>
                                      </div>
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => updatePartyMeal(dayItem.id, meal.id, { menuChoice: 'later' })}
                                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-2 ${
                                        meal.menuChoice === 'later'
                                          ? 'border-[#315bea] bg-[#f5f7ff] ring-1 ring-[#315bea]/30'
                                          : 'border-[#dfe4ed] bg-white hover:bg-slate-50'
                                      }`}
                                    >
                                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                                        meal.menuChoice === 'later' ? 'border-[#315bea]' : 'border-slate-300'
                                      }`}>
                                        {meal.menuChoice === 'later' && <div className="w-2 h-2 rounded-full bg-[#315bea]" />}
                                      </div>
                                      <div className="min-w-0">
                                        <div className={`text-xs font-extrabold leading-tight ${meal.menuChoice === 'later' ? 'text-[#1e3a8a]' : 'text-[#172554]'}`}>
                                          I choose menu later
                                        </div>
                                        <div className="text-[10.5px] text-[#778198] leading-snug mt-0.5">
                                          Decide later with chef
                                        </div>
                                      </div>
                                    </button>
                                  </div>

                                  {meal.menuChoice === 'now' ? (
                                    <div className="space-y-2">
                                      <button
                                        type="button"
                                        onClick={() => openDishCatalog(dayItem.id, meal.id, meal.selectedDishes)}
                                        className="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                                      >
                                        <Utensils className="w-3.5 h-3.5" />
                                        <span>Select Dishes ({meal.selectedDishes.length} Selected)</span>
                                      </button>
                                      {meal.selectedDishes.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5">
                                          {meal.selectedDishes.map(dish => (
                                            <span
                                              key={dish}
                                              className="px-2 py-0.5 bg-purple-50 border border-purple-200 rounded-md text-[11px] font-bold text-purple-900 flex items-center gap-1"
                                            >
                                              {dish}
                                              <button
                                                type="button"
                                                onClick={() => updatePartyMeal(dayItem.id, meal.id, {
                                                  selectedDishes: meal.selectedDishes.filter(d => d !== dish)
                                                })}
                                                className="text-rose-500 hover:text-rose-700 ml-0.5"
                                              >
                                                ×
                                              </button>
                                            </span>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                  ) : (
                                    <div className="p-3 rounded-2xl border border-[#dbeafe] bg-[#f8fbff] space-y-2.5">
                                      <div className="flex items-start gap-2.5">
                                        <div className="w-8 h-8 rounded-full bg-[#e0ecff] text-[#1d4ed8] flex items-center justify-center shrink-0 text-sm">
                                          🍴
                                        </div>
                                        <div>
                                          <h5 className="text-[13px] font-extrabold text-[#0f172a] leading-tight">
                                            Select Number of Dishes per Category
                                          </h5>
                                          <p className="text-[10.5px] text-[#64748b] leading-snug mt-0.5">
                                            Choose quantity for each category. Exact dishes will be finalized with chef.
                                          </p>
                                        </div>
                                      </div>

                                      {/* Total Planned Dishes Pill */}
                                      <div className="px-3 py-2 rounded-xl bg-[#eff6ff] border border-[#dbeafe] flex items-center justify-between">
                                        <span className="text-xs font-bold text-[#1e40af]">Total Planned Dishes:</span>
                                        <span className="px-2.5 py-0.5 rounded-full bg-[#1d4ed8] text-white text-[11px] font-extrabold">
                                          {Object.values(meal.categoryDishCounts || {}).reduce((s, c) => s + c, 0)} Dishes
                                        </span>
                                      </div>

                                      {/* Category Rows */}
                                      <div className="space-y-2">
                                        {partyDishCategoriesMeta.map((cat) => {
                                          const count = (meal.categoryDishCounts || {})[cat.key] ?? 0;
                                          return (
                                            <div
                                              key={cat.key}
                                              className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                                                count > 0
                                                  ? 'bg-white border-[#93c5fd] shadow-2xs'
                                                  : 'bg-[#f1f5f9] border-[#e2e8f0]'
                                              }`}
                                            >
                                              <div className="flex items-center gap-2.5 min-w-0">
                                                <div className={`w-8 h-8 rounded-lg ${cat.bg} flex items-center justify-center text-sm shrink-0`}>
                                                  {cat.icon}
                                                </div>
                                                <div className="min-w-0">
                                                  <div className={`text-xs font-extrabold leading-tight ${count > 0 ? 'text-[#0f172a]' : 'text-[#475569]'}`}>
                                                    {cat.key}
                                                  </div>
                                                  <div className={`text-[10.5px] leading-tight mt-0.5 ${count > 0 ? 'text-[#2563eb] font-semibold' : 'text-[#94a3b8]'}`}>
                                                    {count > 0 ? `${count} ${count === 1 ? 'dish' : 'dishes'} selected` : '0 dishes'}
                                                  </div>
                                                </div>
                                              </div>

                                              <div className="flex items-center h-[32px] border border-[#dfe4ed] rounded-lg overflow-hidden bg-white shrink-0">
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    const nextCounts = { ...(meal.categoryDishCounts || defaultPartyCategoryCounts()) };
                                                    nextCounts[cat.key] = Math.max(0, count - 1);
                                                    updatePartyMeal(dayItem.id, meal.id, { categoryDishCounts: nextCounts });
                                                  }}
                                                  className="w-7 h-full bg-slate-50 hover:bg-slate-100 text-[#1d2942] font-extrabold text-sm cursor-pointer"
                                                >
                                                  −
                                                </button>
                                                <span className="w-7 text-center text-xs font-extrabold text-[#1d4ed8]">
                                                  {count}
                                                </span>
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    const nextCounts = { ...(meal.categoryDishCounts || defaultPartyCategoryCounts()) };
                                                    nextCounts[cat.key] = Math.min(30, count + 1);
                                                    updatePartyMeal(dayItem.id, meal.id, { categoryDishCounts: nextCounts });
                                                  }}
                                                  className="w-7 h-full bg-slate-50 hover:bg-slate-100 text-[#1d2942] font-extrabold text-sm cursor-pointer"
                                                >
                                                  +
                                                </button>
                                              </div>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}

                            <button
                              type="button"
                              onClick={() => addPartyMealToDay(dayItem.id)}
                              className="w-full py-2 rounded-lg border border-dashed border-purple-300 bg-purple-50/40 hover:bg-purple-50 text-purple-700 font-bold text-xs cursor-pointer"
                            >
                              + Add Another Meal to Day {dIdx + 1}
                            </button>
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={addPartyDay}
                        className="w-full py-3 rounded-[11px] border border-dashed border-purple-400 bg-purple-50/50 hover:bg-purple-50 text-purple-700 font-extrabold text-sm transition-colors cursor-pointer"
                      >
                        ＋ Add Another Event Day
                      </button>
                    </div>
                  )}
                </section>
              )}

              {/* ===================================================== */}
              {/* STEP 3: ADDITIONAL DETAILS / ADD-ONS                  */}
              {/* ===================================================== */}
              {currentStep === 3 && (
                <section className="bg-white border border-[#e5eaf2] rounded-[20px] p-4 sm:p-5 shadow-[0_8px_30px_rgba(28,48,95,0.06)] space-y-4 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between border-b border-[#e5eaf2] pb-3">
                    <h3 className="text-[16px] sm:text-[17px] font-extrabold text-[#172554]">
                      {activeTab === 'party' ? 'Add-ons & Coupon' : 'Additional Details'}
                    </h3>
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${tabTheme.tagBg}`}>
                      STEP 03 / 04
                    </span>
                  </div>

                  {/* COMMERCIAL & DOMESTIC STEP 3 */}
                  {(activeTab === 'commercial' || activeTab === 'homecook') && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {renderDropdownTrigger(
                          'Joining Type',
                          activeTab === 'commercial' ? cJoining : dJoining,
                          dynJoiningOptions,
                          (val) => activeTab === 'commercial' ? setCJoining(val) : setDJoining(val),
                          true,
                          false,
                          tabTheme.colorKey
                        )}
                        {renderDropdownTrigger(
                          'Leave in a Month',
                          activeTab === 'commercial' ? cLeave : dLeave,
                          dynLeaveOptions,
                          (val) => activeTab === 'commercial' ? setCLeave(val) : setDLeave(val),
                          true,
                          false,
                          tabTheme.colorKey
                        )}
                      </div>

                      {activeTab === 'commercial' && (
                        <label className="flex items-center justify-between p-3.5 bg-[#f5f7fc] rounded-[11px] border border-[#e5eaf2] cursor-pointer">
                          <div>
                            <span className="text-[13px] font-bold text-[#172554] block">Mark as Urgent</span>
                            <span className="text-[11px] text-[#778198]">Urgent tag prioritizes staff shortlisting.</span>
                          </div>
                          <input
                            type="checkbox"
                            checked={cIsUrgent}
                            onChange={(e) => setCIsUrgent(e.target.checked)}
                            className="w-5 h-5 accent-[#315bea] rounded cursor-pointer"
                          />
                        </label>
                      )}

                      <div>
                        <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
                          Additional Instructions
                        </label>
                        <textarea
                          rows={3}
                          value={activeTab === 'commercial' ? cNotes : dNotes}
                          onChange={(e) => activeTab === 'commercial' ? setCNotes(e.target.value) : setDNotes(e.target.value)}
                          placeholder="Any specific requirements, skills, or other details..."
                          className="w-full p-3 rounded-[11px] border border-[#dfe4ed] bg-white text-[#1d2942] font-medium text-sm focus:border-[#315bea] focus:outline-none focus:ring-3 focus:ring-[#315bea]/10 resize-y min-h-[85px]"
                        />
                      </div>
                    </>
                  )}

                  {/* DAILY BASIS STEP 3 */}
                  {activeTab === 'daily' && (
                    <>
                      <div>
                        <label className="block text-[13px] font-bold text-[#283653] mb-1.5">
                          Menu / Work Instructions
                        </label>
                        <textarea
                          rows={3}
                          value={dailyNotes}
                          onChange={(e) => setDailyNotes(e.target.value)}
                          placeholder="Enter dishes to prepare or duties / instructions..."
                          className="w-full p-3 rounded-[11px] border border-[#dfe4ed] bg-white text-[#1d2942] font-medium text-sm focus:border-indigo-600 focus:outline-none resize-y min-h-[85px]"
                        />
                      </div>
                    </>
                  )}

                  {/* PARTY STEP 3 */}
                  {activeTab === 'party' && (
                    <>
                      <div>
                        <label className="block text-[13px] font-bold text-[#283653] mb-2">
                          Optional Party Add-ons
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {burnerAddon.isActive && (
                            <label className={`flex items-center gap-2.5 p-3 rounded-[10px] border cursor-pointer text-xs font-bold ${partyBurnerStove ? 'border-purple-600 bg-purple-50 text-purple-950' : 'border-[#e5eaf2] bg-white text-[#283653]'}`}>
                              <input type="checkbox" checked={partyBurnerStove} onChange={(e) => setPartyBurnerStove(e.target.checked)} className="w-4 h-4 accent-purple-700" />
                              <span>🔥 {burnerAddon.name} (+₹{burnerAddon.rate})</span>
                            </label>
                          )}

                          {crockeryAddon.isActive && (
                            <label className={`flex items-center gap-2.5 p-3 rounded-[10px] border cursor-pointer text-xs font-bold ${partyCrockery ? 'border-purple-600 bg-purple-50 text-purple-950' : 'border-[#e5eaf2] bg-white text-[#283653]'}`}>
                              <input type="checkbox" checked={partyCrockery} onChange={(e) => setPartyCrockery(e.target.checked)} className="w-4 h-4 accent-purple-700" />
                              <span>🍽️ {crockeryAddon.name} (+₹{crockeryAddon.rate})</span>
                            </label>
                          )}

                          {cleanerAddon.isActive && (
                            <label className={`flex items-center gap-2.5 p-3 rounded-[10px] border cursor-pointer text-xs font-bold ${partyKitchenCleaner ? 'border-purple-600 bg-purple-50 text-purple-950' : 'border-[#e5eaf2] bg-white text-[#283653]'}`}>
                              <input type="checkbox" checked={partyKitchenCleaner} onChange={(e) => setPartyKitchenCleaner(e.target.checked)} className="w-4 h-4 accent-purple-700" />
                              <span>🧹 {cleanerAddon.name} (+₹{cleanerAddon.rate})</span>
                            </label>
                          )}

                          {waiterAddon.isActive && (
                            <div className={`p-3 rounded-[10px] border text-xs font-bold space-y-2 ${partyWaiterStaff ? 'border-purple-600 bg-purple-50 text-purple-950' : 'border-[#e5eaf2] bg-white text-[#283653]'}`}>
                              <label className="flex items-center gap-2.5 cursor-pointer">
                                <input type="checkbox" checked={partyWaiterStaff} onChange={(e) => setPartyWaiterStaff(e.target.checked)} className="w-4 h-4 accent-purple-700" />
                                <span>🤵 {waiterAddon.name} (₹{waiterAddon.rate}/each)</span>
                              </label>
                              {partyWaiterStaff && (
                                <div className="flex items-center gap-2 pt-1">
                                  <span className="text-[11px] text-purple-800">Count:</span>
                                  <button type="button" onClick={() => setPartyWaiterCount(Math.max(1, partyWaiterCount - 1))} className="w-6 h-6 rounded bg-white border border-purple-300 font-bold">−</button>
                                  <span className="font-extrabold px-1">{partyWaiterCount}</span>
                                  <button type="button" onClick={() => setPartyWaiterCount(Math.min(15, partyWaiterCount + 1))} className="w-6 h-6 rounded bg-white border border-purple-300 font-bold">+</button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </section>
              )}

              {/* ===================================================== */}
              {/* STEP 4: REVIEW & POST                                 */}
              {/* ===================================================== */}
              {currentStep === 4 && (
                <section className="bg-white border border-[#e5eaf2] rounded-[20px] p-4 sm:p-5 shadow-[0_8px_30px_rgba(28,48,95,0.06)] space-y-4 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between border-b border-[#e5eaf2] pb-3">
                    <h3 className="text-[16px] sm:text-[17px] font-extrabold text-[#172554]">Review &amp; Post</h3>
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${tabTheme.tagBg}`}>
                      STEP 04 / 04
                    </span>
                  </div>

                  {/* Personal Details Summary */}
                  <SummaryGroup title="👤 Personal Details" onEdit={() => { setCurrentStep(1); scrollToTop(); }}>
                    <SummaryRow
                      label="Name"
                      value={
                        activeTab === 'commercial' ? cName
                        : activeTab === 'homecook' ? dName
                        : activeTab === 'daily' ? dailyName
                        : partyName
                      }
                    />
                    <SummaryRow
                      label="Mobile"
                      value={`+91 ${
                        activeTab === 'commercial' ? cPhone
                        : activeTab === 'homecook' ? dPhone
                        : activeTab === 'daily' ? dailyPhone
                        : partyPhone
                      }`}
                    />
                    {(activeTab === 'commercial' || (activeTab === 'daily' && dailyHiringPurpose === 'Commercial Outlet')) && (
                      <SummaryRow label="Outlet Name" value={activeTab === 'commercial' ? cOutlet : dailyOutlet} />
                    )}
                    <SummaryRow
                      label="Location"
                      value={`${
                        activeTab === 'commercial' ? cCity : activeTab === 'homecook' ? dCity : activeTab === 'daily' ? dailyCity : partyCity
                      }, ${
                        activeTab === 'commercial' ? cState : activeTab === 'homecook' ? dState : activeTab === 'daily' ? dailyState : partyState
                      }`}
                    />
                    <SummaryRow
                      label="Address"
                      value={
                        activeTab === 'commercial' ? cAddress
                        : activeTab === 'homecook' ? dAddress
                        : activeTab === 'daily' ? dailyAddress
                        : partyAddress
                      }
                    />
                  </SummaryGroup>

                  {/* Commercial Staff Summaries */}
                  {activeTab === 'commercial' && (
                    <>
                      {commercialStaffList.map((s, idx) => (
                        <SummaryGroup
                          key={s.id}
                          title={`👨‍🍳 Staff Requirement ${idx + 1}`}
                          onEdit={() => { setCurrentStep(2); scrollToTop(); }}
                        >
                          <SummaryRow label="Category" value={s.category} />
                          <SummaryRow label="Position" value={s.title} />
                          <SummaryRow label="Number of Staff" value={String(s.openings)} />
                          <SummaryRow label="Experience" value={s.isExpCustom ? (s.expCustomVal || s.experience) : s.experience} />
                          <SummaryRow label="Salary" value={s.isSalaryCustom ? (s.salaryCustomVal || s.salary) : s.salary} />
                        </SummaryGroup>
                      ))}
                      <SummaryGroup title="📋 Additional Details" onEdit={() => { setCurrentStep(3); scrollToTop(); }}>
                        <SummaryRow label="Joining Type" value={cJoining} />
                        <SummaryRow label="Leave Policy" value={cLeave} />
                        <SummaryRow label="Urgent" value={cIsUrgent ? 'Yes (Priority)' : 'No'} />
                        <SummaryRow label="Instructions" value={cNotes || 'None'} />
                      </SummaryGroup>
                    </>
                  )}

                  {/* Domestic Staff Summaries */}
                  {activeTab === 'homecook' && (
                    <>
                      {domesticStaffList.map((s, idx) => (
                        <SummaryGroup
                          key={s.id}
                          title={`🏠 Domestic Staff ${idx + 1}`}
                          onEdit={() => { setCurrentStep(2); scrollToTop(); }}
                        >
                          <SummaryRow label="Cook Preference" value={s.cookPreference} />
                          <SummaryRow label="Gender Preference" value={s.genderPreference} />
                          <SummaryRow label="Family Members" value={s.familyMembers} />
                          <SummaryRow label="Food Preference" value={s.foodPreference} />
                          <SummaryRow label="Service Duration" value={s.serviceDuration} />
                        </SummaryGroup>
                      ))}
                      <SummaryGroup title="📋 Additional Details" onEdit={() => { setCurrentStep(3); scrollToTop(); }}>
                        <SummaryRow label="Joining Type" value={dJoining} />
                        <SummaryRow label="Leave Policy" value={dLeave} />
                        <SummaryRow label="Instructions" value={dNotes || 'None'} />
                      </SummaryGroup>
                    </>
                  )}

                  {/* Daily Basis Summary */}
                  {activeTab === 'daily' && (
                    <>
                      {dailyStaffList.map((s, idx) => (
                        <SummaryGroup
                          key={s.id}
                          title={`👨‍🍳 Daily Staff ${idx + 1}`}
                          onEdit={() => { setCurrentStep(2); scrollToTop(); }}
                        >
                          <SummaryRow label="Role" value={s.role} />
                          <SummaryRow label="Staff Count" value={`${s.count} Staff × ${s.days} Day(s)`} />
                          <SummaryRow label="Dates" value={`${s.startDate} to ${s.endDate}`} />
                          <SummaryRow label="Timing" value={`${s.startTime} – ${s.endTime}`} />
                          <SummaryRow label="Charges" value={`₹${s.ratePerDay * s.count * s.days}`} />
                        </SummaryGroup>
                      ))}
                      <SummaryGroup title="📋 Instructions & Coupon" onEdit={() => { setCurrentStep(3); scrollToTop(); }}>
                        <SummaryRow label="Work Instructions" value={dailyNotes || 'None'} />
                        <SummaryRow label="Applied Coupon" value={dailyAppliedCoupon ? `${dailyAppliedCoupon} (−₹${dailyDiscountAmount})` : 'None'} />
                      </SummaryGroup>
                    </>
                  )}

                  {/* Party Summary */}
                  {activeTab === 'party' && (
                    <>
                      {partyDaysList.map((d, idx) => (
                        <SummaryGroup
                          key={d.id}
                          title={`🎉 Event Day ${idx + 1} (${d.occasion})`}
                          onEdit={() => { setCurrentStep(2); scrollToTop(); }}
                        >
                          <SummaryRow label="Event Date" value={d.date} />
                          <div className="space-y-2.5 pt-2">
                            {d.meals.map((m, mIdx) => (
                              <div key={m.id} className="p-3 rounded-xl bg-[#f8f9fd] border border-[#e5eaf2] space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-extrabold text-[#172554]">
                                    🍽️ Meal #{mIdx + 1}: {m.mealType} ({m.servingTime})
                                  </span>
                                  <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200 shrink-0">
                                    {m.guests} Guests • {m.foodPreference}
                                  </span>
                                </div>

                                <div className="pt-1 border-t border-[#e5eaf2]/80">
                                  <div className="flex items-center justify-between mb-1.5">
                                    <span className="text-[11px] font-bold text-[#7b8491] uppercase tracking-wide">
                                      {m.menuChoice === 'now'
                                        ? `Selected Menu (${m.selectedDishes.length} Dishes)`
                                        : `Planned Menu (${Object.values(m.categoryDishCounts || {}).reduce((s, c) => s + c, 0)} Dishes — Decide Later)`}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (m.menuChoice === 'now') {
                                          openDishCatalog(d.id, m.id, m.selectedDishes);
                                        } else {
                                          setCurrentStep(2);
                                          scrollToTop();
                                        }
                                      }}
                                      className="text-[11px] font-bold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-2 py-0.5 rounded-md border border-purple-200 transition-colors cursor-pointer"
                                    >
                                      ✎ Edit Menu
                                    </button>
                                  </div>

                                  {m.menuChoice === 'now' ? (
                                    m.selectedDishes.length > 0 ? (
                                      <div className="flex flex-wrap gap-1.5">
                                        {m.selectedDishes.map(dish => (
                                          <span
                                            key={dish}
                                            className="px-2 py-0.5 bg-white border border-purple-200 rounded-md text-[11px] font-bold text-purple-950"
                                          >
                                            {dish}
                                          </span>
                                        ))}
                                      </div>
                                    ) : (
                                      <p className="text-xs font-semibold text-[#778198] italic">
                                        No dishes selected yet
                                      </p>
                                    )
                                  ) : (
                                    <div className="flex flex-wrap gap-1.5">
                                      {Object.entries(m.categoryDishCounts || {})
                                        .filter(([, cnt]) => cnt > 0)
                                        .map(([catName, cnt]) => (
                                          <span
                                            key={catName}
                                            className="px-2 py-0.5 bg-blue-50 border border-blue-200 rounded-md text-[11px] font-bold text-blue-900"
                                          >
                                            {cnt} {catName}
                                          </span>
                                        ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </SummaryGroup>
                      ))}

                      <SummaryGroup title="✨ Selected Add-ons" onEdit={() => { setCurrentStep(3); scrollToTop(); }}>
                        <SummaryRow
                          label="Selected Add-ons"
                          value={
                            [
                              partyBurnerStove && burnerAddon.isActive && `${burnerAddon.name} (₹${burnerAddon.rate})`,
                              partyCrockery && crockeryAddon.isActive && `${crockeryAddon.name} (₹${crockeryAddon.rate})`,
                              partyKitchenCleaner && cleanerAddon.isActive && `${cleanerAddon.name} (₹${cleanerAddon.rate})`,
                              partyWaiterStaff && waiterAddon.isActive && `${waiterAddon.name} × ${partyWaiterCount} (₹${partyWaiterCount * waiterAddon.rate})`
                            ].filter(Boolean).join(', ') || 'None'
                          }
                        />
                        <SummaryRow
                          label="Applied Coupon"
                          value={partyAppliedCoupon ? `${partyAppliedCoupon} (−₹${partyDiscountAmount})` : 'None'}
                        />
                      </SummaryGroup>
                    </>
                  )}

                  {/* FEE BOX */}
                  {(activeTab === 'commercial' || activeTab === 'homecook') ? (
                    <div className="p-4 bg-[#f1f5ff] rounded-[14px] border border-[#dfe7ff] space-y-2">
                      <div className="font-extrabold text-[#172554] text-sm">Hiring Registration Fee</div>
                      <div className="flex justify-between text-xs text-[#283653]">
                        <span>Registration Fee</span>
                        <strong>₹299</strong>
                      </div>
                      <div className="flex justify-between text-xs text-[#283653]">
                        <span>GST</span>
                        <strong>Included</strong>
                      </div>
                      <hr className="border-[#dbe3f5]" />
                      <div className="flex justify-between items-center text-[18px] font-extrabold text-[#315bea]">
                        <span>Total Payable</span>
                        <span>₹299</span>
                      </div>
                      <p className="text-[11px] text-[#778198]">One-time, non-adjustable registration fee.</p>
                    </div>
                  ) : (
                    <div className="p-4 bg-[#f1f5ff] rounded-[14px] border border-[#dfe7ff] space-y-2">
                      <div className="font-extrabold text-[#172554] text-sm">Booking Payment Summary</div>
                      <div className="flex justify-between text-xs text-[#283653]">
                        <span>{activeTab === 'daily' ? 'Staff Charges' : 'Cooking & Add-ons'}</span>
                        <strong>₹{activeTab === 'daily' ? dailyStaffTotal : partySubtotal}</strong>
                      </div>
                      {(activeTab === 'daily' ? dailyDiscountAmount : partyDiscountAmount) > 0 && (
                        <div className="flex justify-between text-xs text-[#16a36a] font-bold">
                          <span>Discount</span>
                          <span>−₹{activeTab === 'daily' ? dailyDiscountAmount : partyDiscountAmount}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-xs text-[#283653]">
                        <span>GST (18%)</span>
                        <strong>₹{activeTab === 'daily' ? dailyGst : partyGst}</strong>
                      </div>
                      <div className="flex justify-between text-sm font-extrabold text-[#172554] pt-1 border-t border-[#dbe3f5]">
                        <span>Total Amount</span>
                        <span>₹{activeTab === 'daily' ? dailyTotalAmount : partyTotalAmount}</span>
                      </div>
                      <div className="flex justify-between items-center text-[17px] font-extrabold text-[#315bea] pt-1">
                        <span>Advance Payable (25%)</span>
                        <span>₹{activeTab === 'daily' ? dailyAdvancePayable : partyAdvancePayable}</span>
                      </div>
                    </div>
                  )}

                  {/* Dynamic Apply Coupon Code (Daily Basis & Chef for Party - synced with Admin Offers) */}
                  {(activeTab === 'party' || activeTab === 'daily') && (
                    <div className={`p-4 rounded-[14px] border border-dashed space-y-2.5 ${activeTab === 'daily' ? 'border-indigo-300 bg-indigo-50/40' : 'border-purple-300 bg-purple-50/40'}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#172554] flex items-center gap-1.5">
                          <Tag className={`w-3.5 h-3.5 ${activeTab === 'daily' ? 'text-indigo-700' : 'text-purple-700'}`} />
                          Apply Coupon Code
                        </span>
                        {(activeTab === 'daily' ? dynDailyOffers : dynPartyOffers).length > 0 && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${activeTab === 'daily' ? 'text-indigo-700 bg-indigo-100' : 'text-purple-700 bg-purple-100'}`}>
                            {(activeTab === 'daily' ? dynDailyOffers : dynPartyOffers).length} Offer{(activeTab === 'daily' ? dynDailyOffers : dynPartyOffers).length > 1 ? 's' : ''} Available
                          </span>
                        )}
                      </div>

                      {(activeTab === 'daily' ? dailyAppliedCoupon : partyAppliedCoupon) ? (
                        <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-[11px]">
                          <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4 text-emerald-600" />
                            <span className="text-xs font-extrabold text-emerald-900">
                              {activeTab === 'daily' ? dailyAppliedCoupon : partyAppliedCoupon} Applied (−₹{activeTab === 'daily' ? dailyDiscountAmount : partyDiscountAmount})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={activeTab === 'daily' ? handleRemoveDailyCoupon : handleRemovePartyCoupon}
                            className="text-xs font-bold text-rose-600 cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={activeTab === 'daily' ? dailyCouponInput : partyCouponInput}
                              onChange={(e) => activeTab === 'daily' ? setDailyCouponInput(e.target.value) : setPartyCouponInput(e.target.value)}
                              placeholder="Enter offer coupon code"
                              className={`flex-1 h-[42px] px-3.5 rounded-[11px] border border-[#dfe4ed] text-xs font-bold uppercase tracking-wider text-[#1d2942] bg-white focus:outline-none ${activeTab === 'daily' ? 'focus:border-indigo-600' : 'focus:border-purple-600'}`}
                            />
                            <button
                              type="button"
                              disabled={activeTab === 'daily' ? dailyCouponLoading : partyCouponLoading}
                              onClick={() => activeTab === 'daily' ? handleApplyDailyCoupon(dailyCouponInput) : handleApplyPartyCoupon(partyCouponInput)}
                              className={`px-4 h-[42px] rounded-[11px] disabled:opacity-60 text-white font-bold text-xs cursor-pointer ${activeTab === 'daily' ? 'bg-indigo-700 hover:bg-indigo-800' : 'bg-purple-700 hover:bg-purple-800'}`}
                            >
                              {(activeTab === 'daily' ? dailyCouponLoading : partyCouponLoading) ? 'Checking...' : 'Apply'}
                            </button>
                          </div>
                          {(activeTab === 'daily' ? dynDailyOffers : dynPartyOffers).length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              {(activeTab === 'daily' ? dynDailyOffers : dynPartyOffers).map((off) => (
                                <button
                                  key={off._id || off.code}
                                  type="button"
                                  onClick={() => {
                                    if (activeTab === 'daily') {
                                      setDailyCouponInput(off.code);
                                      handleApplyDailyCoupon(off.code);
                                    } else {
                                      setPartyCouponInput(off.code);
                                      handleApplyPartyCoupon(off.code);
                                    }
                                  }}
                                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full bg-white border cursor-pointer ${activeTab === 'daily' ? 'border-indigo-200 text-indigo-800 hover:bg-indigo-100' : 'border-purple-200 text-purple-800 hover:bg-purple-100'}`}
                                  title={off.subtitle || off.title || ''}
                                >
                                  🏷️ {off.code}
                                  {off.offerType === 'PERCENTAGE' && off.discountValue ? ` · ${off.discountValue}% OFF` : off.discountValue ? ` · ₹${off.discountValue} OFF` : ''}
                                </button>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  )}

                  {/* Consent Checkbox */}
                  <label className="flex items-start gap-2.5 text-xs text-[#283653] leading-relaxed cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="w-4 h-4 mt-0.5 accent-[#315bea] shrink-0 cursor-pointer"
                    />
                    <span>
                      I confirm that the information provided is correct and agree to ZomoCook&apos;s terms, conditions and registration fee policy.
                    </span>
                  </label>
                </section>
              )}
            </>
          )}
        </div>

        {/* STICKY BOTTOM NAVIGATION (MATCHING .bottom-nav) */}
        {!bookingSuccess && (
          <div className="px-4 py-3 bg-white/95 backdrop-blur-md border-t border-[#e5eaf2] flex items-center justify-end gap-2.5 shrink-0">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-4 py-2.5 rounded-[11px] bg-white border border-[#e5eaf2] text-[#53617a] font-bold text-sm hover:bg-slate-50 transition-colors cursor-pointer flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleNextStep}
              className={`min-w-[140px] px-5 py-2.5 rounded-[11px] ${tabTheme.accentGrad} text-white font-bold text-sm shadow-[0_5px_13px_rgba(49,91,234,0.22)] hover:opacity-95 transition-all cursor-pointer disabled:opacity-60 flex items-center justify-center gap-1.5`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : currentStep < 4 ? (
                <>
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>
                    {activeTab === 'commercial' || activeTab === 'homecook'
                      ? 'Submit & Pay ₹299'
                      : `Pay 25% (₹${activeTab === 'daily' ? dailyAdvancePayable : partyAdvancePayable})`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* PARTY DISH CATALOG SELECTION MODAL                        */}
      {/* ========================================================= */}
      {showCatalogModal && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-purple-50">
              <div className="flex items-center gap-2">
                <Utensils className="w-5 h-5 text-purple-700" />
                <h3 className="font-extrabold text-purple-950 text-base">Select Dishes for Party Menu</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCatalogModal(false)}
                className="w-7 h-7 rounded-full bg-purple-200/80 hover:bg-purple-300 flex items-center justify-center text-purple-900 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3 sm:p-4 bg-slate-50 border-b border-slate-200 space-y-2.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="Search dishes (e.g. Paneer, Biryani, Naan)..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-purple-600 bg-white"
                  />
                </div>
                <div className="flex rounded-xl border border-slate-200 bg-white p-0.5 text-xs font-bold">
                  <button type="button" onClick={() => setCatalogFoodTypeFilter('all')} className={`px-2.5 py-1 rounded-lg cursor-pointer ${catalogFoodTypeFilter === 'all' ? 'bg-purple-600 text-white' : 'text-slate-600'}`}>All</button>
                  <button type="button" onClick={() => setCatalogFoodTypeFilter('veg')} className={`px-2.5 py-1 rounded-lg cursor-pointer ${catalogFoodTypeFilter === 'veg' ? 'bg-emerald-600 text-white' : 'text-slate-600'}`}>Veg</button>
                  <button type="button" onClick={() => setCatalogFoodTypeFilter('nonveg')} className={`px-2.5 py-1 rounded-lg cursor-pointer ${catalogFoodTypeFilter === 'nonveg' ? 'bg-rose-600 text-white' : 'text-slate-600'}`}>Non-Veg</button>
                </div>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-bold">
                <button type="button" onClick={() => setCatalogCuisineFilter('all')} className={`px-3 py-1 rounded-lg whitespace-nowrap cursor-pointer ${catalogCuisineFilter === 'all' ? 'bg-purple-700 text-white' : 'bg-white border text-slate-700'}`}>All Cuisines</button>
                {dynCuisineList.map(c => (
                  <button key={c.id} type="button" onClick={() => setCatalogCuisineFilter(c.id)} className={`px-2.5 py-1 rounded-lg whitespace-nowrap cursor-pointer flex items-center gap-1 ${catalogCuisineFilter === c.id ? 'bg-purple-700 text-white' : 'bg-white border text-slate-700'}`}>
                    <span>{c.icon}</span><span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredCatalogDishes.map((item, idx) => {
                const isSelected = tempSelectedDishes.includes(item.name);
                return (
                  <div
                    key={item._id || `${item.name}-${idx}`}
                    onClick={() => toggleCatalogDish(item.name)}
                    className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                      isSelected ? 'border-purple-600 bg-purple-50/60 ring-1 ring-purple-600/30' : 'border-slate-200 hover:bg-slate-50 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img src={item.image} alt={item.name} className="w-11 h-11 rounded-lg object-cover shrink-0" />
                      <div className="min-w-0">
                        <span className="text-xs font-extrabold text-slate-900 block truncate">{item.name}</span>
                        <div className="flex items-center gap-1.5 text-[10.5px] text-slate-500 font-medium mt-0.5">
                          <span>{item.cuisine}</span><span>•</span><span>{item.category}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${item.isNonVeg ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {item.isNonVeg ? '🍗 Non-Veg' : '🌱 Veg'}
                      </span>
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${isSelected ? 'bg-purple-700 border-purple-700 text-white' : 'border-slate-300 bg-white'}`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">{tempSelectedDishes.length} Dish(es) Selected</span>
              <div className="flex gap-2">
                <button type="button" onClick={() => setShowCatalogModal(false)} className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 font-bold text-xs cursor-pointer">Cancel</button>
                <button type="button" onClick={saveCatalogDishes} className="px-5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer">
                  <Check className="w-4 h-4" /><span>Done Selecting</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* CUSTOM APP SELECTION BOTTOM SHEET / MODAL                 */}
      {/* ========================================================= */}
      {activeSelectionSheet && (
        <div
          className="fixed inset-0 z-[10005] bg-black/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150"
          onClick={() => setActiveSelectionSheet(null)}
        >
          <div
            className={`w-full ${
              [
                'Select Cook Preference',
                'Select Gender Preference',
                'Select Food Preference',
                'Select Select Service Duration'
              ].includes(activeSelectionSheet.title)
                ? 'sm:max-w-lg'
                : 'sm:max-w-md'
            } bg-[#F8FAFC] rounded-t-[28px] sm:rounded-2xl max-h-[88vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200 animate-in slide-in-from-bottom sm:slide-in-from-bottom-3 duration-200`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mt-3 mb-1 sm:hidden shrink-0" />

            <div className="px-5 py-3.5 bg-white border-b border-slate-200 flex items-center justify-between shrink-0">
              <h3 className="text-base sm:text-[17px] font-black text-slate-900 tracking-tight">
                {activeSelectionSheet.title === 'Select Select Service Duration'
                  ? 'Select Service Timing'
                  : activeSelectionSheet.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveSelectionSheet(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {(activeSelectionSheet.searchable || activeSelectionSheet.options.length > 6) && (
              <div className="p-3 bg-white border-b border-slate-100 shrink-0">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={sheetSearchQuery}
                    onChange={(e) => setSheetSearchQuery(e.target.value)}
                    placeholder="Search options..."
                    className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-100 border-none text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    autoFocus
                  />
                  {sheetSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setSheetSearchQuery('')}
                      className="w-5 h-5 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-600 flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 text-xs"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            )}

            <div
              className={`flex-1 overflow-y-auto p-3 sm:p-4 ${
                activeSelectionSheet.title === 'Select Gender Preference' ||
                activeSelectionSheet.title === 'Select Food Preference'
                  ? 'grid grid-cols-3 gap-2.5'
                  : 'space-y-2.5'
              }`}
            >
              {activeSelectionSheet.options
                .filter((opt: string) => !sheetSearchQuery.trim() || opt.toLowerCase().includes(sheetSearchQuery.trim().toLowerCase()))
                .map((opt: string) => {
                  const isSelected = opt === activeSelectionSheet.selected;
                  const theme = activeSelectionSheet.themeColor || 'blue';
                  const activeColorClass = {
                    blue: 'border-blue-600 bg-blue-50/80 text-blue-950 ring-1 ring-blue-600/30',
                    teal: 'border-teal-600 bg-teal-50/80 text-teal-950 ring-1 ring-teal-600/30',
                    indigo: 'border-indigo-600 bg-indigo-50/80 text-indigo-950 ring-1 ring-indigo-600/30',
                    purple: 'border-purple-600 bg-purple-50/80 text-purple-950 ring-1 ring-purple-600/30'
                  }[theme];
                  const activeRadioClass = {
                    blue: 'border-blue-600 bg-blue-600',
                    teal: 'border-teal-600 bg-teal-600',
                    indigo: 'border-indigo-600 bg-indigo-600',
                    purple: 'border-purple-600 bg-purple-600'
                  }[theme];
                  const activeIconColor = {
                    blue: 'text-blue-600',
                    teal: 'text-teal-600',
                    indigo: 'text-indigo-600',
                    purple: 'text-purple-600'
                  }[theme];

                  // Rich Visual Card UI for Cook Preference
                  if (activeSelectionSheet.title === 'Select Cook Preference') {
                    const lower = opt.toLowerCase();
                    let title = opt.split('(')[0].trim();
                    let desc = opt;
                    let imgSrc = '/cdp.png';
                    let tags = ['👨‍🍳 Home Cook'];
                    let priceLabel = '';
                    let choiceText = '';
                    let choiceBg = 'bg-[#e0edff] text-[#1e40af]';
                    let tagBarBg = 'bg-[#f1f5f9] text-[#334155]';
                    let isPopular = false;

                    if (lower.includes('basic')) {
                      title = 'Basic Cook';
                      desc = 'Ideal for everyday home cooking and regular family meals.';
                      imgSrc = '/chef-occasion-female.jpg';
                      tags = ['🍽️ Daily Meals', '🏠 Home-style', '🥗 Basic Prep'];
                      priceLabel = '₹15,000 – ₹18,000';
                      choiceText = 'Less than 6% customers choose this';
                      choiceBg = 'bg-[#e0edff] text-[#1e40af]';
                      tagBarBg = 'bg-[#f1f5f9] text-[#334155]';
                    } else if (lower.includes('standard')) {
                      title = 'Standard Cook';
                      desc = 'Experienced cook for multicuisine household needs with varied menu options.';
                      imgSrc = '/chef-occasion.jpg';
                      tags = ['🍛 North Indian', '🥣 South Indian', '🍜 Chinese', '🔥 Tandoor'];
                      priceLabel = '₹18,000 – ₹25,000';
                      choiceText = '73.8% customers choose this';
                      choiceBg = 'bg-[#dcfce7] text-[#166534]';
                      tagBarBg = 'bg-[#ecfdf5] text-[#065f46]';
                      isPopular = true;
                    } else if (lower.includes('premium')) {
                      title = 'Premium Chef';
                      desc = 'Professional chef for refined multicuisine cooking, specialty dishes and curated menus.';
                      imgSrc = 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300';
                      tags = ['🛎️ Multicuisine', '🍴 Continental', '⭐ Specialty Cuisine'];
                      priceLabel = 'Above ₹25,000';
                      choiceText = '20% customers choose this';
                      choiceBg = 'bg-[#f3e8ff] text-[#6b21a8]';
                      tagBarBg = 'bg-[#faf5ff] text-[#6b21a8]';
                    } else {
                      const salaryMatch = opt.match(/@[^)]+/);
                      priceLabel = salaryMatch ? `₹${salaryMatch[0].replace('@', '').trim()}` : '';
                    }

                    return (
                      <div
                        key={opt}
                        onClick={() => {
                          activeSelectionSheet.onSelect(opt);
                          setActiveSelectionSheet({ ...activeSelectionSheet, selected: opt });
                        }}
                        className={`relative p-3 rounded-2xl border bg-white cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#15803d] ring-2 ring-[#15803d]/20 bg-emerald-50/10 shadow-sm'
                            : 'border-[#e5eaf2] hover:border-slate-300 shadow-2xs'
                        }`}
                      >
                        {isPopular && (
                          <span className="absolute -top-2.5 right-3 text-base leading-none select-none" aria-hidden="true">
                            👑
                          </span>
                        )}

                        <div className="flex items-start gap-3">
                          <div className="relative w-22 h-22 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 border border-slate-100">
                            <img
                              src={imgSrc}
                              alt={title}
                              className="w-full h-full object-cover"
                            />
                            {priceLabel && (
                              <div className="absolute bottom-0 inset-x-0 bg-[#15803d] text-white text-[9.5px] sm:text-[10px] font-extrabold text-center py-0.5 px-1 whitespace-nowrap">
                                {priceLabel}
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <h4 className="text-[15px] font-extrabold leading-tight text-[#172554]">
                                    {title}
                                  </h4>
                                  {isPopular && (
                                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#f97316] text-white text-[10px] font-extrabold">
                                      ★ Most Popular
                                    </span>
                                  )}
                                </div>

                                {choiceText && (
                                  <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold mt-1 ${choiceBg}`}>
                                    <span>👥</span>
                                    <span>{choiceText}</span>
                                  </div>
                                )}

                                <p className="text-[11.5px] text-[#53617a] leading-snug mt-1">
                                  {desc}
                                </p>
                              </div>

                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-all ${
                                isSelected ? 'border-[#15803d] bg-[#15803d]' : 'border-slate-300 bg-white'
                              }`}>
                                {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className={`w-full mt-2.5 px-2.5 py-1.5 rounded-xl flex items-center justify-around flex-wrap gap-1 text-[10.5px] font-bold ${tagBarBg}`}>
                          {tags.map((tag, idx) => (
                            <React.Fragment key={tag}>
                              <span className="whitespace-nowrap">{tag}</span>
                              {idx < tags.length - 1 && (
                                <span className="opacity-30 hidden sm:inline">|</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  // Rich Visual Card UI for Gender Preference (3-Col Grid)
                  if (activeSelectionSheet.title === 'Select Gender Preference') {
                    const lower = opt.toLowerCase();
                    const subtitle =
                      lower.includes('anyone') || lower.includes('any')
                        ? 'No gender preference'
                        : lower.includes('female')
                        ? 'Require female staff'
                        : 'Require male staff';

                    return (
                      <div
                        key={opt}
                        onClick={() => {
                          activeSelectionSheet.onSelect(opt);
                          setActiveSelectionSheet({ ...activeSelectionSheet, selected: opt });
                        }}
                        className={`relative p-2.5 sm:p-3 rounded-2xl border bg-white flex flex-col items-center text-center cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#0F766E] ring-2 ring-[#0F766E]/20 bg-emerald-50/30 shadow-sm'
                            : 'border-[#e5eaf2] hover:border-slate-300 shadow-2xs'
                        }`}
                      >
                        <div className={`absolute top-2.5 right-2.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected ? 'border-[#0F766E] bg-[#0F766E]' : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white" />}
                        </div>

                        <div className="mt-3 mb-2">
                          {lower.includes('anyone') || lower.includes('any') ? (
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-50 flex items-center justify-center overflow-hidden border border-emerald-100 relative">
                              <img
                                src="/chef-occasion.jpg"
                                alt="Male Chef"
                                className="w-10 h-14 sm:w-12 sm:h-16 object-cover rounded-full -mr-2 border-2 border-white"
                              />
                              <img
                                src="/chef-occasion-female.jpg"
                                alt="Female Chef"
                                className="w-10 h-14 sm:w-12 sm:h-16 object-cover rounded-full -ml-2 border-2 border-white"
                              />
                            </div>
                          ) : lower.includes('female') ? (
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-rose-50 overflow-hidden border border-rose-100">
                              <img
                                src="/chef-occasion-female.jpg"
                                alt={opt}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-50 overflow-hidden border border-blue-100">
                              <img
                                src="/chef-occasion.jpg"
                                alt={opt}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                        </div>

                        <h4 className={`text-[13px] sm:text-[15px] font-extrabold leading-tight ${isSelected ? 'text-[#0F766E]' : 'text-[#172554]'}`}>
                          {opt}
                        </h4>
                        <p className="text-[10.5px] sm:text-[11.5px] text-[#53617a] leading-snug mt-1">
                          {subtitle}
                        </p>
                      </div>
                    );
                  }

                  // Rich Visual Card UI for Food Preference (3-Col Grid)
                  if (activeSelectionSheet.title === 'Select Food Preference') {
                    const lower = opt.toLowerCase();
                    const isBoth = lower.includes('veg') && lower.includes('non');
                    const isNonVegOnly = !isBoth && lower.includes('non');
                    const isJain = lower.includes('jain');

                    const subtitle = isBoth
                      ? 'Both vegetarian and non-vegetarian food'
                      : isNonVegOnly
                      ? 'Only non-vegetarian food'
                      : isJain
                      ? 'Pure Jain food (no onion/garlic)'
                      : 'Only vegetarian food';

                    return (
                      <div
                        key={opt}
                        onClick={() => {
                          activeSelectionSheet.onSelect(opt);
                          setActiveSelectionSheet({ ...activeSelectionSheet, selected: opt });
                        }}
                        className={`relative p-2.5 sm:p-3 rounded-2xl border bg-white flex flex-col items-center text-center cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#0F766E] ring-2 ring-[#0F766E]/20 bg-emerald-50/30 shadow-sm'
                            : 'border-[#e5eaf2] hover:border-slate-300 shadow-2xs'
                        }`}
                      >
                        <div className={`absolute top-2.5 right-2.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected ? 'border-[#0F766E] bg-[#0F766E]' : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white" />}
                        </div>

                        <div className="mt-4 mb-2 w-16 h-12 sm:w-20 sm:h-14 rounded-full overflow-hidden border border-slate-200 shadow-2xs bg-slate-50">
                          {isBoth ? (
                            <div className="grid grid-cols-2 w-full h-full">
                              <img
                                src="https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200"
                                alt="Veg"
                                className="w-full h-full object-cover border-r border-white"
                              />
                              <img
                                src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200"
                                alt="Non Veg"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : isNonVegOnly ? (
                            <img
                              src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=240"
                              alt={opt}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <img
                              src="https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=240"
                              alt={opt}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>

                        <div className="text-sm sm:text-base mb-0.5">
                          {isBoth ? '🌱 + 🍗' : isNonVegOnly ? '🍗' : isJain ? '🙏' : '🌱'}
                        </div>

                        <h4 className={`text-[12.5px] sm:text-[14px] font-extrabold leading-tight ${isSelected ? 'text-[#0F766E]' : 'text-[#172554]'}`}>
                          {opt}
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-[#53617a] leading-snug mt-1">
                          {subtitle}
                        </p>
                      </div>
                    );
                  }

                  // Rich Visual Card UI for Service Timing / Duration
                  if (activeSelectionSheet.title === 'Select Select Service Duration') {
                    const lower = opt.toLowerCase();
                    const is24 = lower.includes('24');
                    const title = is24
                      ? '24 Hours (Live-in)'
                      : lower.includes('10')
                      ? '10 Hours (Day Shift)'
                      : opt;
                    const subtitle = is24
                      ? 'Full day service with accommodation'
                      : lower.includes('10')
                      ? 'Morning to Evening (e.g. 8 AM – 6 PM)'
                      : opt;

                    return (
                      <div
                        key={opt}
                        onClick={() => {
                          activeSelectionSheet.onSelect(opt);
                          setActiveSelectionSheet({ ...activeSelectionSheet, selected: opt });
                        }}
                        className={`p-3.5 rounded-2xl border bg-white flex items-center justify-between gap-3 cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#0F766E] ring-2 ring-[#0F766E]/20 bg-emerald-50/20 shadow-sm'
                            : 'border-[#e5eaf2] hover:border-slate-300 shadow-2xs'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 border ${
                            is24
                              ? 'bg-indigo-50 border-indigo-100'
                              : 'bg-amber-50 border-amber-100'
                          }`}>
                            {is24 ? '🌙' : '☀️'}
                          </div>
                          <div className="min-w-0">
                            <h4 className={`text-[15px] font-extrabold leading-tight ${isSelected ? 'text-[#0F766E]' : 'text-[#172554]'}`}>
                              {title}
                            </h4>
                            <p className="text-[12px] text-[#53617a] leading-snug mt-0.5">
                              {subtitle}
                            </p>
                          </div>
                        </div>

                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                          isSelected ? 'border-[#0F766E] bg-[#0F766E]' : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={opt}
                      onClick={() => {
                        activeSelectionSheet.onSelect(opt);
                        setActiveSelectionSheet(null);
                      }}
                      className={`p-3 sm:p-3.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                        isSelected
                          ? activeColorClass
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/80 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                          isSelected ? `${activeRadioClass} border-transparent` : 'border-slate-300 bg-white'
                        }`}>
                          {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                        <span className={`text-sm leading-snug ${isSelected ? 'font-bold' : 'font-medium'}`}>{opt}</span>
                      </div>
                      {isSelected && <CheckCircle className={`w-4 h-4 ${activeIconColor} shrink-0`} />}
                    </div>
                  );
                })}
            </div>

            {[
              'Select Cook Preference',
              'Select Gender Preference',
              'Select Food Preference',
              'Select Select Service Duration'
            ].includes(activeSelectionSheet.title) && (
              <div className="p-3.5 bg-white border-t border-slate-200 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveSelectionSheet(null)}
                  className="w-full py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Apply Selection</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* EXIT CONFIRMATION MODAL                                   */}
      {/* ========================================================= */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4 bg-black/60 backdrop-blur-2xs animate-in fade-in duration-100">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h4 className="text-base font-black text-slate-900">Are you sure you want to close?</h4>
            <p className="text-xs text-slate-500">Any unsaved form details will be lost.</p>
            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Keep Editing
              </button>
              <button
                type="button"
                onClick={() => { setShowExitConfirm(false); onClose(); }}
                className="flex-1 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-xs cursor-pointer"
              >
                Yes, Close
              </button>
            </div>
          </div>
        </div>
      )}
      <BookingSuccessModal
        isOpen={bookingSuccess && Boolean(bookingSuccessData)}
        data={bookingSuccessData}
        onClose={() => {
          setBookingSuccess(false);
          setBookingSuccessData(null);
          setCurrentStep(1);
          onClose();
        }}
      />
    </div>
  );
}
