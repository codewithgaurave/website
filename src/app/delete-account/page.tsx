"use client";

import React, { useState } from 'react';
import Swal from 'sweetalert2';
import {
  Trash2,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Lock,
  UserCheck,
  Clock
} from 'lucide-react';
import OtpPhoneField from '@/components/forms/OtpPhoneField';

const FAQS = [
  {
    q: 'How long does account deletion take?',
    a: 'Once your request is verified by our support team, your account and personal profile data are permanently deleted within 7 business days.'
  },
  {
    q: 'Will my active bookings or pending payouts be affected?',
    a: 'If you have an active hiring request, replacement window, or pending settlement, our team will contact you to settle or close it before completing deletion.'
  },
  {
    q: 'What data is retained for legal compliance?',
    a: 'Payment invoices, GST records, and fraud-prevention logs required under Indian law are retained securely in non-public archives for the statutory period.'
  },
  {
    q: 'Can I re-register with ZomoCook later?',
    a: 'Yes, you may create a fresh account in the future using a valid mobile number, though your previous history and reviews cannot be restored.'
  }
];

export default function DeleteAccountPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [email, setEmail] = useState('');
  const [accountType, setAccountType] = useState('Customer / Employer');
  const [reason, setReason] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone.trim())) {
      setStatus('error');
      setErrorMsg('Please enter your Full Name and valid 10-digit Mobile Number.');
      return;
    }
    if (!phoneVerified) {
      setStatus('error');
      setErrorMsg('Please verify your mobile number via OTP to submit an account deletion request.');
      return;
    }
    if (!confirmed) {
      setStatus('error');
      setErrorMsg('Please confirm that you understand account deletion is permanent.');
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
          email: email.trim(),
          queryCategory: 'Account Deletion',
          notes: `Account Type: ${accountType}${reason.trim() ? ` | Reason: ${reason.trim()}` : ''}`,
          sourceType: `Account Deletion Request (${accountType})`,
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
        setEmail('');
        setReason('');
        setConfirmed(false);
        Swal.fire({
          icon: 'success',
          title: 'Account Deletion Request Received!',
          text: `Thank you ${submittedName}. Our support team will verify and process your request within 7 business days.`,
          confirmButtonColor: '#2563eb'
        });
      } else {
        setStatus('error');
        setErrorMsg(data.message || 'Could not submit request.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#172b4d]">
      {/* HERO */}
      <section className="pt-[145px] pb-14 lg:pt-[155px] lg:pb-16 bg-gradient-to-br from-[#082d61] via-[#062e66] to-[#03152f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-red-200 text-[11px] font-extrabold tracking-widest uppercase mb-4">
              <Lock className="w-3.5 h-3.5 text-[#ffd85c]" />
              Your Privacy Matters
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3">
              Request Account Deletion
            </h1>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              Submit a verified request to permanently delete your ZomoCook account and associated personal profile data from our platform.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Info & Steps */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              <h2 className="text-lg font-black text-slate-900 mb-3 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-600" />
                What Happens After Account Deletion?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                Once verified, we permanently remove your personal profile, saved preferences, and login access.
              </p>
              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-red-50/70 border border-red-100">
                  <strong className="text-red-800 block mb-1">What will be deleted?</strong>
                  <p className="text-slate-600">
                    Your name, phone number, email address, saved addresses, candidate/customer profile, and active job alerts.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-100">
                  <strong className="text-amber-900 block mb-1">Important information</strong>
                  <p className="text-slate-600">
                    This action is irreversible. Statutory tax/invoice records (if applicable) are retained securely only as required by law.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              <h3 className="text-base font-black text-slate-900 mb-4">How Account Deletion Works</h3>
              <div className="space-y-4">
                {[
                  { icon: UserCheck, title: '1. Submit your request', desc: 'Verify your registered mobile number via OTP and submit the deletion form.' },
                  { icon: Clock, title: '2. Verification by our team', desc: 'Our privacy team checks for any active bookings or pending settlements.' },
                  { icon: CheckCircle2, title: '3. Deletion confirmation', desc: 'Your account is permanently deleted within 7 business days and confirmed via SMS/Email.' }
                ].map((st) => {
                  const IconComp = st.icon;
                  return (
                    <div key={st.title} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#024a9d] flex items-center justify-center shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <strong className="text-xs sm:text-sm font-extrabold text-slate-900 block">{st.title}</strong>
                        <p className="text-xs text-slate-500">{st.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h2 className="text-xl font-black text-slate-900 mb-1 flex items-center gap-2">
                <Trash2 className="w-5 h-5 text-red-600" />
                Account Deletion Form
              </h2>
              <p className="text-xs text-slate-500 mb-6">
                Enter your registered details below. Requests are synced directly to our support team.
              </p>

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
                    Your account deletion request has been submitted. Our team will process it within 7 business days.
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4 items-start">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your registered name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#024a9d]"
                    />
                  </div>

                  <OtpPhoneField
                    phone={phone}
                    onPhoneChange={setPhone}
                    verified={phoneVerified}
                    onVerifiedChange={setPhoneVerified}
                    label="Registered Mobile Number"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address (Optional)</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#024a9d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Account Type *</label>
                    <select
                      value={accountType}
                      onChange={(e) => setAccountType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#024a9d]"
                    >
                      <option>Customer / Employer</option>
                      <option>Chef / Hospitality Staff</option>
                      <option>Agent / Partner</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Reason for Deletion (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Tell us why you want to delete your account..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#024a9d]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-red-600"
                  />
                  <span>
                    I understand that deleting my ZomoCook account is permanent and my profile, history, and saved data cannot be recovered.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-black shadow-lg cursor-pointer disabled:opacity-60"
                >
                  {status === 'loading' ? 'Submitting Request...' : 'Submit Account Deletion Request'}
                </button>
              </form>
            </div>

            {/* FAQs */}
            <div className="mt-8 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
              <h3 className="text-base font-black text-slate-900 mb-4">Frequently Asked Questions</h3>
              <div className="space-y-2.5">
                {FAQS.map((f, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-3.5 text-left text-xs sm:text-sm font-bold text-slate-900 bg-slate-50/70 cursor-pointer"
                    >
                      <span>{f.q}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === idx && (
                      <div className="p-3.5 text-xs text-slate-600 bg-white border-t border-slate-100">
                        {f.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
