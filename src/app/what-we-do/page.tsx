"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Home,
  Utensils,
  Sparkles,
  GraduationCap,
  Settings,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Check
} from 'lucide-react';
import HotelStaffHiringModal from '@/components/modals/HotelStaffHiringModal';

const SERVICE_AREAS = [
  {
    title: 'Domestic Staffing',
    desc: 'Home cooks & personal chefs',
    href: '/services/hire-professional-chef-for-home',
    icon: Home,
    iconCls: 'bg-[#edf5ff] text-[#15549a]'
  },
  {
    title: 'Commercial Staffing',
    desc: 'Chefs, helpers & hospitality teams',
    href: '/services/hire-chef-for-running-outlet',
    icon: Utensils,
    iconCls: 'bg-[#fff0ef] text-[#e83d3f]'
  },
  {
    title: 'Chef on Demand',
    desc: 'Chefs for parties & special occasions',
    href: '/services/book-chef-on-birthday-party',
    icon: Sparkles,
    iconCls: 'bg-[#fff7df] text-[#b77b08]'
  },
  {
    title: 'Culinary Training',
    desc: 'Practical skills & career development',
    href: '/training',
    icon: GraduationCap,
    iconCls: 'bg-[#eaf8f1] text-[#16835f]'
  },
  {
    title: 'Kitchen Consultancy',
    desc: 'Menu, costing & kitchen operations',
    href: '/contact',
    icon: Settings,
    iconCls: 'bg-[#f2edfc] text-[#7552b5]'
  }
];

const VERTICALS = [
  {
    num: '01',
    title: 'Domestic Staffing',
    desc: 'Helping households find dependable cooks and personal chefs for everyday kitchen needs.',
    img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80',
    alt: 'Home cook preparing a meal in a residential kitchen',
    tags: ['10-hour cooks', '24-hour cooks', 'Personal chefs'],
    href: '/services/hire-professional-chef-for-home',
    linkLabel: 'Explore domestic staffing',
    icon: Home
  },
  {
    num: '02',
    title: 'Commercial Hospitality Staffing',
    desc: 'Recruitment support for hotels, restaurants, cafes, resorts and catering businesses.',
    img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
    alt: 'Restaurant hospitality team and dining area',
    tags: ['Chefs & Cooks', 'Waiters', 'Helpers & Managers'],
    href: '/services/hire-chef-for-running-outlet',
    linkLabel: 'Explore commercial staffing',
    icon: Utensils
  },
  {
    num: '03',
    title: 'Chef on Demand',
    desc: 'Arrange professional cooking staff for private gatherings, celebrations and special occasions.',
    img: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80',
    alt: 'Food and catering service arranged for an event',
    tags: ['House Parties', 'Private Dinners', 'Corporate Events'],
    href: '/services/book-chef-on-birthday-party',
    linkLabel: 'Explore chef on demand',
    icon: Sparkles
  },
  {
    num: '04',
    title: 'Culinary Training & Skill Development',
    desc: 'Practical learning to help aspiring chefs and hospitality professionals strengthen workplace skills.',
    img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
    alt: 'Culinary training in a professional kitchen',
    tags: ['Chef Training', 'Kitchen Skills', 'Service Training'],
    href: '/training',
    linkLabel: 'Explore training',
    icon: GraduationCap
  },
  {
    num: '05',
    title: 'Kitchen Consultancy & Business Support',
    desc: 'Helping food businesses plan kitchen operations, menus, costing and staffing requirements.',
    img: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern commercial kitchen work area',
    tags: ['Menu Planning', 'Food Costing', 'Kitchen Setup'],
    href: '/contact',
    linkLabel: 'Explore consultancy',
    icon: Settings
  }
];

const AUDIENCES = [
  {
    title: 'Households',
    desc: 'Home cooks and personal chefs for daily cooking needs.',
    img: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=600&q=80',
    alt: 'Residential home interior'
  },
  {
    title: 'Hotels & Resorts',
    desc: 'Kitchen, service and hospitality manpower.',
    img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
    alt: 'Hotel and resort'
  },
  {
    title: 'Restaurants & Cafes',
    desc: 'Chefs, cooks, helpers, waiters and managers.',
    img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    alt: 'Restaurant dining space'
  },
  {
    title: 'Catering & Events',
    desc: 'Temporary culinary and event staffing support.',
    img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80',
    alt: 'Catering event setup'
  }
];

const PROCESS_STEPS = [
  { num: '01', title: 'Share Requirement', desc: 'Tell us the role, location, experience and joining needs.' },
  { num: '02', title: 'Candidate Sourcing', desc: 'We identify profiles matching the requirement.' },
  { num: '03', title: 'Review & Interview', desc: 'Review profiles and coordinate interviews or trials.' },
  { num: '04', title: 'Confirm Hiring', desc: 'Complete service formalities and joining coordination.' },
  { num: '05', title: 'Ongoing Support', desc: 'Receive applicable support under your selected service plan.' }
];

export default function WhatWeDoPage() {
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#172b4d]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f6f9ff] via-[#eef4fc] to-[#f8faff] border-b border-[#e5edf8] pt-[145px] pb-16 lg:pt-[155px] lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#f3dfe0] text-[#b52a2d] text-[10px] font-black tracking-widest uppercase shadow-xs mb-5">
                <span className="w-2 h-2 rounded-full bg-[#ed2529]" />
                WHAT WE DO AT ZOMOCOOK
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-[#142e52] leading-[1.12] tracking-tight mb-4">
                Hospitality solutions,
                <br />
                <span className="text-[#0d4388]">all under one roof.</span>
              </h1>

              <p className="text-[#657692] text-sm sm:text-base leading-relaxed max-w-xl mb-5">
                From finding a trusted home cook to building a complete hotel kitchen team, Zomocook connects people, talent and practical support across the hospitality industry.
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-2.5 mb-7">
                {['Staffing & recruitment', 'Training & skill development', 'Kitchen business support'].map((pt) => (
                  <span key={pt} className="inline-flex items-center gap-2 text-xs font-extrabold text-[#405674]">
                    <span className="w-4 h-4 rounded-full bg-[#e4f6ee] text-[#14845e] inline-flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    {pt}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#zc-verticals"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#ed2529] to-[#ff6535] text-white text-xs sm:text-sm font-black shadow-lg hover:-translate-y-0.5 transition-transform"
                >
                  <span>Explore What We Do</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#zc-how-it-works"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#dce6f3] text-[#19477f] text-xs sm:text-sm font-black shadow-sm hover:-translate-y-0.5 transition-transform"
                >
                  <span>How We Work</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Panel: 5 Core Areas */}
            <div className="lg:col-span-6">
              <div className="relative bg-white/95 border border-[#dae5f3] rounded-[22px] p-6 shadow-[0_20px_55px_rgba(24,57,99,0.1)]">
                <div className="absolute top-0 left-7 w-16 h-1 rounded-b bg-gradient-to-r from-[#ed2529] to-[#ff6535]" />

                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#edf1f7]">
                  <div>
                    <span className="text-[#e33b3f] text-[10px] font-black tracking-widest uppercase">
                      OUR SERVICE AREAS
                    </span>
                    <h2 className="text-lg sm:text-xl font-black text-[#193657] mt-0.5">
                      One connected partner
                    </h2>
                  </div>
                  <div className="w-16 h-14 rounded-2xl bg-[#eff5fd] text-[#0d4388] flex flex-col items-center justify-center shrink-0">
                    <span className="text-xl font-black leading-none">05</span>
                    <small className="text-[7px] font-extrabold text-[#7789a4] tracking-wider mt-1">
                      CORE AREAS
                    </small>
                  </div>
                </div>

                <div className="divide-y divide-[#f0f3f8]">
                  {SERVICE_AREAS.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="flex items-center gap-3.5 py-3 px-1 hover:bg-[#fbfcff] hover:translate-x-1 transition-all group"
                      >
                        <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconCls}`}>
                          <IconComp className="w-4 h-4" />
                        </span>
                        <div className="flex-1 min-w-0">
                          <strong className="block text-xs sm:text-[13px] font-black text-[#193657]">
                            {item.title}
                          </strong>
                          <small className="block text-[11px] text-[#7b8ba2] font-semibold">
                            {item.desc}
                          </small>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#9aabc1] group-hover:text-[#ed2529] shrink-0" />
                      </Link>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2.5 pt-3 border-t border-[#edf1f7] text-[11px] font-extrabold text-[#75869e]">
                  <span className="w-2 h-2 rounded-full bg-[#18a574] ring-4 ring-[#e4f6ee]" />
                  Supporting homes and hospitality businesses
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-white border-b border-[#e8edf5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Domestic Staffing', icon: Home },
              { label: 'HoReCa Staffing', icon: Utensils },
              { label: 'Culinary Training', icon: GraduationCap },
              { label: 'Kitchen Consultancy', icon: Settings }
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.label} className="flex items-center justify-center gap-2.5 text-xs font-extrabold text-[#4c607d]">
                  <span className="w-8 h-8 rounded-lg bg-[#edf4ff] text-[#0d4388] flex items-center justify-center shrink-0">
                    <IconComp className="w-4 h-4" />
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FIVE WAYS WE MAKE HOSPITALITY WORK BETTER */}
      <section id="zc-verticals" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-2 text-[#ed2529] text-[11px] font-black tracking-widest uppercase">
              <span className="w-5 h-0.5 bg-[#ffd85c]" />
              What We Do
              <span className="w-5 h-0.5 bg-[#ffd85c]" />
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#132c50] tracking-tight mt-2 mb-3">
              Five Ways We Make Hospitality Work Better
            </h2>
            <p className="text-sm text-[#667792] leading-relaxed">
              From finding the right cook for a home to building a professional kitchen team, Zomocook brings staffing, training and operational support together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERTICALS.map((v) => {
              const IconComp = v.icon;
              return (
                <article
                  key={v.num}
                  className="bg-white border border-[#e8edf5] rounded-[20px] overflow-hidden shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all flex flex-col"
                >
                  <div className="relative h-40 bg-slate-100 overflow-hidden">
                    <img src={v.img} alt={v.alt} className="w-full h-full object-cover" />
                    <span className="absolute top-3.5 left-3.5 w-9 h-9 rounded-xl bg-gradient-to-br from-[#ed2529] to-[#ff6535] text-white text-xs font-black flex items-center justify-center shadow">
                      {v.num}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="w-11 h-11 rounded-xl bg-white border border-[#e8edf5] text-[#0d4388] flex items-center justify-center -mt-10 mb-3 relative z-10 shadow-md">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-[#163257] mb-2">{v.title}</h3>
                    <p className="text-xs text-[#667792] leading-relaxed mb-4 flex-1">{v.desc}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {v.tags.map((t) => (
                        <span key={t} className="px-2.5 py-1 rounded-full bg-[#f1f5fa] text-[#47617f] text-[10px] font-extrabold">
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={v.href}
                      className="inline-flex items-center gap-1.5 text-xs font-black text-[#0d4388] hover:text-[#ed2529]"
                    >
                      <span>{v.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}

            {/* 6th Card: Talk to Our Team */}
            <article className="rounded-[20px] p-7 text-white bg-gradient-to-br from-[#0c4388] to-[#082b59] flex flex-col justify-center shadow-lg">
              <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 text-[#ffd85c] flex items-center justify-center mb-4">
                <ArrowRight className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black mb-2">Not Sure What You Need?</h3>
              <p className="text-xs sm:text-sm text-[#ccdcf2] leading-relaxed mb-6">
                Tell us about your requirement. Our team will help you identify the right Zomocook service.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#ed2529] to-[#ff6535] text-white text-xs font-black w-fit shadow-lg hover:-translate-y-0.5 transition-transform"
              >
                <span>Talk to Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ONE CONNECTED PLATFORM */}
      <section className="py-16 lg:py-20 bg-[#f4f7fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative min-h-[360px] sm:min-h-[420px]">
              <div className="absolute inset-0 right-12 bottom-8 rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85"
                  alt="Chef working in a modern kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute right-0 bottom-0 w-44 sm:w-56 h-40 sm:h-48 rounded-2xl overflow-hidden border-[6px] border-white shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=700&q=85"
                  alt="Professional chef at work"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-5 -left-2 sm:-left-4 bg-[#ffd85c] text-[#19375c] px-4 py-3 rounded-xl shadow-lg">
                <strong className="block text-xl font-black leading-none">360°</strong>
                <span className="text-[11px] font-extrabold">Hospitality support</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-[#ed2529] text-[11px] font-black tracking-widest uppercase">
                <span className="w-5 h-0.5 bg-[#ffd85c]" />
                One Connected Platform
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#132c50] tracking-tight mt-2 mb-3">
                From Finding Talent to Supporting Kitchen Operations
              </h2>
              <p className="text-sm text-[#667792] leading-relaxed mb-6">
                Zomocook brings customers, hospitality businesses and skilled professionals together. Our role is to make the journey clearer — from understanding a requirement and identifying suitable talent to coordinating hiring and offering relevant support.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: 'Requirement-led matching',
                    desc: 'We consider role, location, experience, skills and budget while sourcing candidates.'
                  },
                  {
                    title: 'Profiles and selection support',
                    desc: 'Customers can review suitable profiles and coordinate interviews or trials where applicable.'
                  },
                  {
                    title: 'Hiring and service coordination',
                    desc: 'Our team helps coordinate joining and applicable package-based support.'
                  },
                  {
                    title: 'Opportunities for professionals',
                    desc: 'Chefs and hospitality workers can build profiles and access relevant job opportunities.'
                  }
                ].map((b) => (
                  <div key={b.title} className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#e8f8f1] text-[#15986a] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                    <div>
                      <strong className="block text-xs sm:text-sm font-black text-[#193555]">{b.title}</strong>
                      <span className="block text-xs text-[#667792]">{b.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-2 text-[#ed2529] text-[11px] font-black tracking-widest uppercase">
              <span className="w-5 h-0.5 bg-[#ffd85c]" />
              Who We Serve
              <span className="w-5 h-0.5 bg-[#ffd85c]" />
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#132c50] tracking-tight mt-2 mb-3">
              Supporting Every Part of Hospitality
            </h2>
            <p className="text-sm text-[#667792]">
              Our solutions are designed for customers and organisations with different staffing and kitchen requirements.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {AUDIENCES.map((a) => (
              <article key={a.title} className="bg-white border border-[#e8edf5] rounded-2xl overflow-hidden shadow-xs hover:-translate-y-1 hover:shadow-lg transition-all">
                <img src={a.img} alt={a.alt} className="w-full h-32 sm:h-36 object-cover" />
                <div className="p-4">
                  <h3 className="text-sm font-black text-[#17365b] mb-1">{a.title}</h3>
                  <p className="text-[11px] text-[#667792] leading-relaxed">{a.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section id="zc-how-it-works" className="py-16 lg:py-20 bg-[#f4f7fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex items-center gap-2 text-[#ed2529] text-[11px] font-black tracking-widest uppercase">
              <span className="w-5 h-0.5 bg-[#ffd85c]" />
              How We Work
              <span className="w-5 h-0.5 bg-[#ffd85c]" />
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#132c50] tracking-tight mt-2 mb-3">
              A Clearer Path to the Right Team
            </h2>
            <p className="text-sm text-[#667792]">
              Our staffing process is designed to keep customers informed at every important step.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((st, idx) => (
              <div key={st.num} className={`text-center ${idx === PROCESS_STEPS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}>
                <div
                  className={`w-14 h-14 mx-auto mb-4 rounded-full border-4 border-white text-white font-black text-sm flex items-center justify-center shadow-lg ${
                    idx % 2 === 1
                      ? 'bg-gradient-to-br from-[#ed2529] to-[#ff6535]'
                      : 'bg-gradient-to-br from-[#0d4388] to-[#2677ca]'
                  }`}
                >
                  {st.num}
                </div>
                <h3 className="text-xs sm:text-sm font-black text-[#163257] mb-1.5">{st.title}</h3>
                <p className="text-[11px] text-[#667792] leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl p-8 sm:p-12 text-white bg-gradient-to-r from-[#0c478f] via-[#082b59] to-[#071f45] flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xl">
            <div>
              <span className="text-[#ffd85c] text-[11px] font-black tracking-widest uppercase">
                Let's Build Your Team
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black mt-1.5 mb-2">
                Tell Us What Your Kitchen Needs.
              </h2>
              <p className="text-xs sm:text-sm text-[#cbdcf2]">
                Whether you need one home cook or a complete hospitality team, start with your requirement.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsHireModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#ed2529] to-[#ff6535] text-white text-xs sm:text-sm font-black shadow-lg hover:-translate-y-0.5 transition-transform cursor-pointer shrink-0 w-fit"
            >
              <span>Get Started with Zomocook</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* MASTER HIRING MODAL */}
      <HotelStaffHiringModal
        isOpen={isHireModalOpen}
        onClose={() => setIsHireModalOpen(false)}
        initialService="commercial"
      />
    </div>
  );
}
