"use client";

import React from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';

const TOC = [
  { id: 'company', label: 'Company Details' },
  { id: 'scope', label: 'Acceptance & Scope' },
  { id: 'definitions', label: 'Definitions' },
  { id: 'services', label: 'Services Provided by Zomocook' },
  { id: 'booking', label: 'Requirements & Confirmation' },
  { id: 'client-resp', label: 'Client Responsibilities' },
  { id: 'chef-resp', label: 'Chef & Professional Responsibilities' },
  { id: 'safety', label: 'Safety, Hygiene & Allergies' },
  { id: 'law', label: 'Liability & Governing Law' }
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#172b4d]">
      <section className="pt-[145px] pb-12 lg:pt-[155px] lg:pb-14 bg-gradient-to-br from-[#082d61] via-[#062e66] to-[#03152f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 text-[11px] font-extrabold tracking-widest uppercase mb-4">
            <FileText className="w-3.5 h-3.5 text-[#ffd85c]" />
            ZomoCook Legal Terms
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3">Terms &amp; Conditions</h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl">
            Governing the use of ZomoCook&apos;s website, mobile applications, staffing services, and training programs.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs lg:sticky lg:top-28">
            <h2 className="text-sm font-black text-slate-900 mb-3 pb-2 border-b border-slate-100">On this page</h2>
            <nav className="space-y-1.5">
              {TOC.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="block text-xs font-semibold text-slate-600 hover:text-[#0d4388] py-1">
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <section id="company">
              <h2 className="text-lg font-black text-slate-900 mb-2">Company Details</h2>
              <p>ZomoCook operates from Sector H, Jankipuram, Lucknow, Uttar Pradesh – 226021, India. Official contact: +91 951 980 8734 | zomocookhelp@gmail.com.</p>
            </section>

            <section id="scope">
              <h2 className="text-lg font-black text-slate-900 mb-2">Acceptance and Scope of These Terms</h2>
              <p>By accessing ZomoCook, posting a requirement, booking a chef, or registering as hospitality staff, you agree to be bound by these Terms &amp; Conditions along with our Privacy Policy and Cancellation &amp; Refund Policy.</p>
            </section>

            <section id="definitions">
              <h2 className="text-lg font-black text-slate-900 mb-2">Definitions</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>&ldquo;B2B&rdquo;:</strong> Commercial staffing for hotels, restaurants, cafes, cloud kitchens, and caterers.</li>
                <li><strong>&ldquo;B2C&rdquo;:</strong> Domestic cook hiring, Chef on Demand, and household services.</li>
                <li><strong>&ldquo;Client&rdquo; or &ldquo;Customer&rdquo;:</strong> Any individual or business booking staff or services through ZomoCook.</li>
                <li><strong>&ldquo;Chef&rdquo; or &ldquo;Professional&rdquo;:</strong> Any cook, chef, helper, waiter, manager, or hospitality worker registered on ZomoCook.</li>
                <li><strong>&ldquo;Services&rdquo;:</strong> Staffing coordination, verification assistance, event chef bookings, and training programs.</li>
                <li><strong>&ldquo;Booking&rdquo; or &ldquo;Requirement&rdquo;:</strong> A submitted request for hiring or temporary staff.</li>
                <li><strong>&ldquo;Quotation&rdquo; or &ldquo;Invoice&rdquo;:</strong> Official commercial terms and service fee breakdown shared by ZomoCook.</li>
              </ul>
            </section>

            <section id="services">
              <h2 className="text-lg font-black text-slate-900 mb-2">Services Provided by Zomocook</h2>
              <p>ZomoCook acts as a hospitality staffing and coordination platform connecting clients with verified cooks, chefs, and hospitality workers, and providing structured replacement support under active plans.</p>
            </section>

            <section id="booking">
              <h2 className="text-lg font-black text-slate-900 mb-2">Requirements, Booking and Service Confirmation</h2>
              <p>Bookings are confirmed upon OTP verification and payment of applicable registration or booking charges. Candidates undergo trial/interview coordination prior to final placement.</p>
            </section>

            <section id="client-resp">
              <h2 className="text-lg font-black text-slate-900 mb-2">Client Responsibilities</h2>
              <p>Clients must provide accurate work details, timely monthly salary payments directly to placed staff, and a safe, respectful workplace. <strong>Conduct not permitted:</strong> Harassment, discrimination, unlawful withholding of wages, or bypassing ZomoCook terms to hire introduced candidates off-platform.</p>
            </section>

            <section id="chef-resp">
              <h2 className="text-lg font-black text-slate-900 mb-2">Chef and Professional Responsibilities</h2>
              <p>Registered staff must provide genuine KYC and experience details, maintain punctuality and kitchen discipline, and give proper notice before leaving an assignment.</p>
            </section>

            <section id="safety">
              <h2 className="text-lg font-black text-slate-900 mb-2">Safety, Hygiene, Food Handling and Allergies</h2>
              <p>Clients must clearly communicate any food allergies, dietary restrictions, or religious kitchen rules prior to cooking. Staff must follow standard food hygiene and kitchen safety practices.</p>
            </section>

            <section id="law">
              <h2 className="text-lg font-black text-slate-900 mb-2">Liability &amp; Governing Law</h2>
              <p>
                For cancellations, refunds, and replacement rules, please refer to our{' '}
                <Link href="/cancellation-refund-policy" className="text-[#0d4388] font-bold underline">Cancellation &amp; Refund Policy</Link>.
                These terms are governed by the laws of India with exclusive jurisdiction in Lucknow, Uttar Pradesh.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
