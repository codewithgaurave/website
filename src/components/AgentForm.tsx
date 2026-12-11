"use client";
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Swal from 'sweetalert2';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Award,
  Building2,
  ChefHat,
  Store,
  Users,
  UserCheck,
  ChevronDown,
  Check
} from 'lucide-react';
import OtpPhoneField from '@/components/forms/OtpPhoneField';

const AGENT_PROFESSIONS = [
  { label: 'Agency Owner', icon: Building2 },
  { label: 'Chef', icon: ChefHat },
  { label: 'Hotel / Restaurant Owner', icon: Store },
  { label: 'HR / Recruiter', icon: Users },
  { label: 'Freelancer / Individual', icon: UserCheck }
];

export default function AgentForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [address, setAddress] = useState('');
  const [profession, setProfession] = useState('');
  const [agreed, setAgreed] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone.trim())) {
      setStatus('error');
      setErrorMessage('Please enter your Full Name and a valid 10-digit Mobile Number.');
      return;
    }
    if (!phoneVerified) {
      setStatus('error');
      setErrorMessage('Please verify your Mobile Number via OTP.');
      return;
    }
    if (!address.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your Complete Address.');
      return;
    }
    if (!profession) {
      setStatus('error');
      setErrorMessage('Please select your Profession.');
      return;
    }
    if (!agreed) {
      setStatus('error');
      setErrorMessage('Please agree to the Terms & Conditions and commission policy.');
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
          address: address.trim(),
          profession,
          sourceType: `Agent Application (${profession}) | Address: ${address.trim()}`,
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
        setAddress('');
        setProfession('');
        setAgreed(false);
        Swal.fire({
          icon: 'success',
          title: 'Application Submitted!',
          text: `Thank you ${submittedName}. Our partnership team will reach out to you shortly.`,
          confirmButtonColor: '#2563eb'
        });
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Failed to submit application.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please try again.');
    }
  };

  return (
    <section id="agent-form" className="py-12 lg:py-20 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[24px] overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)] border border-slate-200 lg:flex">
          {/* Left Side - Image & Value Prop */}
          <div className="lg:w-[42%] relative min-h-[300px] lg:min-h-[560px]">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop"
              alt="Become a Zomocook Agent Partner"
              className="w-full h-full object-cover object-top absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/45 to-slate-900/15" />

            <div className="relative z-10 h-full flex flex-col justify-end p-7 sm:p-9 text-white">
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-3 leading-tight">
                Become a <br />Zomocook Agent Partner
              </h3>
              <div className="inline-flex items-center gap-2 bg-[#facc15] text-slate-900 px-3.5 py-2 rounded-xl font-extrabold text-xs mb-3 w-fit shadow-md">
                <Award className="w-4 h-4 shrink-0" />
                <span>Earn High Commission on Successful Hire</span>
              </div>
              <p className="text-slate-200 text-xs sm:text-sm font-medium leading-relaxed max-w-sm">
                Join our network, refer clients and get attractive commission on every successful staff hiring.
              </p>
            </div>
          </div>

          {/* Right Side - Agent Application Form */}
          <div className="lg:w-[58%] p-6 sm:p-8 lg:p-10 bg-white">
            <div className="w-8 h-1 bg-[#024a9d] mb-3 rounded-full" />
            <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-5 tracking-tight">
              Agent Application
            </h4>

            <form onSubmit={handleSubmit} className="space-y-4">
              {status === 'error' && (
                <div className="bg-red-50 text-red-600 text-xs sm:text-sm font-bold p-3 rounded-xl flex items-center gap-2 border border-red-200">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {errorMessage}
                </div>
              )}
              {status === 'success' && (
                <div className="bg-emerald-50 text-emerald-700 text-xs sm:text-sm font-bold p-3.5 rounded-xl flex items-center gap-2 border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  Agent application submitted successfully! Our team will contact you shortly.
                </div>
              )}

              {/* Full Name + Mobile OTP */}
              <div className="grid sm:grid-cols-2 gap-4 items-start">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-800 focus:outline-none focus:border-[#024a9d] focus:ring-2 focus:ring-blue-100"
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

              {/* Complete Address */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Complete Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  placeholder="Enter your complete address"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-800 focus:outline-none focus:border-[#024a9d] focus:ring-2 focus:ring-blue-100 resize-y"
                />
              </div>

              {/* Select Your Profession Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Select Your Profession <span className="text-red-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((o) => !o)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left text-sm font-medium bg-white cursor-pointer transition-colors ${
                    dropdownOpen ? 'border-[#024a9d] ring-2 ring-blue-100' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className={profession ? 'text-slate-900 font-semibold' : 'text-slate-400'}>
                    {profession || 'Select Profession'}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {dropdownOpen && (
                  <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-30">
                    {AGENT_PROFESSIONS.map((item) => {
                      const IconComp = item.icon;
                      const isSelected = profession === item.label;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            setProfession(item.label);
                            setDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                            isSelected ? 'bg-blue-50 text-[#024a9d]' : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <IconComp className={`w-4 h-4 ${isSelected ? 'text-[#024a9d]' : 'text-slate-500'}`} />
                            <span>{item.label}</span>
                          </span>
                          {isSelected && <Check className="w-4 h-4 text-[#024a9d]" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Terms Checkbox */}
              <label className="flex items-start gap-2.5 text-xs text-slate-600 font-medium cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#024a9d] focus:ring-[#024a9d]"
                />
                <span>
                  I agree to the Zomocook Agent Partner{' '}
                  <Link href="/terms" className="text-[#024a9d] font-bold underline">
                    Terms &amp; Conditions
                  </Link>{' '}
                  and commission policy. <span className="text-red-500">*</span>
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-[#024a9d] hover:bg-[#00387a] text-white font-bold text-sm py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <span>{status === 'loading' ? 'Submitting...' : 'Submit Application'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
