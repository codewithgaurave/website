"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  X,
  ShieldCheck,
  Clock,
  Award,
  RefreshCw,
  MapPin,
  Headphones,
  ArrowRight,
  ChevronDown,
  Utensils,
  Home
} from 'lucide-react';
import HotelStaffHiringModal from '@/components/modals/HotelStaffHiringModal';

const CHALLENGES = [
  'Unverified or unscreened cooks with no background check',
  'Frequent absenteeism and sudden leaves without backup',
  'Limited knowledge of hygienic cooking & multi-cuisine dishes',
  'No structured replacement support if a cook leaves'
];

const SOLUTIONS = [
  'Aadhaar KYC & background-verified domestic cook profiles',
  'Structured replacement guarantee under your selected plan',
  'Skill-assessed cooks for Indian, South Indian, Chinese & Continental',
  'Dedicated relationship support from requirement to joining'
];

const BENEFITS = [
  { title: 'Screened Cook Profiles', desc: 'Every cook undergoes ID verification and cooking skill assessment.', icon: ShieldCheck },
  { title: 'Fast Hiring Assistance', desc: 'Receive curated cook profiles within 24–48 hours of requirement.', icon: Clock },
  { title: 'Experienced Staff Options', desc: 'Choose from Basic, Standard, and Premium home cooks.', icon: Award },
  { title: 'Replacement Support', desc: 'Hassle-free replacement assistance during plan validity.', icon: RefreshCw },
  { title: 'PAN India Service', desc: 'Available across Lucknow, Delhi NCR, Mumbai, Bengaluru & more.', icon: MapPin },
  { title: 'Dedicated Assistance', desc: 'End-to-end coordination for interviews, trials, and joining.', icon: Headphones }
];

const SALARY_TIERS = [
  {
    name: 'Basic Cook',
    salary: '₹15,000 – ₹18,000',
    unit: '/ month',
    desc: 'Ideal for everyday home cooking and regular family meals.',
    badge: 'Less than 6% choose this',
    features: ['Daily home-style Indian meals', 'Breakfast, lunch & dinner prep', 'Basic kitchen hygiene & cleanup']
  },
  {
    name: 'Standard Cook',
    salary: '₹18,000 – ₹25,000',
    unit: '/ month',
    desc: 'Experienced cook for multicuisine household needs with varied menu options.',
    badge: 'Most Popular • 73.8% choose this',
    popular: true,
    features: ['North & South Indian + Chinese', 'Tandoor & healthy meal prep', '10 Hours or 24 Hours Live-in options']
  },
  {
    name: 'Premium Cook',
    salary: 'Above ₹25,000',
    unit: '/ month',
    desc: 'Professional chef for refined multicuisine cooking, specialty dishes & curated menus.',
    badge: '20% choose this',
    features: ['Multicuisine & Continental dishes', 'Diet-specific & curated menus', 'Guest hosting & party meal support']
  }
];

const STEPS = [
  { num: '01', title: 'Share Requirement', desc: 'Tell us your location, family size, food preference, and timing.' },
  { num: '02', title: 'Review Profiles', desc: 'Get shortlisted, verified home cook profiles matching your needs.' },
  { num: '03', title: 'Interview & Trial', desc: 'Speak with candidates and take a cooking trial before finalizing.' },
  { num: '04', title: 'Start Service', desc: 'Confirm hiring with ZomoCook replacement & support coverage.' }
];

const FAQS = [
  { q: 'How quickly can I hire a home cook through ZomoCook?', a: 'Most families receive shortlisted, verified cook profiles within 24 to 48 hours of submitting their requirement.' },
  { q: 'What is the difference between 10 Hours and 24 Hours Live-in Cook?', a: 'A 10-hour cook visits daily for fixed duty hours (e.g., 7 AM to 5 PM or split shifts), whereas a 24-hour live-in cook stays at your residence with accommodation and meals provided.' },
  { q: 'Are all domestic cooks background verified?', a: 'Yes, we verify Aadhaar KYC, permanent address details, and prior cooking experience before onboarding.' },
  { q: 'Do I get replacement support if the cook leaves?', a: 'Yes, all ZomoCook domestic hiring plans include structured replacement support during your plan validity.' }
];

export default function DomesticCookPage() {
  const [isHireOpen, setIsHireOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white text-[#172b4d]">
      {/* HERO */}
      <section className="relative overflow-hidden text-white pt-[145px] pb-16 lg:pt-[155px] lg:pb-20 bg-gradient-to-br from-[#064e3b] via-[#065f46] to-[#022c22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-emerald-100 text-[11px] font-extrabold tracking-widest uppercase mb-5">
                <Home className="w-3.5 h-3.5 text-[#ffd85c]" />
                Domestic Cook Hiring Service
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.1] tracking-tight mb-4">
                Hire a Trusted <span className="text-[#ffd85c]">Home Cook</span> for Your Family
              </h1>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                Verified, hygienic, and experienced domestic cooks for daily home-style or multicuisine meals — available for 10-hour daily shifts or 24-hour live-in support.
              </p>
              <div className="flex flex-wrap gap-3 mb-7">
                {['Aadhaar Verified Cooks', 'Trial Before Finalizing', 'Free Replacement Support'].map((b) => (
                  <span key={b} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold">
                    <Check className="w-3.5 h-3.5 text-[#ffd85c]" /> {b}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setIsHireOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-[#ffd85c] hover:bg-[#fcd34d] text-[#064e3b] text-xs sm:text-sm font-black shadow-lg cursor-pointer flex items-center gap-2"
                >
                  <span>Hire a Home Cook Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/contact"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold"
                >
                  Talk to Specialist
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl">
                <img src="/chef-occasion-female.jpg" alt="Trusted Home Cook" className="w-full h-[360px] object-cover object-top" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-4 text-slate-900 flex items-center justify-between shadow-lg">
                  <div>
                    <strong className="text-sm font-black text-[#065f46] block">10,000+ Families Served</strong>
                    <span className="text-[11px] text-slate-500 font-semibold">Pure Veg, Non-Veg &amp; Jain Specialists</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">24–48 hrs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHALLENGES VS SOLUTION */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Finding a Reliable Home Cook Shouldn't Be Difficult
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              See how ZomoCook eliminates the everyday headaches of hiring household kitchen staff.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-red-100 shadow-xs">
              <h3 className="text-base font-black text-red-600 mb-4">The Challenges</h3>
              <ul className="space-y-3">
                {CHALLENGES.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-emerald-200 shadow-xs">
              <h3 className="text-base font-black text-[#065f46] mb-4">The Zomocook Solution</h3>
              <ul className="space-y-3">
                {SOLUTIONS.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6 BENEFITS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Trusted Home Cook Hiring Support for Families
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map((b) => {
              const IconComp = b.icon;
              return (
                <div key={b.title} className="p-5 rounded-2xl border border-slate-200 bg-white hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#065f46] flex items-center justify-center mb-3">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-black text-slate-900 mb-1">{b.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HIRING OPTIONS: 10 HRS VS 24 HRS */}
      <section className="py-16 bg-[#f4f7fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Domestic Cook Hiring Options</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-[#024a9d] text-[11px] font-extrabold">Daily Shift</span>
              <h3 className="text-xl font-black text-slate-900 mt-3 mb-2">10 Hours Cook</h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                Dedicated full-day cook who manages morning breakfast, lunch, evening snacks, and dinner prep during a fixed 10-hour window.
              </p>
              <button
                type="button"
                onClick={() => setIsHireOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-[#065f46] text-white text-xs font-extrabold cursor-pointer"
              >
                Book 10 Hours Cook →
              </button>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-[#065f46] text-[11px] font-extrabold">Full-Time Residential</span>
              <h3 className="text-xl font-black text-slate-900 mt-3 mb-2">24 Hours Live-In Cook</h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                Live-in domestic cook staying at your home for complete kitchen management, flexible meal timings, and family hospitality.
              </p>
              <button
                type="button"
                onClick={() => setIsHireOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-[#065f46] text-white text-xs font-extrabold cursor-pointer"
              >
                Book 24 Hours Live-In Cook →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SALARY GUIDE */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Domestic Home Cook Salary Guide</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">Transparent monthly salary ranges depending on cuisine expertise and experience.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SALARY_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-6 border ${
                  tier.popular ? 'border-[#065f46] ring-2 ring-[#065f46]/20 bg-emerald-50/20' : 'border-slate-200 bg-white'
                } flex flex-col`}
              >
                <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full w-fit mb-3 ${
                  tier.popular ? 'bg-[#f97316] text-white' : 'bg-slate-100 text-slate-700'
                }`}>
                  {tier.badge}
                </span>
                <h3 className="text-lg font-black text-slate-900">{tier.name}</h3>
                <div className="my-2">
                  <span className="text-2xl font-black text-[#065f46]">{tier.salary}</span>
                  <span className="text-xs text-slate-500 font-semibold"> {tier.unit}</span>
                </div>
                <p className="text-xs text-slate-600 mb-4">{tier.desc}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setIsHireOpen(true)}
                  className="w-full py-2.5 rounded-xl bg-[#065f46] hover:bg-[#064e3b] text-white text-xs font-extrabold cursor-pointer"
                >
                  Select {tier.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 SIMPLE STEPS */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Hire a Home Cook in 4 Simple Steps</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((st) => (
              <div key={st.num} className="bg-white p-5 rounded-2xl border border-slate-200 text-center">
                <span className="w-11 h-11 mx-auto mb-3 rounded-full bg-[#065f46] text-white font-black text-sm flex items-center justify-center">
                  {st.num}
                </span>
                <h3 className="text-sm font-black text-slate-900 mb-1">{st.title}</h3>
                <p className="text-xs text-slate-500">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQS.map((f, idx) => (
              <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left text-xs sm:text-sm font-extrabold text-slate-900 bg-slate-50/50 cursor-pointer"
                >
                  <span>{f.q}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="p-4 text-xs sm:text-sm text-slate-600 bg-white border-t border-slate-100">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <HotelStaffHiringModal
        isOpen={isHireOpen}
        onClose={() => setIsHireOpen(false)}
        initialService="homecook"
      />
    </div>
  );
}
