"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { RefreshCw, ChevronDown, HelpCircle } from 'lucide-react';

const TOC = [
  { id: 'sec-1', label: '1. Which services does this policy cover?' },
  { id: 'sec-2', label: '2. Permanent staffing & domestic cooks' },
  { id: 'sec-3', label: '3. When may a refund be considered?' },
  { id: 'sec-4', label: '4. Non-refundable service charges' },
  { id: 'sec-5', label: '5. Registration fee' },
  { id: 'sec-6', label: '6. Chef on Demand & daily bookings' },
  { id: 'sec-7', label: '7. Service hold for delayed opening' },
  { id: 'sec-8', label: '8. Replacement support' },
  { id: 'sec-9', label: '9. Customer responsibilities' },
  { id: 'sec-10', label: '10. General terms & law' }
];

const FAQS = [
  { q: 'Is the registration / processing fee refundable?', a: 'Registration or hiring processing fees cover initial candidate screening, verification, and requirement setup, and are non-refundable once candidate sourcing begins.' },
  { q: 'What if I cancel my Chef on Demand / Party Chef booking?', a: 'Cancellations made 48+ hours before the event qualify for partial/full credit or refund per booking terms; last-minute cancellations within 24 hours attract a retention fee to compensate the assigned chef.' },
  { q: 'Can I put my commercial staffing plan on hold if my outlet opening is delayed?', a: 'Yes, you can request a one-time service hold by informing our support team in advance so your hiring validity is preserved.' }
];

export default function CancellationRefundPolicyPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#172b4d]">
      {/* HERO */}
      <section className="pt-[145px] pb-12 lg:pt-[155px] lg:pb-14 bg-gradient-to-br from-[#082d61] via-[#062e66] to-[#03152f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 text-[11px] font-extrabold tracking-widest uppercase mb-4">
            <RefreshCw className="w-3.5 h-3.5 text-[#ffd85c]" />
            ZomoCook Policies
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3">
            Cancellation &amp; Refund Policy
          </h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl">
            Clear guidelines covering permanent staffing, domestic home cook hiring, Chef on Demand, and daily basis bookings.
          </p>
        </div>
      </section>

      {/* BODY */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* TOC */}
          <aside className="lg:col-span-4 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs lg:sticky lg:top-28">
            <h2 className="text-sm font-black text-slate-900 mb-3 pb-2 border-b border-slate-100">On this page</h2>
            <nav className="space-y-1.5">
              {TOC.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block text-xs font-semibold text-slate-600 hover:text-[#0d4388] py-1"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
              <h3 className="text-sm font-black text-[#082d61] mb-1">Understand the two booking types</h3>
              <p className="text-xs sm:text-sm text-slate-700">
                <strong>1. Permanent / Monthly Staffing:</strong> Domestic Home Cooks &amp; Commercial Hotel/Restaurant Staff hired on monthly plans.
                <br />
                <strong>2. Temporary / Event Bookings:</strong> Chef on Demand for parties &amp; Daily Basis urgent staff.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <section id="sec-1">
                <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">1. Which services does this policy cover?</h2>
                <p>This policy applies to all bookings, service packages, registration fees, and recruitment engagements made through ZomoCook (website, mobile app, or official support channels).</p>
              </section>

              <section id="sec-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">2. Cancellation &amp; refunds for permanent staffing and domestic home cooks</h2>
                <p>Permanent staffing involves candidate sourcing, verification, interview coordination, and trial arrangements. Once candidate profiles are shared or trials are arranged, ZomoCook prioritizes replacement support over cash refunds.</p>
              </section>

              <section id="sec-3">
                <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">3. When may a refund be considered?</h2>
                <p>A partial or full refund may be considered only if ZomoCook is unable to provide any eligible candidate profile within the committed service SLA and no trial or joining has occurred.</p>
              </section>

              <section id="sec-4">
                <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">4. When is the permanent staffing service charge non-refundable?</h2>
                <p>Service charges are non-refundable once a candidate has joined duty, after a trial has been completed and approved, or if the client cancels after declining multiple matching verified profiles without valid cause.</p>
              </section>

              <section id="sec-5">
                <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">5. Registration fee</h2>
                <p>The one-time registration / hiring processing fee covers verification, onboarding, and requirement activation and is non-refundable once processing begins.</p>
              </section>

              <section id="sec-6">
                <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">6. Cancellation &amp; refund policy for Chef on Demand, daily cook and event bookings</h2>
                <p><strong>Booking and payment:</strong> Temporary bookings require advance confirmation. <strong>Refund based on cancellation time:</strong> Cancellations 48+ hours prior receive 80% refund or 100% reschedule credit; 24–48 hours prior receive 50% credit; under 24 hours are non-refundable due to chef slot reservation. <strong>Changes to a temporary booking:</strong> Date or menu changes must be requested at least 24 hours before service time.</p>
              </section>

              <section id="sec-7">
                <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">7. Service hold for a delayed outlet opening or future hiring</h2>
                <p>Commercial clients whose restaurant or hotel launch is delayed may request a service hold for up to 60 days by notifying their ZomoCook coordinator in writing.</p>
              </section>

              <section id="sec-8">
                <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">8. Replacement support instead of a refund</h2>
                <p>If a placed cook or staff member leaves during your active plan validity, ZomoCook provides replacement profiles. Replacement timelines may vary slightly for highly specialized roles or remote locations.</p>
              </section>

              <section id="sec-9">
                <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">9. Customer responsibilities and changes to requirements</h2>
                <p>Clients must provide accurate job location, salary range, duty hours, and safe working conditions. Major changes to scope after booking may require revised package terms.</p>
              </section>

              <section id="sec-10">
                <h2 className="text-base sm:text-lg font-black text-slate-900 mb-2">10. General terms and applicable law</h2>
                <p>All approved refunds are processed to the original payment method within 7–10 business days. Disputes are governed by Indian law under the jurisdiction of Lucknow, Uttar Pradesh.</p>
              </section>
            </div>

            {/* FAQs */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200">
              <h3 className="text-base font-black text-slate-900 mb-4 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#0d4388]" /> Frequently Asked Questions
              </h3>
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
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">Need help with a refund or replacement?</span>
                <Link href="/contact" className="font-extrabold text-[#0d4388] underline">Contact Support →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
