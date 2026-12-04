"use client";
import React, { useState } from 'react';
import Swal from 'sweetalert2';
import {
  User,
  Mail,
  MapPin,
  Briefcase,
  Building2,
  ChefHat,
  Coins,
  TrendingUp,
  Layers,
  Users,
  Handshake,
  Check,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Pencil,
  FileText
} from 'lucide-react';
import OtpPhoneField from '@/components/forms/OtpPhoneField';

const PARTNER_PROFESSIONS = [
  { label: 'Business Owner', icon: Briefcase },
  { label: 'Investor', icon: Coins },
  { label: 'Agency Owner', icon: Building2 },
  { label: 'HoReCa', icon: ChefHat },
  { label: 'Individual', icon: User }
];

const INVESTMENT_LIMITS = [
  '₹2–5 Lakh',
  '₹5–10 Lakh',
  '₹10–25 Lakh',
  '₹50+ Lakh'
];

export default function PartnerForm() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);

  // Step 1
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [email, setEmail] = useState('');
  const [stateCity, setStateCity] = useState('');

  // Step 2
  const [profession, setProfession] = useState('Investor');
  const [investmentLimit, setInvestmentLimit] = useState('₹10–25 Lakh');
  const [reason, setReason] = useState('');

  // Step 3
  const [agreed, setAgreed] = useState(false);

  const reasonWordCount = reason.trim() ? reason.trim().split(/\s+/).length : 0;

  const handleReasonChange = (val: string) => {
    const words = val.trim() ? val.trim().split(/\s+/) : [];
    if (words.length <= 250) {
      setReason(val);
    }
  };

  const handleNextFromStep1 = () => {
    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone.trim()) || !email.trim() || !stateCity.trim()) {
      Swal.fire('Required', 'Please fill Full Name, Mobile Number, Email Address, and State / City.', 'warning');
      return;
    }
    if (!phoneVerified) {
      Swal.fire('OTP Required', 'Please verify your Mobile Number via OTP first.', 'warning');
      return;
    }
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    if (!profession || !investmentLimit || !reason.trim()) {
      Swal.fire('Required', 'Please select your Profession, Investment Limit, and enter your Reason.', 'warning');
      return;
    }
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      Swal.fire('Required', 'Please confirm the agreement checkbox before submitting.', 'warning');
      return;
    }

    setLoading(true);
    try {
      const sourceSummary = `Partner (${profession} | Inv: ${investmentLimit} | Loc: ${stateCity}) | Reason: ${reason.trim()}`;
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          profession,
          investmentLimit,
          stateCity: stateCity.trim(),
          reason: reason.trim(),
          sourceType: sourceSummary,
          sourceUrl: typeof window !== 'undefined' ? window.location.href : ''
        })
      });

      const data = await response.json();
      if (data.success) {
        Swal.fire({
          title: 'Investment Enquiry Received!',
          text: `Thank you ${name}. Our investor relations team will reach out to you within 24 hours.`,
          icon: 'success',
          confirmButtonColor: '#024a9d'
        });
        setStep(1);
        setName('');
        setPhone('');
        setPhoneVerified(false);
        setEmail('');
        setStateCity('');
        setProfession('Investor');
        setInvestmentLimit('₹10–25 Lakh');
        setReason('');
        setAgreed(false);
      } else {
        Swal.fire('Wait!', data.message || 'Failed to submit application.', 'error');
      }
    } catch {
      Swal.fire('Network Error', 'Connection failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#f4f7fb] relative z-10 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* LEFT SIDE: Value Proposition & Why Invest */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-blue-100 text-[#024a9d] font-extrabold text-[10px] uppercase tracking-widest mb-3">
              Investment Opportunity
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-[1.12] mb-3">
              Be a Part of <br />
              <span className="text-[#024a9d]">Zomocook</span>{' '}
              <span className="text-[#dc2626]">Growth Journey</span>
            </h2>
            <p className="text-slate-600 font-medium text-sm leading-relaxed max-w-md">
              Partner with India's leading hospitality staffing platform and grow together in the expanding HoReCa (Hotel, Restaurant &amp; Catering) industry.
            </p>
          </div>

          {/* Photo Collage */}
          <div className="relative w-full max-w-[340px] h-[220px] mt-2">
            <div className="absolute top-0 left-0 w-[180px] h-[125px] bg-white p-1.5 shadow-lg rounded-lg transform -rotate-3 z-10 border border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=600&auto=format&fit=crop"
                alt="Training chefs"
                className="w-full h-full object-cover rounded"
              />
            </div>
            <div className="absolute bottom-0 right-2 w-[200px] h-[140px] bg-white p-1.5 shadow-xl rounded-lg z-20 border border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=600&auto=format&fit=crop"
                alt="Professional Kitchen"
                className="w-full h-full object-cover rounded"
              />
            </div>
          </div>

          {/* Why Invest with Zomocook? */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
            <h3 className="text-sm font-extrabold text-slate-900 mb-3.5">Why Invest with Zomocook?</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#024a9d] flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-700 leading-tight">High-Growth HoReCa Market</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#024a9d] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-700 leading-tight">Scalable &amp; Sustainable Business</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#024a9d] flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-700 leading-tight">Multiple Revenue Streams</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#024a9d] flex items-center justify-center shrink-0">
                  <Handshake className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-700 leading-tight">Be a Strategic Growth Partner</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: 3-Step Investor Consultation Wizard */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_16px_45px_-15px_rgba(15,23,42,0.12)] border border-slate-200/80">
            <div className="w-12 h-1 bg-gradient-to-r from-[#024a9d] to-[#dc2626] rounded-full mb-3" />
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-6">Investor Consultation</h3>

            {/* Stepper */}
            <div className="flex items-center justify-between mb-6 relative">
              <div className="absolute left-8 right-8 top-4 h-[2px] bg-slate-200 z-0" />
              {[
                { num: 1, title: 'Personal Details' },
                { num: 2, title: 'Professional Details' },
                { num: 3, title: 'Review & Submit' }
              ].map((s) => {
                const isCompleted = step > s.num;
                const isActive = step === s.num;
                return (
                  <div key={s.num} className="relative z-10 flex flex-col items-center text-center bg-white px-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold transition-colors ${
                        isCompleted
                          ? 'bg-emerald-600 text-white'
                          : isActive
                          ? 'bg-[#024a9d] text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {isCompleted ? <Check className="w-4 h-4" /> : s.num}
                    </div>
                    <span
                      className={`text-[11px] font-bold mt-1.5 ${
                        isCompleted ? 'text-emerald-600' : isActive ? 'text-[#024a9d]' : 'text-slate-500'
                      }`}
                    >
                      {s.title} {isCompleted ? '✓' : ''}
                    </span>
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleSubmit}>
              {/* STEP 1: PERSONAL DETAILS */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 text-[#024a9d] font-extrabold text-sm">
                    <User className="w-4 h-4" />
                    <span>Step 1 of 3: Personal Details</span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 items-start">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus-within:border-[#024a9d]">
                        <User className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full text-sm font-medium text-slate-800 bg-transparent focus:outline-none"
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
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus-within:border-[#024a9d]">
                        <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email address"
                          className="w-full text-sm font-medium text-slate-800 bg-transparent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        State / City <span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus-within:border-[#024a9d]">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type="text"
                          value={stateCity}
                          onChange={(e) => setStateCity(e.target.value)}
                          placeholder="e.g. Uttar Pradesh, Lucknow"
                          className="w-full text-sm font-medium text-slate-800 bg-transparent focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={handleNextFromStep1}
                      className="px-6 py-3 rounded-xl bg-[#024a9d] hover:bg-[#00387a] text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-md cursor-pointer"
                    >
                      <span>Next: Professional Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: PROFESSIONAL DETAILS */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 text-[#024a9d] font-extrabold text-sm">
                    <Briefcase className="w-4 h-4" />
                    <span>Step 2 of 3: Professional Details</span>
                  </div>

                  {/* My Profession */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      My Profession <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {PARTNER_PROFESSIONS.map((item) => {
                        const IconComp = item.icon;
                        const selected = profession === item.label;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => setProfession(item.label)}
                            className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              selected
                                ? 'border-[#024a9d] bg-blue-50/70 ring-1 ring-[#024a9d]'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                selected ? 'border-[#024a9d]' : 'border-slate-300'
                              }`}
                            >
                              {selected && <span className="w-2 h-2 rounded-full bg-[#024a9d]" />}
                            </span>
                            <IconComp className={`w-4 h-4 shrink-0 ${selected ? 'text-[#024a9d]' : 'text-slate-500'}`} />
                            <span className="text-xs font-bold text-slate-800">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* My Investment Limit */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      My Investment Limit <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {INVESTMENT_LIMITS.map((limit) => {
                        const selected = investmentLimit === limit;
                        return (
                          <button
                            key={limit}
                            type="button"
                            onClick={() => setInvestmentLimit(limit)}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                              selected
                                ? 'border-[#024a9d] bg-blue-50/70 ring-1 ring-[#024a9d]'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                selected ? 'border-[#024a9d]' : 'border-slate-300'
                              }`}
                            >
                              {selected && <span className="w-2 h-2 rounded-full bg-[#024a9d]" />}
                            </span>
                            <span className="text-xs font-bold text-slate-800 whitespace-nowrap">{limit}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Reason */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Reason of being Zomocook Partner <span className="text-red-500">*</span>
                    </label>
                    <div className="rounded-xl border border-slate-200 bg-white p-3 focus-within:border-[#024a9d]">
                      <div className="flex items-start gap-2">
                        <Pencil className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                        <textarea
                          rows={3}
                          value={reason}
                          onChange={(e) => handleReasonChange(e.target.value)}
                          placeholder="Share your interest, vision, and why you want to partner with Zomocook (up to 250 words)"
                          className="w-full text-xs sm:text-sm font-medium text-slate-800 bg-transparent focus:outline-none resize-none"
                        />
                      </div>
                      <div className="text-right text-[10px] font-semibold text-slate-400 mt-1">
                        {reasonWordCount} / 250 words
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextFromStep2}
                      className="px-6 py-3 rounded-xl bg-[#024a9d] hover:bg-[#00387a] text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-md cursor-pointer"
                    >
                      <span>Next: Review &amp; Submit</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: REVIEW & SUBMIT */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 text-[#024a9d] font-extrabold text-sm">
                    <FileText className="w-4 h-4" />
                    <span>Step 3 of 3: Review &amp; Submit</span>
                  </div>

                  {/* Personal Details Summary */}
                  <div className="rounded-xl border border-slate-200 p-4 bg-slate-50/40">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#024a9d]" />
                        Personal Details
                      </span>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs font-bold text-[#024a9d] flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" /> Edit
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 block">Full Name</span>
                        <span className="font-bold text-slate-900">{name}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Mobile Number</span>
                        <span className="font-bold text-slate-900 inline-flex items-center gap-1.5">
                          +91 {phone}
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold inline-flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3" /> Verified
                          </span>
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Email Address</span>
                        <span className="font-bold text-slate-900">{email}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">State / City</span>
                        <span className="font-bold text-slate-900">{stateCity}</span>
                      </div>
                    </div>
                  </div>

                  {/* Professional Details Summary */}
                  <div className="rounded-xl border border-slate-200 p-4 bg-slate-50/40">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-[#024a9d]" />
                        Professional Details
                      </span>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs font-bold text-[#024a9d] flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" /> Edit
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 block">My Profession</span>
                        <span className="font-bold text-slate-900">{profession}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">My Investment Limit</span>
                        <span className="font-bold text-slate-900">{investmentLimit}</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-slate-500 block">Reason of being Zomocook Partner</span>
                        <span className="font-medium text-slate-800">{reason}</span>
                      </div>
                    </div>
                  </div>

                  {/* Agreement */}
                  <label className="flex items-start gap-2.5 text-xs text-slate-700 font-medium cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#024a9d]"
                    />
                    <span>
                      I agree to be contacted by Zomocook for investment and partnership discussions. I confirm that the information provided is true and accurate. <span className="text-red-500">*</span>
                    </span>
                  </label>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    <button
                      type="submit"
                      disabled={loading}
                      className="px-6 py-3 rounded-xl bg-[#024a9d] hover:bg-[#00387a] text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-md cursor-pointer disabled:opacity-60"
                    >
                      <span>{loading ? 'Submitting...' : 'Submit Investment Enquiry'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
