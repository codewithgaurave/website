"use client";

import React, { useState } from 'react';
import Swal from 'sweetalert2';
import {
  Building2,
  ChefHat,
  Utensils,
  ClipboardList,
  Settings,
  Sparkles,
  MapPin,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import OtpPhoneField from '@/components/forms/OtpPhoneField';

const SUPPORT_AREAS = [
  { title: 'Menu Optimisation', desc: 'Streamline dishes, portion control, prep speed, and food cost margins.', icon: ClipboardList },
  { title: 'Train & Optimise Kitchen Team', desc: 'Improve hygiene, mise en place, taste consistency, and station coordination.', icon: ChefHat },
  { title: 'Training for Service Staff', desc: 'Elevate table etiquette, upselling, order accuracy, and guest experience.', icon: Utensils },
  { title: 'New Kitchen Setup', desc: 'Pre-opening team readiness, equipment workflow, and station SOPs.', icon: Building2 },
  { title: 'SOP Development', desc: 'Standardised recipe cards, checklists, and kitchen closing procedures.', icon: Settings },
  { title: 'Custom Training Plan', desc: 'Tailored modules built around your restaurant, café, or cloud kitchen menu.', icon: Sparkles }
];

const TRAINERS = [
  { title: 'Culinary & Kitchen Team Trainers', desc: 'Master chefs who train your cooks directly on live stations and recipes.' },
  { title: 'Menu & Operations Specialists', desc: 'Experts in food costing, prep efficiency, and kitchen workflow.' },
  { title: 'Restaurant Service Trainers', desc: 'F&B coaches focused on guest hospitality, grooming, and service speed.' }
];

const STEPS = [
  { num: '01', title: 'Submit Enquiry', desc: 'Share your outlet details, team size & training goals.' },
  { num: '02', title: 'Verify & Select', desc: 'Verify mobile & choose on-site or centre training.' },
  { num: '03', title: 'Discuss the Plan', desc: 'Our specialist designs a tailored training schedule.' },
  { num: '04', title: 'Start Training', desc: 'Hands-on training begins for your kitchen & service team.' }
];

export default function TrainYourStaffPage() {
  const [name, setName] = useState('');
  const [outletName, setOutletName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [trainingMode, setTrainingMode] = useState('At Your Business Location');
  const [teamSize, setTeamSize] = useState('5–15 Staff');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !outletName.trim() || !/^[6-9]\d{9}$/.test(phone.trim())) {
      setStatus('error');
      setErrorMsg('Please enter Name, Business/Outlet Name, and valid 10-digit Mobile Number.');
      return;
    }
    if (!phoneVerified) {
      setStatus('error');
      setErrorMsg('Please verify your Mobile Number via OTP first.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          queryCategory: 'Culinary Training Programme',
          notes: `Outlet: ${outletName.trim()} | Mode: ${trainingMode} | Team Size: ${teamSize}${notes.trim() ? ` | Notes: ${notes.trim()}` : ''}`,
          sourceType: `Business Staff Training (${outletName.trim()} | ${trainingMode})`,
          sourceUrl: typeof window !== 'undefined' ? window.location.href : ''
        })
      });
      const data = await res.json();
      if (data.success) {
        const submittedName = name.trim();
        setStatus('success');
        setName('');
        setOutletName('');
        setPhone('');
        setPhoneVerified(false);
        setNotes('');
        Swal.fire({
          icon: 'success',
          title: 'Staff Training Enquiry Received!',
          text: `Thank you ${submittedName}. Our corporate training team will reach out to you shortly.`,
          confirmButtonColor: '#2563eb'
        });
      } else {
        setStatus('error');
        setErrorMsg(data.message || 'Failed to submit enquiry.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#172b4d]">
      {/* HERO */}
      <section className="pt-[145px] pb-16 lg:pt-[155px] lg:pb-20 bg-gradient-to-br from-[#06489b] via-[#062e66] to-[#03152f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 text-[11px] font-extrabold tracking-widest uppercase mb-5">
              <Building2 className="w-3.5 h-3.5 text-[#ffd85c]" />
              Corporate &amp; Restaurant Staff Training
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.1] tracking-tight mb-4">
              Train Your Team. <span className="text-[#ffd85c]">Strengthen Your Restaurant Business.</span>
            </h1>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
              Make your kitchen &amp; service team work smarter with structured SOPs, menu optimisation, food costing discipline, and hands-on chef coaching.
            </p>
            <a
              href="#staff-training-form"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#ff3d42] hover:bg-[#e12b30] text-white text-xs sm:text-sm font-black shadow-lg"
            >
              <span>Arrange Staff Training</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=85"
                alt="Restaurant Team Training"
                className="w-full h-[340px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 rounded-2xl p-4 text-slate-900">
                <strong className="text-sm font-black text-[#06489b] block">On-Site &amp; Centre Training</strong>
                <span className="text-[11px] text-slate-500 font-semibold">Customised for Hotels, Cafés, Cloud Kitchens &amp; Restaurants</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 SUPPORT AREAS */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Make Your Team Work Smarter</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">Practical Support for Your Hospitality Business</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SUPPORT_AREAS.map((a) => {
              const IconComp = a.icon;
              return (
                <div key={a.title} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#06489b] flex items-center justify-center mb-3">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-black text-slate-900 mb-1">{a.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{a.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOCATION OPTIONS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Training at Your Location or at Zomocook</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-slate-200 bg-blue-50/30">
              <div className="flex items-center gap-2.5 mb-2">
                <MapPin className="w-5 h-5 text-[#06489b]" />
                <h3 className="text-base font-black text-slate-900">At Your Business Location</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                Our trainers visit your restaurant, hotel, or cloud kitchen to train your team on your exact equipment, menu, and peak-hour workflow.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-slate-200 bg-red-50/30">
              <div className="flex items-center gap-2.5 mb-2">
                <GraduationCap className="w-5 h-5 text-[#e92226]" />
                <h3 className="text-base font-black text-slate-900">At Zomocook Training Centre</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                Send your staff to our equipped culinary training centre for focused hands-on workshops, recipe standardisation, and certification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINERS + STEPS */}
      <section className="py-16 bg-[#f4f7fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 text-center mb-8">
              Practical Expertise for Your Hospitality Team
            </h2>
            <div className="grid md:grid-cols-3 gap-5">
              {TRAINERS.map((t) => (
                <div key={t.title} className="bg-white p-5 rounded-2xl border border-slate-200">
                  <h3 className="text-sm font-black text-[#06489b] mb-1.5">{t.title}</h3>
                  <p className="text-xs text-slate-600">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 text-center mb-8">How to Arrange Staff Training</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STEPS.map((st) => (
                <div key={st.num} className="bg-white p-5 rounded-2xl border border-slate-200 text-center">
                  <span className="w-11 h-11 mx-auto mb-3 rounded-full bg-[#06489b] text-white font-black text-sm flex items-center justify-center">
                    {st.num}
                  </span>
                  <h3 className="text-sm font-black text-slate-900 mb-1">{st.title}</h3>
                  <p className="text-xs text-slate-500">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section id="staff-training-form" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg">
            <div className="text-center mb-6">
              <span className="text-xs font-black uppercase tracking-widest text-[#e92226]">Corporate Training Request</span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">Discuss Your Staff Training Plan</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {status === 'error' && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {errorMsg}
                </div>
              )}
              {status === 'success' && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  Request received! Our corporate training specialist will contact you shortly.
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#06489b]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Restaurant / Hotel / Business Name *</label>
                  <input
                    type="text"
                    required
                    value={outletName}
                    onChange={(e) => setOutletName(e.target.value)}
                    placeholder="Enter business name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#06489b]"
                  />
                </div>
              </div>

              <OtpPhoneField
                phone={phone}
                onPhoneChange={setPhone}
                verified={phoneVerified}
                onVerifiedChange={setPhoneVerified}
                label="Mobile Number"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Training Location *</label>
                  <select
                    value={trainingMode}
                    onChange={(e) => setTrainingMode(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option>At Your Business Location</option>
                    <option>At Zomocook Training Centre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Team Size *</label>
                  <select
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option>1–5 Staff</option>
                    <option>5–15 Staff</option>
                    <option>15–30 Staff</option>
                    <option>30+ Staff</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Training Requirements (Optional)</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe menu optimisation, kitchen SOPs, or service training needs..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3.5 rounded-xl bg-[#06489b] hover:bg-[#053a7f] text-white text-sm font-black shadow-lg cursor-pointer disabled:opacity-60"
              >
                {status === 'loading' ? 'Submitting...' : 'Submit Training Request →'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
