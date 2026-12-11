"use client";

import React, { useState } from 'react';
import Swal from 'sweetalert2';
import {
  ChefHat,
  Utensils,
  Sparkles,
  Building2,
  UserCheck,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Award,
  TrendingUp,
  Headphones,
  ArrowRight
} from 'lucide-react';
import OtpPhoneField from '@/components/forms/OtpPhoneField';

const STAFF_ROLES = [
  { title: 'Chef / Cook', desc: 'Indian, Chinese, Continental, Tandoor, Home Cook & Party Chef roles.' },
  { title: 'Waiter / Steward', desc: 'Restaurant table service, banquet stewards & F&B hospitality staff.' },
  { title: 'Kitchen Helper', desc: 'Vegetable prep, mise en place, dishwashing & kitchen hygiene support.' },
  { title: 'Restaurant / Hotel Manager', desc: 'Floor supervision, kitchen operations, inventory & team management.' },
  { title: 'Housekeeping Staff', desc: 'Hotel room attendants, pantry staff & commercial cleaning specialists.' },
  { title: 'Other Hospitality Roles', desc: 'Baristas, bartenders, cashiers, hostesses & bakery assistants.' }
];

const BENEFITS = [
  { title: 'Professional Profile', desc: 'Showcase your experience, dishes & skills directly to verified employers.', icon: UserCheck },
  { title: 'Relevant Opportunities', desc: 'Get matched with jobs in homes, hotels, restaurants & events near you.', icon: Briefcase },
  { title: 'Application Updates', desc: 'Quick coordination for interviews, cooking trials, and joining.', icon: Headphones },
  { title: 'Showcase Your Skills', desc: 'Highlight your cuisine expertise, certifications & past work.', icon: Award },
  { title: 'Location Preferences', desc: 'Choose preferred cities or live-in/10-hour duty options across India.', icon: MapPin },
  { title: 'Recruitment Support', desc: 'Dedicated ZomoCook team support with transparent salary terms.', icon: TrendingUp }
];

export default function JoinAsChefPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [role, setRole] = useState('Chef / Cook');
  const [experience, setExperience] = useState('3-5 Years');
  const [city, setCity] = useState('');
  const [expectedSalary, setExpectedSalary] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone.trim()) || !city.trim()) {
      setStatus('error');
      setErrorMsg('Please fill Full Name, 10-digit Mobile Number, and Current City.');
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
          city: city.trim(),
          profession: role,
          sourceType: `Join As Hospitality Staff (${role} | Exp: ${experience} | Salary: ${expectedSalary || 'Negotiable'})`,
          notes: `Role: ${role}, Experience: ${experience}, City: ${city.trim()}, Expected Salary: ${expectedSalary || 'Not specified'}`,
          sourceUrl: typeof window !== 'undefined' ? window.location.href : ''
        })
      });
      const data = await res.json();
      if (data.success) {
        const submittedName = name.trim();
        setStatus('success');
        setName('');
        setPhone('');
        setPhoneVerified(false);
        setCity('');
        setExpectedSalary('');
        Swal.fire({
          icon: 'success',
          title: 'Registration Submitted!',
          text: `Thank you ${submittedName}. Our HR team will review your profile and reach out to you soon.`,
          confirmButtonColor: '#2563eb'
        });
      } else {
        setStatus('error');
        setErrorMsg(data.message || 'Could not submit registration.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#172b4d]">
      {/* HERO */}
      <section className="pt-[145px] pb-16 lg:pt-[155px] lg:pb-20 bg-gradient-to-br from-[#0b3e7e] via-[#092e63] to-[#071e43] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 text-[11px] font-extrabold tracking-widest uppercase mb-5">
              <ChefHat className="w-3.5 h-3.5 text-[#ffd85c]" />
              Join ZomoCook Talent Network
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.1] tracking-tight mb-4">
              Build Your Career in <span className="text-[#ffd85c]">Hospitality</span>
            </h1>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
              Register with ZomoCook to find verified, high-paying jobs in top hotels, restaurants, cafes, and family homes across India — with zero middlemen hassles.
            </p>
            <a
              href="#register-staff"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#ff3d42] hover:bg-[#e12b30] text-white text-xs sm:text-sm font-black shadow-lg"
            >
              <span>Create Your Registration</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl relative">
              <img src="/chef-occasion.jpg" alt="Hospitality Staff Career" className="w-full h-[340px] object-cover object-top" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 rounded-2xl p-4 text-slate-900 flex items-center justify-between">
                <div>
                  <strong className="text-sm font-black text-[#082d61] block">50,000+ Professionals</strong>
                  <span className="text-[11px] text-slate-500 font-semibold">15,500+ Verified Hiring Partners</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">Free Signup</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Find Opportunities That Match Your Skills</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {STAFF_ROLES.map((r) => (
              <div key={r.title} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-white hover:shadow-md transition-all">
                <h3 className="text-base font-black text-[#0b3e7e] mb-1.5">{r.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 bg-[#f4f7fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Put Your Hospitality Skills in Front of Employers</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map((b) => {
              const IconComp = b.icon;
              return (
                <div key={b.title} className="bg-white p-5 rounded-2xl border border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0b3e7e] flex items-center justify-center mb-3">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-black text-slate-900 mb-1">{b.title}</h3>
                  <p className="text-xs text-slate-500">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REGISTRATION FORM */}
      <section id="register-staff" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg">
            <div className="text-center mb-6">
              <span className="text-xs font-black uppercase tracking-widest text-[#e92226]">Start With Your Basic Details</span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">Create Your Registration</h2>
              <p className="text-xs text-slate-500 mt-1">Your Next Hospitality Opportunity Can Start Here.</p>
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
                  Registration received! Our recruitment team will contact you with matching job openings.
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4 items-start">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0b3e7e]"
                  />
                </div>

                <OtpPhoneField
                  phone={phone}
                  onPhoneChange={setPhone}
                  verified={phoneVerified}
                  onVerifiedChange={setPhoneVerified}
                  label="Mobile Number"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Primary Role *</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {STAFF_ROLES.map((r) => (
                      <option key={r.title} value={r.title}>{r.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Total Experience *</label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option>Fresher (0–1 Year)</option>
                    <option>1–3 Years</option>
                    <option>3–5 Years</option>
                    <option>5–10 Years</option>
                    <option>10+ Years</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Current City &amp; State *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Lucknow, Uttar Pradesh"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0b3e7e]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Expected Monthly Salary</label>
                  <input
                    type="text"
                    value={expectedSalary}
                    onChange={(e) => setExpectedSalary(e.target.value)}
                    placeholder="e.g. ₹22,000 / month"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0b3e7e]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3.5 rounded-xl bg-[#0b3e7e] hover:bg-[#082d61] text-white text-sm font-black shadow-lg cursor-pointer disabled:opacity-60"
              >
                {status === 'loading' ? 'Submitting...' : 'Submit Registration →'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
