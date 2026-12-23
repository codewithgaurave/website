'use client';

import React, { useState } from 'react';
import { X, Smartphone, ArrowRight, CheckCircle2, User, Building2 } from 'lucide-react';
import Swal from 'sweetalert2';
import { getApiBaseUrl } from '@/lib/apiConfig';

interface CustomerLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (userData: Record<string, unknown>, token: string) => void;
}

export default function CustomerLoginModal({ isOpen, onClose, onSuccess }: CustomerLoginModalProps) {
  const [accountType, setAccountType] = useState<'individual' | 'horeca'>('individual');
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const API_BASE = getApiBaseUrl();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = mobile.replace(/\D/g, '').slice(-10);
    if (cleaned.length !== 10) {
      Swal.fire({ icon: 'warning', title: 'Invalid Mobile', text: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    if (isSignUp && !fullName.trim()) {
      Swal.fire({ icon: 'warning', title: 'Name Required', text: 'Please enter your full name to sign up.' });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: cleaned,
          role: 'Customer',
          accountType,
          source: 'web',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.message || 'Could not send OTP.');
      }
      setOtpSent(true);
    } catch (err: unknown) {
      Swal.fire({
        icon: 'error',
        title: 'OTP Failed',
        text: err instanceof Error ? err.message : 'Could not send OTP. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = mobile.replace(/\D/g, '').slice(-10);
    if (otp.trim().length < 4) {
      Swal.fire({ icon: 'warning', title: 'Invalid OTP', text: 'Please enter the 6-digit OTP sent to your mobile.' });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: cleaned,
          otp: otp.trim(),
          name: fullName.trim() || undefined,
          accountType,
          source: 'web',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.token) {
        throw new Error(data.message || 'OTP verification failed.');
      }

      if (typeof window !== 'undefined') {
        localStorage.setItem('zomocook_token', data.token);
        localStorage.setItem('userToken', data.token);
        localStorage.setItem('zomocook_user', JSON.stringify(data.user || { phone: cleaned, name: fullName.trim() || 'Customer' }));
        window.dispatchEvent(new Event('zomocook-auth-change'));
      }

      if (onSuccess) {
        onSuccess(data.user || { phone: cleaned, name: fullName.trim() }, data.token);
      }
      onClose();
    } catch (err: unknown) {
      Swal.fire({
        icon: 'error',
        title: 'Verification Failed',
        text: err instanceof Error ? err.message : 'Invalid or expired OTP.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-[#071a32]/70 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full max-w-[780px] bg-white rounded-[24px] shadow-[0_28px_80px_rgba(7,26,50,0.35)] overflow-hidden grid md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute right-4 top-4 z-10 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Column: Account Type & Value Props */}
        <div className="bg-gradient-to-br from-[#f8faff] via-[#f1f6ff] to-[#fdf2f4] p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <img src="/logo.jpeg" alt="Zomocook" className="w-10 h-10 rounded-xl object-contain bg-white shadow-sm" />
              <div>
                <div className="font-black text-[#071d38] text-lg leading-none">Zomocook<sup className="text-[10px]">®</sup></div>
                <div className="text-[11px] text-slate-500 font-medium mt-0.5">Your Hospitality Staffing Partner</div>
              </div>
            </div>

            <h3 className="text-xl font-black text-[#071d38] mb-1">Login to Your Account</h3>
            <p className="text-xs text-slate-500 mb-4">Choose your account type to continue</p>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setAccountType('individual')}
                className={`w-full text-left p-3.5 rounded-2xl border-2 flex items-center gap-3 transition cursor-pointer ${
                  accountType === 'individual'
                    ? 'border-[#2467d8] bg-white shadow-sm'
                    : 'border-slate-200 bg-white/60 hover:bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-[#e8f0ff] text-[#2467d8] flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[13px] text-[#071d38]">Individual Customer</div>
                  <div className="text-[11px] text-slate-500 leading-snug">For Home Cook, Daily Cook &amp; Chef on Demand Bookings</div>
                </div>
                <span className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${accountType === 'individual' ? 'border-[#2467d8]' : 'border-slate-300'}`}>
                  {accountType === 'individual' && <span className="w-2 h-2 rounded-full bg-[#2467d8]" />}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setAccountType('horeca')}
                className={`w-full text-left p-3.5 rounded-2xl border-2 flex items-center gap-3 transition cursor-pointer ${
                  accountType === 'horeca'
                    ? 'border-[#2467d8] bg-white shadow-sm'
                    : 'border-slate-200 bg-white/60 hover:bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-[#eef2f7] text-[#071d38] flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[13px] text-[#071d38]">HoReCa / Business Owner</div>
                  <div className="text-[11px] text-slate-500 leading-snug">For Hotels, Restaurants, Cafés, Catering &amp; Commercial Staffing</div>
                </div>
                <span className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${accountType === 'horeca' ? 'border-[#2467d8]' : 'border-slate-300'}`}>
                  {accountType === 'horeca' && <span className="w-2 h-2 rounded-full bg-[#2467d8]" />}
                </span>
              </button>
            </div>
          </div>

          <div className="hidden md:grid grid-cols-[100px_1fr] items-end gap-3 mt-6 pt-3">
            <img
              src="/images/chef-kit/chef-kit-1.png"
              alt="Zomocook Chefs"
              className="w-24 h-24 rounded-xl object-cover border border-white shadow"
            />
            <ul className="space-y-1.5 text-[11px] font-semibold text-slate-700">
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Verified &amp; Trained Professionals</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Home, Commercial &amp; Event Staffing</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Quick &amp; Reliable Hiring</li>
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Pan India Service</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Mobile OTP Form */}
        <div className="p-6 sm:p-9 flex flex-col justify-center bg-white">
          <h3 className="text-2xl font-black text-[#071d38] mb-1">
            {otpSent ? 'Verify Mobile OTP' : isSignUp ? 'Create Your Account' : 'Login with Mobile OTP'}
          </h3>
          <p className="text-xs text-slate-500 mb-6">
            {otpSent
              ? `We have sent a 6-digit OTP to +91 ${mobile.slice(0, 3)}*****${mobile.slice(-2)}`
              : 'Enter your mobile number to get a one-time password (OTP)'}
          </p>

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#2467d8]"
                  />
                </div>
              )}

              <div>
                <div className="relative">
                  <Smartphone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter Mobile Number"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm font-medium outline-none focus:border-[#2467d8]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#d62423] hover:bg-[#b81d1c] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-60"
              >
                <span>{loading ? 'Sending OTP...' : 'Send OTP'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-xs text-slate-500 pt-2">
                {isSignUp ? 'Already have an account? ' : 'New to Zomocook? '}
                <button
                  type="button"
                  onClick={() => setIsSignUp((p) => !p)}
                  className="text-[#2467d8] font-bold hover:underline cursor-pointer"
                >
                  {isSignUp ? 'Login' : 'Sign Up'}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Enter 6-Digit OTP *</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  autoFocus
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="• • • • • •"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-center text-lg tracking-[0.4em] font-black outline-none focus:border-[#2467d8]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#066e46] hover:bg-[#055838] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-60"
              >
                <span>{loading ? 'Verifying...' : 'Verify & Open Dashboard'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setOtp('');
                  }}
                  className="text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
                >
                  ← Change Mobile
                </button>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={loading}
                  className="text-[#2467d8] font-bold hover:underline cursor-pointer"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
