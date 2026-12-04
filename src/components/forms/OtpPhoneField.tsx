"use client";
import React, { useState, useRef } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import Swal from 'sweetalert2';
import { getApiBaseUrl } from '@/lib/apiConfig';

interface OtpPhoneFieldProps {
  phone: string;
  onPhoneChange: (val: string) => void;
  verified: boolean;
  onVerifiedChange: (val: boolean) => void;
  label?: string;
}

export default function OtpPhoneField({
  phone,
  onPhoneChange,
  verified,
  onVerifiedChange,
  label = 'Mobile Number'
}: OtpPhoneFieldProps) {
  const [otpSent, setOtpSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleSendOtp = async () => {
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid Number',
        text: 'Please enter a valid 10-digit Indian mobile number.',
        confirmButtonColor: '#024a9d'
      });
      return;
    }

    setIsSending(true);
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/users/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone })
      });
      const data = await res.json();
      if (data.success) {
        setOtpSent(true);
        setOtpDigits(['', '', '', '', '', '']);
        Swal.fire({
          icon: 'success',
          title: 'OTP Sent!',
          html: `<p>A verification OTP has been sent to <b>+91 ${cleanPhone}</b>.</p>${
            data.otp ? `<p class="mt-2 text-xs font-mono bg-slate-100 p-2 rounded">Test OTP: <b>${data.otp}</b></p>` : ''
          }`,
          confirmButtonColor: '#024a9d'
        });
        setTimeout(() => inputsRef.current[0]?.focus(), 200);
      } else {
        Swal.fire('Error', data.message || 'Failed to send OTP', 'error');
      }
    } catch {
      Swal.fire('Network Error', 'Could not send OTP. Please try again.', 'error');
    } finally {
      setIsSending(false);
    }
  };

  const verifyCode = async (code: string) => {
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    if (code.length < 4) return;
    setIsVerifying(true);
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/users/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, otp: code })
      });
      const data = await res.json();
      if (data.success) {
        onVerifiedChange(true);
      } else {
        Swal.fire('Invalid OTP', data.message || 'OTP did not match. Please try again.', 'error');
      }
    } catch {
      Swal.fire('Error', 'Verification failed. Please try again.', 'error');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleDigitChange = (idx: number, val: string) => {
    const digit = val.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[idx] = digit;
    setOtpDigits(next);

    if (digit && idx < 5) {
      inputsRef.current[idx + 1]?.focus();
    }
    const joined = next.join('');
    if (joined.length === 6) {
      verifyCode(joined);
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length > 0) {
      e.preventDefault();
      const next = ['', '', '', '', '', ''];
      pasted.split('').forEach((ch, i) => {
        if (i < 6) next[i] = ch;
      });
      setOtpDigits(next);
      if (pasted.length === 6) verifyCode(pasted);
    }
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1.5">
          {label} <span className="text-red-500">*</span>
        </label>
        <div className="flex items-stretch gap-2">
          <div className="flex items-center flex-1 rounded-xl border border-slate-200 bg-white overflow-hidden focus-within:border-[#024a9d] focus-within:ring-2 focus-within:ring-blue-100">
            <span className="px-3 py-2.5 text-sm font-bold text-slate-700 bg-slate-50 border-r border-slate-200">
              +91
            </span>
            <input
              type="tel"
              maxLength={10}
              disabled={verified}
              value={phone}
              onChange={(e) => {
                onPhoneChange(e.target.value.replace(/\D/g, '').slice(0, 10));
                if (verified) onVerifiedChange(false);
              }}
              placeholder="Enter 10-digit mobile number"
              className="w-full px-3 py-2.5 text-sm font-medium text-slate-800 bg-transparent focus:outline-none disabled:bg-slate-50"
            />
          </div>
          {!verified && (
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={isSending}
              className="px-4 py-2.5 rounded-xl bg-[#024a9d] hover:bg-[#01397d] text-white text-xs font-extrabold whitespace-nowrap flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              {isSending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{otpSent ? 'Resend' : 'Send OTP'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Enter OTP 6-digit boxes */}
      {(otpSent || verified) && (
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Enter OTP <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              {otpDigits.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => { inputsRef.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  disabled={verified || isVerifying}
                  value={d}
                  onChange={(e) => handleDigitChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  onPaste={handlePaste}
                  className="w-9 h-10 text-center text-sm font-extrabold text-slate-900 rounded-lg border border-slate-200 bg-white focus:border-[#024a9d] focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
                />
              ))}
            </div>

            {verified ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Mobile Verified
              </span>
            ) : (
              <button
                type="button"
                onClick={() => verifyCode(otpDigits.join(''))}
                disabled={isVerifying || otpDigits.join('').length < 4}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
              >
                {isVerifying ? 'Verifying...' : 'Verify'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
