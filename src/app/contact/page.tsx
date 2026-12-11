"use client";

import React, { useState, useRef, useEffect } from 'react';
import Swal from 'sweetalert2';
import {
  MapPin,
  Mail,
  Clock,
  ChefHat,
  MessageSquare,
  Building2,
  PhoneCall,
  CheckCircle2,
  AlertCircle,
  User,
  ChevronDown,
  Check,
  UtensilsCrossed,
  Home,
  GraduationCap,
  RefreshCw,
  Layers,
  HelpCircle,
  Trash2,
  ArrowRight,
  Pencil,
  LayoutGrid
} from 'lucide-react';
import Presence from '@/components/Presence';
import OtpPhoneField from '@/components/forms/OtpPhoneField';

const QUERY_CATEGORIES = [
  { label: 'Hiring New Staff for Hotel / Café / Restaurant', icon: ChefHat },
  { label: 'Book Chef for Party', icon: UtensilsCrossed },
  { label: 'Book Home Cook', icon: Home },
  { label: 'Culinary Training Programme', icon: GraduationCap },
  { label: 'Staff Replacement', icon: RefreshCw },
  { label: 'Service Support / Package / Subscription', icon: Layers },
  { label: 'Other General Query', icon: HelpCircle },
  { label: 'Account Deletion', icon: Trash2 }
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [queryCategory, setQueryCategory] = useState('');
  const [notes, setNotes] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', closeOutside);
    return () => document.removeEventListener('mousedown', closeOutside);
  }, []);

  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;

  const handleNotesChange = (val: string) => {
    const words = val.trim() ? val.trim().split(/\s+/) : [];
    if (words.length <= 250) {
      setNotes(val);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone.trim())) {
      setStatus('error');
      setErrorMessage('Please enter your Full Name and a valid 10-digit Mobile Number.');
      return;
    }
    if (!phoneVerified) {
      setStatus('error');
      setErrorMessage('Please verify your mobile number via OTP before submitting.');
      return;
    }
    if (!queryCategory) {
      setStatus('error');
      setErrorMessage('Please select a query category.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: '',
          queryCategory,
          notes: notes.trim(),
          sourceType: `Contact Query: ${queryCategory}${notes.trim() ? ` | Notes: ${notes.trim()}` : ''}`,
          sourceUrl: typeof window !== 'undefined' ? window.location.href : ''
        })
      });

      const data = await response.json();
      if (data.success) {
        const submittedName = name.trim();
        setStatus('success');
        setName('');
        setPhone('');
        setPhoneVerified(false);
        setQueryCategory('');
        setNotes('');
        Swal.fire({
          icon: 'success',
          title: 'Enquiry Submitted!',
          text: `Thank you ${submittedName}. Our team will get back to you shortly.`,
          confirmButtonColor: '#2563eb'
        });
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Failed to submit query.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please try again.');
    }
  };

  const SelectedCatObj = QUERY_CATEGORIES.find((c) => c.label === queryCategory);

  return (
    <div className="min-h-screen bg-slate-50 font-sans overflow-x-hidden selection:bg-blue-200">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden flex items-center justify-center text-center bg-slate-900 border-b-[4px] border-[#38bdf8]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1600&auto=format&fit=crop"
            alt="Contact Us"
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#024a9d]/80 to-[#024a9d]/95" />
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 w-full flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,1)]" />
            We are here to help
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.15] mb-4 tracking-tight drop-shadow-md">
            Get In Touch <br />
            With <span className="text-[#38bdf8] drop-shadow-lg">Zomocook</span>
          </h1>

          <p className="text-white/90 text-[13px] sm:text-base font-medium max-w-xl mx-auto leading-relaxed mb-6 drop-shadow">
            Whether you're looking to hire a chef, book a trial, or join our training academy, our support team is available 24/7.
          </p>
        </div>
      </section>

      {/* 2. MAIN CONTACT SECTION */}
      <section className="py-12 lg:py-20 px-4 sm:px-6 relative z-10 -mt-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* LEFT: Contact Information */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl p-7 lg:p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] border border-slate-100 relative overflow-hidden h-full">
                <h3 className="text-xl font-extrabold text-[#024a9d] mb-6 flex items-center gap-2.5">
                  <Building2 className="w-5 h-5 text-[#e11d48]" />
                  Contact Info
                </h3>

                <div className="space-y-6">
                  <div className="flex gap-3.5 items-start">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#024a9d] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-slate-900 font-bold text-sm mb-0.5">Corporate Office</h4>
                      <p className="text-slate-500 text-xs leading-relaxed font-medium">
                        Sector H, Jankipuram,<br />
                        Lucknow, Uttar Pradesh, 226021
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#024a9d] flex items-center justify-center shrink-0">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-slate-900 font-bold text-sm mb-0.5">Call Us</h4>
                      <p className="text-slate-500 text-xs font-medium">+91 951 980 8734</p>
                    </div>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#024a9d] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-slate-900 font-bold text-sm mb-0.5">Email Us</h4>
                      <p className="text-slate-500 text-xs font-medium">zomocookhelp@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#024a9d] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-slate-900 font-bold text-sm mb-0.5">Working Hours</h4>
                      <p className="text-slate-500 text-xs leading-relaxed font-medium">
                        24/7 Support Available for<br />Emergency Staffing
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Send us a Message Form */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.08)] border border-slate-100">
                <div className="mb-6">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#024a9d] mb-1 flex items-center gap-2.5">
                    <MessageSquare className="w-5 h-5 text-[#e11d48]" />
                    Send us a Message
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm font-medium">
                    Fill out the form below and our team will get back to you within 2–4 hours.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {status === 'error' && (
                    <div className="bg-red-50 text-red-600 text-xs sm:text-sm font-bold p-3.5 rounded-xl flex items-center gap-2 border border-red-200">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      {errorMessage}
                    </div>
                  )}
                  {status === 'success' && (
                    <div className="bg-emerald-50 text-emerald-700 text-xs sm:text-sm font-bold p-3.5 rounded-xl flex items-center justify-center gap-2 border border-emerald-200">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                      Thank you! Your query has been submitted successfully.
                    </div>
                  )}

                  {/* Row 1: Full Name + Mobile OTP */}
                  <div className="grid sm:grid-cols-2 gap-4 items-start">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus-within:border-[#024a9d] focus-within:ring-2 focus-within:ring-blue-100">
                        <User className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                          placeholder="John Doe"
                          className="w-full text-sm font-medium text-slate-800 bg-transparent focus:outline-none"
                        />
                      </div>
                    </div>

                    <OtpPhoneField
                      phone={phone}
                      onPhoneChange={setPhone}
                      verified={phoneVerified}
                      onVerifiedChange={setPhoneVerified}
                      label="Phone Number"
                    />
                  </div>

                  {/* Row 2: Raise your query related to + Custom Notes */}
                  <div className="grid sm:grid-cols-2 gap-4 items-start">
                    {/* Custom Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Raise your query related to <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen((o) => !o)}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer bg-white ${
                          dropdownOpen ? 'border-[#024a9d] ring-2 ring-blue-100' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {SelectedCatObj ? (
                            <SelectedCatObj.icon className="w-4 h-4 text-[#024a9d] shrink-0" />
                          ) : (
                            <LayoutGrid className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          <span className={`truncate ${queryCategory ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                            {queryCategory || 'Select Query Category'}
                          </span>
                        </span>
                        <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {dropdownOpen && (
                        <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-30 max-h-72 overflow-y-auto">
                          {QUERY_CATEGORIES.map((cat) => {
                            const IconComp = cat.icon;
                            const isSelected = queryCategory === cat.label;
                            return (
                              <button
                                key={cat.label}
                                type="button"
                                onClick={() => {
                                  setQueryCategory(cat.label);
                                  setDropdownOpen(false);
                                }}
                                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                                  isSelected ? 'bg-blue-50 text-[#024a9d]' : 'text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                <span className="flex items-center gap-2.5">
                                  <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#024a9d]' : 'text-slate-500'}`} />
                                  <span>{cat.label}</span>
                                </span>
                                {isSelected && <Check className="w-4 h-4 text-[#024a9d] shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Custom Notes */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Custom Notes <span className="text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <div className="relative rounded-xl border border-slate-200 bg-white focus-within:border-[#024a9d] focus-within:ring-2 focus-within:ring-blue-100 p-2.5">
                        <div className="flex items-start gap-2">
                          <Pencil className="w-3.5 h-3.5 text-slate-400 mt-1 shrink-0" />
                          <textarea
                            rows={3}
                            value={notes}
                            onChange={(e) => handleNotesChange(e.target.value)}
                            placeholder="Explain your requirement or query in detail (max 250 words)"
                            className="w-full text-xs sm:text-sm font-medium text-slate-800 bg-transparent focus:outline-none resize-none"
                          />
                        </div>
                        <div className="text-right text-[10px] font-semibold text-slate-400 mt-1">
                          {wordCount} / 250 words
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-[#024a9d] hover:bg-[#00387a] text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
                  >
                    <span>{status === 'loading' ? 'Submitting...' : 'Submit Query'}</span>
                    {status !== 'loading' && <ArrowRight className="w-4 h-4" />}
                  </button>

                  <p className="text-center text-xs text-slate-400 font-medium flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    Your information is secure and will never be shared.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LOCATE US */}
      <section className="py-12 lg:py-16 bg-white border-t border-slate-100 px-4 sm:px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#024a9d] tracking-tight mb-2">
              Locate Us
            </h2>
            <p className="text-slate-500 font-bold text-[13px] sm:text-base">
              Visit our Headquarters in Lucknow
            </p>
          </div>

          <div className="w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-lg border-[6px] border-white relative z-10 group">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14234.67795370525!2d80.9348981!3d26.882196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd9bdc32b0f5%3A0xe54e33cf743b27b3!2sSector%20H%2C%20Jankipuram%2C%20Lucknow%2C%20Uttar%20Pradesh%20226021!5e0!3m2!1sen!2sin!4v1703145600000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 object-cover"
            />
          </div>
        </div>
      </section>

      <Presence />
    </div>
  );
}
