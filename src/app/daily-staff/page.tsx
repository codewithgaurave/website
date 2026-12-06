"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Clock,
  Check,
  ChefHat,
  Users,
  Utensils,
  Building2,
  Home,
  ArrowRight
} from 'lucide-react';
import HotelStaffHiringModal from '@/components/modals/HotelStaffHiringModal';

const DAILY_ROLES = [
  {
    title: 'Chef / Cook',
    desc: 'Experienced cook for daily shift, event backup, or urgent restaurant kitchen cover.',
    rate: 'From ₹1,200 / day'
  },
  {
    title: 'Assistant / Helper Cook',
    desc: 'Cutting, prep, mise en place, and kitchen utility support on urgent daily basis.',
    rate: 'From ₹800 / day'
  },
  {
    title: 'Waiter',
    desc: 'Trained hospitality stewards & servers for banquets, restaurants, and home gatherings.',
    rate: 'From ₹900 / day'
  }
];

const PRICING_LIST = [
  { role: 'Kitchen Helper', price: '₹800 / day', note: 'Prep, cutting & kitchen cleanup' },
  { role: 'Waiter', price: '₹900 / day', note: 'Table service & guest hospitality' },
  { role: 'Cook', price: '₹1,200 / day', note: 'Home-style or commercial daily cooking' },
  { role: 'Chef', price: '₹1,500 / day', note: 'Indian, Chinese, Tandoor or Continental' },
  { role: 'Multi-Cuisine Chef', price: '₹2,000 / day', note: 'Senior culinary specialist for busy kitchens' }
];

const STEPS = [
  { num: '01', title: 'Submit Requirement', desc: 'Select staff role, shift timing, number of days & location.' },
  { num: '02', title: 'Receive Profiles', desc: 'Get matched immediately with nearby available verified staff.' },
  { num: '03', title: 'Confirm Booking', desc: 'Approve the candidate and confirm your daily booking slot.' },
  { num: '04', title: 'Staff Reporting', desc: 'Verified staff reports on-time at your home or outlet.' }
];

export default function DailyStaffPage() {
  const [isHireOpen, setIsHireOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#172b4d]">
      {/* HERO */}
      <section className="relative overflow-hidden text-white pt-[145px] pb-16 lg:pt-[155px] lg:pb-20 bg-gradient-to-br from-[#9a3412] via-[#c2410c] to-[#431407]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-orange-100 text-[11px] font-extrabold tracking-widest uppercase mb-5">
                <Clock className="w-3.5 h-3.5 text-[#ffd85c]" />
                Book Verified Staff On Daily Basis
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.1] tracking-tight mb-4">
                Book <span className="text-[#ffd85c]">Chefs, Cooks, Waiters &amp; Helpers</span> on a Daily Basis
              </h1>
              <p className="text-orange-100 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                Urgent staff shortage or temporary backup needed? Book background-verified kitchen and service staff per day for your home, restaurant, cafe, or event.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setIsHireOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-[#ffd85c] hover:bg-[#fcd34d] text-[#431407] text-xs sm:text-sm font-black shadow-lg cursor-pointer flex items-center gap-2"
                >
                  <span>Book Daily Basis Staff</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/contact"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold"
                >
                  Urgent Callback
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 space-y-4">
                <h2 className="text-lg font-black text-[#ffd85c]">Daily Staff Charges Start From</h2>
                <div className="space-y-2.5">
                  {PRICING_LIST.map((p) => (
                    <div key={p.role} className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm">
                      <div>
                        <strong className="block font-extrabold text-white">{p.role}</strong>
                        <span className="text-[11px] text-orange-100">{p.note}</span>
                      </div>
                      <span className="font-black text-[#ffd85c] whitespace-nowrap">{p.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DAILY ROLES */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Staff Categories Available on Daily Basis</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {DAILY_ROLES.map((r) => (
              <div key={r.title} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col">
                <span className="px-3 py-1 rounded-full bg-orange-50 text-[#c2410c] text-xs font-extrabold w-fit mb-3">
                  {r.rate}
                </span>
                <h3 className="text-lg font-black text-slate-900 mb-2">{r.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-5 flex-1">{r.desc}</p>
                <button
                  type="button"
                  onClick={() => setIsHireOpen(true)}
                  className="w-full py-2.5 rounded-xl bg-[#c2410c] hover:bg-[#9a3412] text-white text-xs font-extrabold cursor-pointer"
                >
                  Book {r.title} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMERCIAL VS DOMESTIC */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Urgent Staff Available for Domestic &amp; Commercial Requirements
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-slate-200 bg-orange-50/30">
              <div className="flex items-center gap-2.5 mb-3">
                <Building2 className="w-5 h-5 text-[#c2410c]" />
                <h3 className="text-base font-black text-slate-900">Commercial Staffing</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#c2410c]" /> Weekend rush &amp; festival surge backup</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#c2410c]" /> Instant replacement when regular chef is on leave</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#c2410c]" /> Extra waiters &amp; kitchen helpers for banquets</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl border border-slate-200 bg-emerald-50/30">
              <div className="flex items-center gap-2.5 mb-3">
                <Home className="w-5 h-5 text-[#065f46]" />
                <h3 className="text-base font-black text-slate-900">Domestic Staffing</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#065f46]" /> Temporary home cook when regular cook is away</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#065f46]" /> Guest visits, pujas &amp; small family functions</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#065f46]" /> Flexible 1-day to 15-day bookings</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4 STEPS */}
      <section className="py-16 bg-[#f4f7fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Book Verified Staff in 4 Simple Steps</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((st) => (
              <div key={st.num} className="bg-white p-5 rounded-2xl border border-slate-200 text-center">
                <span className="w-11 h-11 mx-auto mb-3 rounded-full bg-[#c2410c] text-white font-black text-sm flex items-center justify-center">
                  {st.num}
                </span>
                <h3 className="text-sm font-black text-slate-900 mb-1">{st.title}</h3>
                <p className="text-xs text-slate-500">{st.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setIsHireOpen(true)}
              className="px-7 py-3.5 rounded-xl bg-[#c2410c] hover:bg-[#9a3412] text-white text-sm font-black shadow-lg cursor-pointer"
            >
              Book Urgent Staff Now →
            </button>
          </div>
        </div>
      </section>

      <HotelStaffHiringModal
        isOpen={isHireOpen}
        onClose={() => setIsHireOpen(false)}
        initialService="daily"
      />
    </div>
  );
}
