"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Check,
  ChefHat,
  UtensilsCrossed,
  Flame,
  ShieldCheck,
  Users,
  MapPin,
  ArrowRight
} from 'lucide-react';
import HotelStaffHiringModal from '@/components/modals/HotelStaffHiringModal';

const OCCASIONS = [
  { title: 'Birthday Parties', desc: 'Kids & adult birthday menus cooked fresh at your home or venue.' },
  { title: 'Anniversary Celebrations', desc: 'Romantic & family multi-course dinners with restaurant plating.' },
  { title: 'House Parties', desc: 'Live starters, chaat, tandoor & main course without kitchen stress.' },
  { title: 'Kitty Parties', desc: 'Trendy snacks, Chinese, Italian & mocktail-friendly party spreads.' },
  { title: 'Family Get-Togethers', desc: 'Traditional Indian feasts & regional favourites for all age groups.' },
  { title: 'Festival Celebrations', desc: 'Diwali, Holi, Eid & Puja feasts prepared with pure hygiene.' },
  { title: 'Housewarming Parties', desc: 'Pure veg / Satvik or customised griha-pravesh menus.' },
  { title: 'Special Dinner Events', desc: 'VIP hosting, corporate dinners & terrace gatherings.' }
];

const WHY_PARTY_CHEF = [
  { title: 'Professional Chefs', desc: 'Experienced event & restaurant chefs trained in live party cooking.', icon: ChefHat },
  { title: 'Freshly Cooked', desc: 'Every dish is prepared piping hot right in your kitchen.', icon: Flame },
  { title: 'Customized Menus', desc: 'Choose exact dishes or let our chef plan the menu with you.', icon: UtensilsCrossed },
  { title: 'Hassle-Free Service', desc: 'You enjoy with your guests while our chef handles cooking & cleanup.', icon: ShieldCheck },
  { title: 'Trusted by Families', desc: '4.9/5 customer rating across thousands of private events.', icon: Users },
  { title: 'Multi-City Availability', desc: 'Available in Lucknow, Delhi NCR, Mumbai, Bengaluru & more.', icon: MapPin }
];

const CUISINE_IDEAS = [
  { name: 'North Indian & Mughlai', dishes: ['Paneer Butter Masala', 'Dal Makhani', 'Butter Chicken', 'Biryani', 'Tandoori Roti'] },
  { name: 'Chinese & Asian', dishes: ['Chilli Paneer', 'Veg Manchurian', 'Hakka Noodles', 'Spring Rolls', 'Thai Curry'] },
  { name: 'Continental & Italian', dishes: ['Alfredo Pasta', 'Margherita Pizza', 'Grilled Platter', 'Garlic Bread', 'Tiramisu'] },
  { name: 'Starters & Live Counters', dishes: ['Paneer Tikka', 'Hara Bhara Kabab', 'Dahi Ke Sholey', 'Crispy Corn', 'Chaat'] }
];

export default function ChefOnDemandPage() {
  const [isHireOpen, setIsHireOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#172b4d]">
      {/* HERO */}
      <section className="relative overflow-hidden text-white pt-[145px] pb-16 lg:pt-[155px] lg:pb-20 bg-gradient-to-br from-[#581c87] via-[#4c1d95] to-[#1e1b4b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-purple-100 text-[11px] font-extrabold tracking-widest uppercase mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#ffd85c]" />
                Private Chef For Your Special Occasion
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.1] tracking-tight mb-4">
                Book a <span className="text-[#ffd85c]">Private Chef</span> for Every Special Occasion
              </h1>
              <p className="text-purple-100 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                Turn your home into a fine-dining restaurant. Hire a verified party chef for house parties, birthdays, anniversaries, kitty parties, and festive gatherings.
              </p>
              <div className="flex flex-wrap gap-3 mb-7">
                {['Choose Menu Now or Later', '1-Day or Multi-Day Events', 'Veg, Non-Veg & Multicuisine'].map((b) => (
                  <span key={b} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold">
                    <Check className="w-3.5 h-3.5 text-[#ffd85c]" /> {b}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setIsHireOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-[#ffd85c] hover:bg-[#fcd34d] text-[#4c1d95] text-xs sm:text-sm font-black shadow-lg cursor-pointer flex items-center gap-2"
                >
                  <span>Book Chef for Party</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/contact"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold"
                >
                  Get Custom Quote
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl">
                <img src="/chef-occasion.jpg" alt="Chef for Party" className="w-full h-[360px] object-cover object-top" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 rounded-2xl p-4 text-slate-900 flex items-center justify-between shadow-lg">
                  <div>
                    <strong className="text-sm font-black text-[#581c87] block">Starting ₹1,999 / Event</strong>
                    <span className="text-[11px] text-slate-500 font-semibold">Custom dishes &amp; guest-count pricing</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-purple-100 text-[#581c87] text-xs font-extrabold">★ 4.9</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OCCASIONS */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Every Occasion Deserves a Great Chef</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OCCASIONS.map((o) => (
              <div key={o.title} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
                <h3 className="text-sm font-black text-[#4c1d95] mb-1.5">{o.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY RESTAURANT EXPERIENCE AT HOME */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Enjoy a Restaurant Experience at Your Home</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_PARTY_CHEF.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.title} className="p-5 rounded-2xl border border-slate-200 bg-white">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#581c87] flex items-center justify-center mb-3">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-black text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MENU IDEAS */}
      <section className="py-16 bg-[#f4f7fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Party Menu Ideas Across Indian &amp; International Cuisines
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CUISINE_IDEAS.map((c) => (
              <div key={c.name} className="bg-white rounded-2xl p-5 border border-slate-200">
                <h3 className="text-sm font-black text-[#4c1d95] mb-3">{c.name}</h3>
                <ul className="space-y-1.5">
                  {c.dishes.map((d) => (
                    <li key={d} className="text-xs text-slate-600 flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setIsHireOpen(true)}
              className="px-7 py-3.5 rounded-xl bg-[#581c87] hover:bg-[#4c1d95] text-white text-sm font-black shadow-lg cursor-pointer"
            >
              Customize Your Party Menu →
            </button>
          </div>
        </div>
      </section>

      <HotelStaffHiringModal
        isOpen={isHireOpen}
        onClose={() => setIsHireOpen(false)}
        initialService="party"
      />
    </div>
  );
}
