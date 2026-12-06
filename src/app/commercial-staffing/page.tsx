"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Check,
  ShieldCheck,
  Clock,
  RefreshCw,
  MapPin,
  Users,
  ClipboardCheck,
  ArrowRight,
  ChefHat,
  Utensils
} from 'lucide-react';
import HotelStaffHiringModal from '@/components/modals/HotelStaffHiringModal';

const BUSINESS_TYPES = [
  { title: 'Hotels & Resorts', desc: 'Executive chefs, sous chefs, banquet teams, stewards & F&B staff.', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80' },
  { title: 'Restaurants', desc: 'Indian, Chinese, Tandoor, Continental chefs, commis & captains.', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80' },
  { title: 'Cafes', desc: 'Continental cooks, baristas, sandwich/bakery chefs & service crew.', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80' },
  { title: 'Cloud Kitchens', desc: 'Fast-paced prep cooks, CDP, DCDP, packing & kitchen helpers.', img: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=600&q=80' },
  { title: 'Catering Companies', desc: 'Bulk production halwai, tandoor masters, helpers & service teams.', img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80' }
];

const TRUST_FEATURES = [
  { title: 'Pre-Screened Candidates', desc: 'Verified profiles with role-specific experience and kitchen checks.', icon: ShieldCheck },
  { title: 'Quick Hiring Support', desc: 'Shortlisted profiles shared rapidly so your kitchen never slows down.', icon: Clock },
  { title: 'Replacement Support', desc: 'Structured replacement coverage under your commercial staffing plan.', icon: RefreshCw },
  { title: 'PAN India Staffing', desc: 'Hiring support across major metros and tier-2/3 hospitality hubs.', icon: MapPin },
  { title: 'Multiple Staff Categories', desc: 'From Executive Chefs to Kitchen Helpers, Waiters & Managers.', icon: Users },
  { title: 'Recruitment Coordination', desc: 'End-to-end interview, trial, and joining coordination.', icon: ClipboardCheck }
];

const KITCHEN_ROLES = [
  'Executive Chef / Head Chef', 'Sous Chef', 'Chef de Partie (CDP)', 'DCDP', 'Commi I / II / III',
  'North Indian & Mughlai Chef', 'South Indian Chef', 'Chinese / Wok Chef', 'Tandoor Master',
  'Continental & Italian Chef', 'Bakery & Pastry Chef', 'Kitchen Helper / Utility'
];

const SERVICE_ROLES = [
  'Restaurant Manager', 'F&B Manager', 'Captain / Supervisor', 'Senior Waiter / Steward',
  'Barista / Bartender', 'Hostess / Reception', 'Cashier / Billing Staff', 'Housekeeping & Pantry'
];

const SALARY_GUIDE = [
  { group: 'Kitchen Staff', rows: [
    { role: 'Executive / Head Chef', range: '₹35,000 – ₹75,000+' },
    { role: 'Sous Chef / CDP', range: '₹22,000 – ₹40,000' },
    { role: 'Indian / Chinese / Tandoor Chef', range: '₹18,000 – ₹32,000' },
    { role: 'Commi 1 / 2 / 3', range: '₹12,000 – ₹20,000' },
    { role: 'Kitchen Helper / Utility', range: '₹10,000 – ₹15,000' }
  ]},
  { group: 'Service Staff', rows: [
    { role: 'Restaurant / F&B Manager', range: '₹25,000 – ₹50,000' },
    { role: 'Captain / Floor Supervisor', range: '₹16,000 – ₹25,000' },
    { role: 'Waiter / Steward', range: '₹12,000 – ₹18,000' },
    { role: 'Barista / Bartender', range: '₹15,000 – ₹28,000' },
    { role: 'Housekeeping / Dishwasher', range: '₹10,000 – ₹14,000' }
  ]}
];

export default function CommercialStaffingPage() {
  const [isHireOpen, setIsHireOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#172b4d]">
      {/* HERO */}
      <section className="relative overflow-hidden text-white pt-[145px] pb-16 lg:pt-[155px] lg:pb-20 bg-gradient-to-br from-[#06489b] via-[#062e66] to-[#03152f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 text-[11px] font-extrabold tracking-widest uppercase mb-5">
                <Building2 className="w-3.5 h-3.5 text-[#ffd85c]" />
                Commercial Hospitality Staffing
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.1] tracking-tight mb-4">
                Hire Verified <span className="text-[#ffd85c]">Hospitality Staff</span> Across India
              </h1>
              <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                Build a reliable kitchen and service team for your Hotel, Restaurant, Cafe, Cloud Kitchen, or Catering business — with pre-screened chefs, helpers, waiters, and managers.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setIsHireOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-[#ff3d42] hover:bg-[#e12b30] text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer flex items-center gap-2"
                >
                  <span>Hire Commercial Staff Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/top-chefs"
                  className="px-6 py-3.5 rounded-xl bg-white text-[#062e66] text-xs sm:text-sm font-black"
                >
                  Browse Top Chefs
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl">
                <img src="/chef-occasion.jpg" alt="Commercial Chef Team" className="w-full h-[360px] object-cover object-top" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 rounded-2xl p-4 text-slate-900 flex items-center justify-between shadow-lg">
                  <div>
                    <strong className="text-sm font-black text-[#06489b] block">15,500+ Hospitality Partners</strong>
                    <span className="text-[11px] text-slate-500 font-semibold">50,000+ Verified Staff Network</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-[#06489b] text-xs font-extrabold">PAN India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS TYPES */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Commercial Staffing for Every Kind of Food Business
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BUSINESS_TYPES.map((b) => (
              <div key={b.title} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs">
                <img src={b.img} alt={b.title} className="w-full h-32 object-cover" />
                <div className="p-4">
                  <h3 className="text-sm font-black text-slate-900 mb-1">{b.title}</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY TRUST ZOMOCOOK */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Why Businesses Trust Zomocook</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRUST_FEATURES.map((f) => {
              const IconComp = f.icon;
              return (
                <div key={f.title} className="p-5 rounded-2xl border border-slate-200 bg-white">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#06489b] flex items-center justify-center mb-3">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-black text-slate-900 mb-1">{f.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RECRUITMENT BY DEPARTMENT */}
      <section className="py-16 bg-[#f4f7fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Hospitality Staff Recruitment by Department</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200">
              <h3 className="text-base font-black text-[#06489b] flex items-center gap-2 mb-4">
                <ChefHat className="w-5 h-5" /> Kitchen Staff
              </h3>
              <div className="flex flex-wrap gap-2">
                {KITCHEN_ROLES.map((r) => (
                  <span key={r} className="px-3 py-1.5 rounded-full bg-blue-50 text-[#06489b] text-xs font-bold">
                    {r}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-200">
              <h3 className="text-base font-black text-[#dc2626] flex items-center gap-2 mb-4">
                <Utensils className="w-5 h-5" /> Service &amp; Management Staff
              </h3>
              <div className="flex flex-wrap gap-2">
                {SERVICE_ROLES.map((r) => (
                  <span key={r} className="px-3 py-1.5 rounded-full bg-red-50 text-[#dc2626] text-xs font-bold">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SALARY GUIDE */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Hotel &amp; Restaurant Staff Salary Guide</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {SALARY_GUIDE.map((g) => (
              <div key={g.group} className="rounded-2xl border border-slate-200 overflow-hidden">
                <div className="px-5 py-3.5 bg-[#062e66] text-white font-black text-sm">{g.group}</div>
                <div className="divide-y divide-slate-100">
                  {g.rows.map((r) => (
                    <div key={r.role} className="flex items-center justify-between px-5 py-3 text-xs sm:text-sm">
                      <span className="font-bold text-slate-800">{r.role}</span>
                      <span className="font-black text-[#06489b]">{r.range}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setIsHireOpen(true)}
              className="px-7 py-3.5 rounded-xl bg-[#06489b] hover:bg-[#053a7f] text-white text-sm font-black shadow-lg cursor-pointer"
            >
              Post Commercial Staff Requirement →
            </button>
          </div>
        </div>
      </section>

      <HotelStaffHiringModal
        isOpen={isHireOpen}
        onClose={() => setIsHireOpen(false)}
        initialService="commercial"
      />
    </div>
  );
}
