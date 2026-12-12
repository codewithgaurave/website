'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export interface BookingSuccessData {
  serviceType: string;
  bookingId: string;
  receiptNo?: string;
  customerName?: string;
  customerMobile?: string;
  customerEmail?: string;
  bookingDateTime?: string;
  paymentStatus?: 'PAID' | 'PENDING' | 'FAILED' | string;
  paymentDateTime?: string;
  paymentMethod?: string;
  transactionId?: string;
  subtotal?: number | null;
  gstAmount?: number | null;
  discountAmount?: number | null;
  totalAmount?: number | null;
  serviceLocation?: string;
  serviceDate?: string;
  serviceTime?: string;
  requirements?: string;
  notes?: string;
}

interface BookingSuccessModalProps {
  isOpen: boolean;
  data: BookingSuccessData | null;
  onClose: () => void;
}

const zcEscape = (value: unknown) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] || ch)
  );

const zcHasValue = (value: unknown) =>
  value !== null && value !== undefined && String(value).trim() !== '';

const zcMoney = (value: unknown) => {
  if (!zcHasValue(value) || !Number.isFinite(Number(value))) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(Number(value));
};

const zcDateTime = (value: unknown) => {
  if (!zcHasValue(value)) return 'Not recorded';
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return zcEscape(value);
  return (
    new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(date) + ' IST'
  );
};

const zcDate = (value: unknown) => {
  if (!zcHasValue(value)) return '—';
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return zcEscape(value);
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(date);
};

function buildZomocookReceiptHtml(data: BookingSuccessData): string {
  const paid = String(data.paymentStatus || '').toUpperCase() === 'PAID';
  const statusText = paid
    ? 'PAYMENT RECEIVED'
    : String(data.paymentStatus || '').toUpperCase() === 'FAILED'
    ? 'PAYMENT FAILED'
    : 'PAYMENT PENDING / NOT COLLECTED';
  const statusClass = paid ? 'paid' : 'pending';
  const issueDate = zcDateTime(new Date().toISOString());
  const logoUrl =
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://zomocook.com') + '/logo.jpeg';

  const optionalRow = (label: string, value: unknown) =>
    zcHasValue(value)
      ? `<div class="row"><span>${zcEscape(label)}</span><strong>${zcEscape(value)}</strong></div>`
      : '';
  const amountRow = (label: string, value: unknown) =>
    zcHasValue(value)
      ? `<div class="row"><span>${zcEscape(label)}</span><strong>${zcMoney(value)}</strong></div>`
      : '';

  const showPaymentBlock =
    paid ||
    zcHasValue(data.paymentMethod) ||
    zcHasValue(data.transactionId) ||
    zcHasValue(data.paymentDateTime) ||
    zcHasValue(data.totalAmount);

  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Zomocook Service Booking Receipt - ${zcEscape(data.bookingId || '')}</title>
    <style>
      @page{size:A4;margin:14mm}*{box-sizing:border-box}body{margin:0;background:#eef2f7;color:#182941;font-family:Arial,Helvetica,sans-serif;padding:24px}.receipt{max-width:780px;margin:0 auto;background:#fff;border:1px solid #e2e9f2;border-radius:18px;overflow:hidden;box-shadow:0 12px 35px rgba(15,39,72,.10)}.top{background:linear-gradient(115deg,#08264d,#15549a);color:#fff;padding:27px 32px;display:flex;justify-content:space-between;gap:20px;align-items:center}.brand{display:flex;gap:13px;align-items:center}.logo{width:48px;height:48px;border-radius:13px;background:#ef2929;display:grid;place-items:center;font-size:25px;box-shadow:0 5px 13px #0003}.brandname{font-size:22px;font-weight:800;letter-spacing:.2px}.tagline{font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:#d2e2f6;margin-top:4px}.doc{text-align:right}.doc h1{font-size:17px;margin:0 0 6px;letter-spacing:.6px}.doc p{margin:0;color:#d9e8f8;font-size:11px;line-height:1.5}.body{padding:28px 32px}.statusline{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:20px}.status{display:inline-block;padding:8px 12px;border-radius:999px;font-size:10px;font-weight:800;letter-spacing:.5px}.status.paid{background:#e6f8ee;color:#07844c}.status.pending{background:#fff5df;color:#9a6600}.refbox{text-align:right;font-size:11px;color:#728197;line-height:1.6}.refbox strong{color:#123c70;font-size:13px}.intro{font-size:13px;color:#64748b;line-height:1.65;margin:0 0 22px}.section{border:1px solid #e5ebf3;border-radius:13px;padding:16px 18px;margin:13px 0}.section h2{font-size:13px;color:#0b2f61;margin:0 0 11px;text-transform:uppercase;letter-spacing:.5px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 24px}.field small{display:block;color:#8592a4;font-size:10px;text-transform:uppercase;letter-spacing:.4px;margin-bottom:4px}.field strong{font-size:12px;color:#20344e;line-height:1.5;overflow-wrap:anywhere}.row{display:flex;justify-content:space-between;gap:16px;padding:8px 0;border-bottom:1px solid #edf1f6;font-size:12px}.row:last-child{border:0}.row span{color:#64748b}.row strong{text-align:right;color:#20344e;overflow-wrap:anywhere}.row.total{border-top:1px solid #d9e2ee;margin-top:7px;padding-top:13px;font-size:15px}.row.total strong{color:#0b2f61;font-size:18px}.next{background:#effaf4;border:1px solid #d7f0e2;border-radius:13px;padding:17px 19px;margin-top:18px}.next h2{margin:0 0 9px;font-size:14px;color:#08794b}.next ol{margin:0;padding-left:19px;color:#456454;font-size:11px;line-height:1.8}.contact{background:#f5f8fc;border-radius:13px;padding:16px 18px;margin-top:16px}.contact h2{margin:0 0 10px;font-size:13px;color:#0b2f61}.contact p{font-size:11px;color:#53647b;line-height:1.7;margin:3px 0}.foot{border-top:1px solid #e5ebf3;margin-top:22px;padding-top:13px;display:flex;justify-content:space-between;gap:15px;color:#8592a4;font-size:9px;line-height:1.5}.foot strong{color:#4e6078}.note{font-size:9px;color:#8a96a6;line-height:1.55;margin-top:12px}.printbar{max-width:780px;margin:14px auto;display:flex;justify-content:center;gap:10px}.printbar button{border:0;border-radius:10px;padding:12px 18px;font-weight:700;cursor:pointer;background:#0b2f61;color:white}.printbar .secondary{background:white;color:#0b2f61;border:1px solid #cfdae8}
      @media(max-width:600px){body{padding:0;background:#fff}.receipt{border:0;border-radius:0;box-shadow:none}.top{padding:21px 18px}.brandname{font-size:19px}.doc h1{font-size:13px}.body{padding:20px 17px}.grid{grid-template-columns:1fr 1fr;gap:12px}.section{padding:14px}.statusline{align-items:flex-start}.foot{display:block}.printbar{padding:0 16px 20px}}
      @media print{body{padding:0;background:#fff}.receipt{border:0;border-radius:0;box-shadow:none;max-width:none}.top,.section,.next,.contact{break-inside:avoid}.printbar{display:none}.body{padding:20px 24px}.top{-webkit-print-color-adjust:exact;print-color-adjust:exact}.status{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
    </style></head><body>
    <article class="receipt">
      <header class="top"><div class="brand"><div class="logo" style="overflow:hidden;padding:0;background:#fff"><img src="${zcEscape(logoUrl)}" alt="ZomoCook" style="width:100%;height:100%;object-fit:cover;display:block" /></div><div><div class="brandname">ZomoCook</div><div class="tagline">Your Hospitality Partner</div></div></div><div class="doc"><h1>SERVICE BOOKING RECEIPT</h1><p>Issued: ${zcEscape(issueDate)}<br>Receipt No: ${zcEscape(data.receiptNo || data.bookingId || '—')}</p></div></header>
      <main class="body">
        <div class="statusline"><span class="status ${statusClass}">${zcEscape(statusText)}</span><div class="refbox">BOOKING REFERENCE<br><strong>${zcEscape(data.bookingId || '—')}</strong></div></div>
        <p class="intro">Thank you for choosing Zomocook. This document confirms the service booking request recorded in our system. Please retain it for your reference.</p>
        <section class="section"><h2>Customer Details</h2><div class="grid">
          <div class="field"><small>Customer Name</small><strong>${zcEscape(data.customerName || 'Not provided')}</strong></div>
          <div class="field"><small>Mobile Number</small><strong>${zcEscape(data.customerMobile || 'Not provided')}</strong></div>
          <div class="field"><small>Email Address</small><strong>${zcEscape(data.customerEmail || 'Not provided')}</strong></div>
          <div class="field"><small>Booking Date &amp; Time</small><strong>${zcEscape(zcDateTime(data.bookingDateTime || new Date().toISOString()))}</strong></div>
        </div></section>
        <section class="section"><h2>Service Details</h2>
          <div class="row"><span>Service Booked</span><strong>${zcEscape(data.serviceType || 'Staff Booking')}</strong></div>
          ${optionalRow('Service Location', data.serviceLocation)}
          ${optionalRow('Service Date', zcHasValue(data.serviceDate) ? zcDate(data.serviceDate) : '')}
          ${optionalRow('Service Time / Shift', data.serviceTime)}
          ${optionalRow('Positions / Requirements', data.requirements)}
          ${optionalRow('Additional Notes', data.notes)}
        </section>
        ${
          showPaymentBlock
            ? `<section class="section"><h2>Payment Details</h2>
          <div class="row"><span>Payment Status</span><strong>${zcEscape(statusText)}</strong></div>
          ${optionalRow(
            'Payment Date & Time',
            zcHasValue(data.paymentDateTime)
              ? zcDateTime(data.paymentDateTime)
              : paid
              ? 'Not supplied by payment system'
              : 'No payment recorded'
          )}
          ${optionalRow('Payment Method', data.paymentMethod)}
          ${optionalRow('Transaction / Payment ID', data.transactionId)}
          ${amountRow('Service Amount', data.subtotal)}
          ${amountRow('GST', data.gstAmount)}
          ${amountRow('Discount', zcHasValue(data.discountAmount) ? -Math.abs(Number(data.discountAmount)) : null)}
          ${amountRow('Total Amount', data.totalAmount)}
          ${
            paid && zcHasValue(data.totalAmount)
              ? `<div class="row total"><span>Total Paid</span><strong>${zcMoney(data.totalAmount)}</strong></div>`
              : ''
          }
        </section>`
            : `<section class="section"><h2>Payment Details</h2><div class="row"><span>Payment Status</span><strong>${zcEscape(statusText)}</strong></div><div class="row"><span>Payment Date &amp; Time</span><strong>No payment recorded at booking submission</strong></div><p class="note">Any applicable payment request or invoice will be shared separately by Zomocook.</p></section>`
        }
        <section class="next"><h2>Next Steps</h2><ol><li>Our team will review your booking request and contact you on the registered mobile number.</li><li>We will discuss staff availability, service details, schedule and any remaining formalities.</li><li>To track booking updates, download the Zomocook App and sign in using the same mobile number used during booking.</li></ol></section>
        <section class="contact"><h2>Company &amp; Customer Support</h2><p><strong>ZOMOCOOK – Your Own Cook (OPC) Private Limited</strong></p><p>Customer Care: +91 95198 08734</p><p>Email: support@zomocook.com</p><p>Website: https://zomocook.com/</p><p>Corporate Office: 2nd Floor, Janki Plaza, Jankipuram, Lucknow, Uttar Pradesh – 226021, India</p><p>GSTIN: 09AACCZ1931A1ZN &nbsp; | &nbsp; CIN: U56210UP2023OPC181997</p></section>
        <div class="foot"><span><strong>Zomocook</strong> · Your Hospitality Partner</span><span>Generated electronically · Please retain this receipt</span></div>
        <p class="note">This receipt confirms the booking/request details shown above. It is not a GST tax invoice unless a separate tax invoice is expressly issued. Payment status and payment details are displayed only as received from the payment/booking system.</p>
      </main>
    </article>
    <div class="printbar"><button onclick="window.print()">Print / Save as PDF</button><button class="secondary" onclick="window.close()">Close</button></div>
    </body></html>`;
}

export default function BookingSuccessModal({
  isOpen,
  data,
  onClose,
}: BookingSuccessModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !data) return null;

  const handleDownloadReceipt = () => {
    const html = buildZomocookReceiptHtml(data);
    const receiptWindow = window.open('', '_blank');
    if (receiptWindow) {
      receiptWindow.document.open();
      receiptWindow.document.write(html);
      receiptWindow.document.close();
      receiptWindow.focus();
      setTimeout(() => {
        try {
          receiptWindow.print();
        } catch {
          // ignore
        }
      }, 650);
      return;
    }
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeId = String(data.bookingId || 'booking').replace(/[^a-z0-9_-]/gi, '-');
    link.download = `zomocook-service-receipt-${safeId}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleWhatsApp = () => {
    const officialWhatsAppNumber = '919519808734';
    const lines = [
      'Hello Zomocook Team, I have submitted a booking request and would like to connect with your support team.',
      '',
      `Service: ${data.serviceType || 'Staff Booking'}`,
      `Booking Reference: ${data.bookingId || 'Submitted'}`,
      `Booking Date: ${zcDateTime(data.bookingDateTime || new Date().toISOString())}`,
      '',
      'Please help me with the booking status and next steps.',
      'Thank you.',
    ];
    const whatsappUrl = `https://wa.me/${officialWhatsAppNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <style jsx global>{`
        .zc-success-overlay {
          --zc-navy: #0b2f61;
          --zc-red: #ef2929;
          --zc-orange: #ff6336;
          --zc-green: #159b63;
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(6, 18, 37, 0.68);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(8px, 2.5vh, 20px) 16px;
          overflow: hidden;
          animation: zcFade 0.42s ease both;
        }
        .zc-success-modal {
          position: relative;
          flex: 0 0 auto;
          width: min(100%, 530px);
          max-height: calc(100dvh - clamp(16px, 5vh, 40px));
          background: #fff;
          border-radius: 25px;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.25);
          padding: 0;
          text-align: center;
          overflow-y: auto;
          overflow-x: hidden;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior: contain;
          animation: zcFullSlideUp 0.85s cubic-bezier(0.24, 0.78, 0.22, 1) both;
          will-change: transform, opacity;
        }
        .zc-success-hero {
          position: relative;
          isolation: isolate;
          padding: 26px 32px 20px;
          text-align: center;
          color: #fff;
          background: linear-gradient(125deg, #00170f 0%, #003421 36%, #075337 68%, #001b13 100%);
          background-size: 220% 220%;
          background-position: 0% 50%;
          overflow: hidden;
          border-radius: 25px 25px 0 0;
          animation: zcHeroGradient 9s ease-in-out infinite;
        }
        .zc-success-content {
          padding: 16px 32px 24px;
        }
        .zc-close {
          position: absolute;
          right: 16px;
          top: 15px;
          width: 36px;
          height: 36px;
          border: 0;
          border-radius: 50%;
          background: #fff;
          color: #064e3b;
          font-size: 22px;
          line-height: 1;
          cursor: pointer;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.12);
          z-index: 2;
          display: grid;
          place-items: center;
        }
        .zc-success-mark {
          width: 72px;
          height: 72px;
          margin: 2px auto 14px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #fff;
          color: #109b60;
          position: relative;
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.1);
        }
        .zc-success-mark svg {
          width: 38px;
          height: 38px;
          overflow: visible;
        }
        .zc-success-mark svg path {
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          animation: zcCheckLoop 3.6s ease-in-out infinite;
          transform-origin: center;
        }
        .zc-success-hero h2 {
          font-size: clamp(21px, 4.5vw, 27px);
          font-weight: 800;
          line-height: 1.25;
          color: #fff;
          margin: 0 0 8px;
          text-shadow: 0 1px 1px rgba(0, 0, 0, 0.06);
        }
        .zc-success-lead {
          font-size: 14px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.93);
          margin: 0 auto 16px;
          max-width: 420px;
        }
        .zc-success-hero .zc-booking-summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          text-align: left;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 14px;
          padding: 12px 15px;
          margin: 0;
        }
        .zc-success-hero .zc-summary-label {
          font-size: 10.5px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          font-weight: 800;
          color: rgba(255, 255, 255, 0.78);
          margin-bottom: 4px;
        }
        .zc-success-hero .zc-summary-value {
          font-size: 14px;
          font-weight: 800;
          color: #fff;
          overflow-wrap: anywhere;
        }
        .zc-success-hero .zc-ref {
          font-size: 12px;
          color: #fff;
          text-align: right;
          white-space: nowrap;
        }
        .zc-next {
          background: #f0faf5;
          border: 1px solid #d5f0e1;
          border-radius: 14px;
          padding: 14px 16px;
          text-align: left;
          margin-bottom: 16px;
        }
        .zc-next h3 {
          font-size: 13.5px;
          font-weight: 800;
          color: #08794b;
          margin: 0 0 8px;
        }
        .zc-next-row {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          color: #426352;
          font-size: 12.5px;
          line-height: 1.5;
          margin: 6px 0;
        }
        .zc-next-row svg {
          flex: 0 0 17px;
          width: 17px;
          height: 17px;
          margin-top: 1px;
          color: var(--zc-green);
        }
        .zc-app-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          width: 100%;
          min-height: 50px;
          padding: 12px 18px;
          border-radius: 13px;
          background: linear-gradient(100deg, var(--zc-red), var(--zc-orange));
          color: #fff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 800;
          box-shadow: 0 9px 20px rgba(239, 41, 41, 0.2);
          transition: 0.2s;
        }
        .zc-app-cta:hover {
          transform: translateY(-2px);
          filter: brightness(0.98);
        }
        .zc-app-cta svg {
          width: 20px;
          height: 20px;
          flex: 0 0 auto;
        }
        .zc-app-note {
          font-size: 11px;
          color: #78889b;
          line-height: 1.5;
          margin: 8px 0 0;
        }
        .zc-share-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 12px;
        }
        .zc-action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 46px;
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid #dce5f0;
          background: #fff;
          color: var(--zc-navy);
          font-size: 12.5px;
          font-weight: 800;
          text-decoration: none;
          cursor: pointer;
          transition: 0.2s;
        }
        .zc-action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 7px 16px rgba(11, 47, 97, 0.09);
        }
        .zc-action-btn svg {
          width: 18px;
          height: 18px;
          flex: 0 0 auto;
        }
        .zc-whatsapp-btn {
          background: #eaf8ef;
          border-color: #cbeed7;
          color: #087443;
        }
        .zc-whatsapp-btn:hover {
          background: #ddf4e5;
        }
        .zc-download-btn:hover {
          background: #f4f8fd;
        }
        .zc-secondary-actions {
          display: flex;
          justify-content: center;
          margin-top: 10px;
        }
        .zc-continue {
          border: 0;
          background: transparent;
          color: #315c91;
          font-size: 13px;
          font-weight: 800;
          padding: 8px 14px;
          cursor: pointer;
        }
        .zc-privacy {
          font-size: 10px;
          color: #9aa6b5;
          margin-top: 10px;
          line-height: 1.5;
        }
        @keyframes zcFade {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes zcFullSlideUp {
          from {
            opacity: 0.35;
            transform: translate3d(0, 105%, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes zcHeroGradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        @keyframes zcCheckLoop {
          0% {
            stroke-dashoffset: 100;
            opacity: 0.35;
          }
          28% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          74% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          96% {
            stroke-dashoffset: 100;
            opacity: 0.35;
          }
          100% {
            stroke-dashoffset: 100;
            opacity: 0.35;
          }
        }
        @media (max-width: 560px) {
          .zc-success-overlay {
            padding: max(8px, env(safe-area-inset-top)) 0 0;
            align-items: flex-end;
            justify-content: center;
          }
          .zc-success-modal {
            width: 100%;
            max-width: 530px;
            margin: 0 auto;
            max-height: calc(100dvh - max(8px, env(safe-area-inset-top)));
            border-radius: 21px 21px 0 0;
            scrollbar-width: none;
          }
          .zc-success-modal::-webkit-scrollbar {
            display: none;
          }
          .zc-success-hero {
            padding: 21px 16px 15px;
            border-radius: 21px 21px 0 0;
          }
          .zc-success-content {
            padding: 14px 16px max(16px, env(safe-area-inset-bottom));
          }
          .zc-close {
            right: 11px;
            top: 11px;
            width: 32px;
            height: 32px;
          }
          .zc-success-mark {
            width: 54px;
            height: 54px;
            margin: 0 auto 10px;
          }
          .zc-success-mark svg {
            width: 28px;
            height: 28px;
          }
          .zc-success-hero h2 {
            font-size: 20px;
            line-height: 1.2;
            margin: 0 30px 6px;
          }
          .zc-success-lead {
            font-size: 12.5px;
            line-height: 1.5;
            margin: 0 auto 12px;
          }
          .zc-success-hero .zc-booking-summary {
            padding: 10px 11px;
            gap: 8px;
          }
          .zc-success-hero .zc-summary-label {
            font-size: 9px;
            margin-bottom: 3px;
          }
          .zc-success-hero .zc-summary-value {
            font-size: 12px;
          }
          .zc-success-hero .zc-ref {
            font-size: 10px;
            white-space: normal;
          }
          .zc-next {
            padding: 11px;
            margin-bottom: 12px;
          }
          .zc-next h3 {
            font-size: 12.5px;
            margin-bottom: 6px;
          }
          .zc-next-row {
            font-size: 11px;
            line-height: 1.45;
            margin: 5px 0;
            gap: 8px;
          }
          .zc-next-row svg {
            flex-basis: 15px;
            width: 15px;
            height: 15px;
          }
          .zc-app-cta {
            min-height: 46px;
            padding: 11px 12px;
            font-size: 13px;
            line-height: 1.35;
          }
          .zc-app-note {
            font-size: 10px;
            line-height: 1.4;
            margin-top: 7px;
          }
          .zc-share-actions {
            gap: 8px;
            margin-top: 10px;
          }
          .zc-action-btn {
            min-height: 42px;
            padding: 9px 8px;
            font-size: 11px;
            gap: 6px;
          }
          .zc-action-btn svg {
            width: 16px;
            height: 16px;
          }
          .zc-secondary-actions {
            margin-top: 6px;
          }
          .zc-continue {
            padding: 7px 12px;
          }
          .zc-privacy {
            font-size: 9px;
            margin-top: 8px;
            line-height: 1.4;
          }
        }
      `}</style>

      <div
        className="zc-success-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="zcSuccessTitle"
        aria-describedby="zcSuccessDesc"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <section className="zc-success-modal">
          <div className="zc-success-hero">
            <button
              className="zc-close"
              type="button"
              aria-label="Close confirmation"
              onClick={onClose}
            >
              &times;
            </button>
            <div className="zc-success-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  pathLength={100}
                  d="m5 12.5 4.3 4.2L19.5 6.8"
                  stroke="currentColor"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 id="zcSuccessTitle">Your booking request is submitted!</h2>
            <p className="zc-success-lead" id="zcSuccessDesc">
              Thank you for choosing Zomocook. We have received your request. Our team will contact
              you soon to discuss availability and the next steps.
            </p>
            <div className="zc-booking-summary">
              <div>
                <div className="zc-summary-label">Service requested</div>
                <div className="zc-summary-value">{data.serviceType || 'Staff Booking'}</div>
              </div>
              <div className="zc-ref">
                <div className="zc-summary-label">Reference ID</div>
                <strong>{data.bookingId || 'Submitted'}</strong>
              </div>
            </div>
          </div>

          <div className="zc-success-content">
            <div className="zc-next">
              <h3>What happens next?</h3>
              <div className="zc-next-row">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="m4 10 4 4 8-8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>
                  Our team will review your requirement and contact you on your registered mobile
                  number.
                </span>
              </div>
              <div className="zc-next-row">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="m4 10 4 4 8-8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>
                  We will guide you about availability, candidate profiles, booking details and the
                  next steps.
                </span>
              </div>
              <div className="zc-next-row">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="m4 10 4 4 8-8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>
                  Download the Zomocook App and sign in with the same mobile number to track your
                  booking status.
                </span>
              </div>
            </div>

            <Link
              className="zc-app-cta"
              href="/download-zomocook-app"
              onClick={onClose}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Download Zomocook App &amp; Track Booking
            </Link>
            <p className="zc-app-note">
              Use the same mobile number provided during booking to view your booking updates in the
              app.
            </p>

            <div className="zc-share-actions" aria-label="Booking actions">
              <button
                className="zc-action-btn zc-download-btn"
                type="button"
                onClick={handleDownloadReceipt}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Download Receipt
              </button>
              <button
                className="zc-action-btn zc-whatsapp-btn"
                type="button"
                onClick={handleWhatsApp}
                aria-label="Contact official Zomocook WhatsApp support"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.78 11.78 0 0 0 12.13 0C5.6 0 .29 5.3.29 11.83c0 2.09.55 4.13 1.59 5.93L.18 24l6.39-1.67a11.82 11.82 0 0 0 5.56 1.41h.01c6.52 0 11.83-5.31 11.83-11.84 0-3.16-1.23-6.13-3.45-8.42ZM12.14 21.7h-.01a9.8 9.8 0 0 1-4.99-1.36l-.36-.21-3.79.99 1.01-3.69-.24-.38a9.77 9.77 0 0 1-1.5-5.22c0-5.42 4.42-9.83 9.85-9.83a9.77 9.77 0 0 1 6.97 2.89 9.77 9.77 0 0 1 2.88 6.98c0 5.42-4.42 9.83-9.82 9.83Zm5.4-7.37c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.08-.3-.15-1.27-.47-2.42-1.5-.89-.79-1.5-1.77-1.68-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.64-.93-2.24-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.12 3.24 5.14 4.55.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
                </svg>
                Chat with Zomocook
              </button>
            </div>

            <div className="zc-secondary-actions">
              <button className="zc-continue" type="button" onClick={onClose}>
                Continue Browsing
              </button>
            </div>

            <div className="zc-privacy">
              Official Zomocook WhatsApp Support: +91 95198 08734 · support@zomocook.com
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
