"use client";

import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

const TOC = [
  { id: 'who-we-are', label: 'Who We Are' },
  { id: 'info-collect', label: 'Information We Collect' },
  { id: 'how-collect', label: 'How We Collect Information' },
  { id: 'how-use', label: 'How We Use Information' },
  { id: 'public-display', label: 'Candidate Profiles & Public Display' },
  { id: 'sharing', label: 'When We Share Information' },
  { id: 'payments', label: 'Payments & Transactions' },
  { id: 'security', label: 'Data Security & Retention' },
  { id: 'rights', label: 'Your Rights & Account Deletion' }
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#172b4d]">
      <section className="pt-[145px] pb-12 lg:pt-[155px] lg:pb-14 bg-gradient-to-br from-[#082d61] via-[#062e66] to-[#03152f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 text-[11px] font-extrabold tracking-widest uppercase mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#ffd85c]" />
            ZomoCook Legal &amp; Privacy
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3">Privacy Policy</h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl">
            How ZomoCook collects, verifies, uses, and protects customer, business, and hospitality staff information.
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
            <section id="who-we-are">
              <h2 className="text-lg font-black text-slate-900 mb-2">Who We Are</h2>
              <p>ZomoCook (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) operates a hospitality staffing, home cook hiring, chef-on-demand, and culinary training platform across India, headquartered in Lucknow, Uttar Pradesh.</p>
            </section>

            <section id="info-collect">
              <h2 className="text-lg font-black text-slate-900 mb-2">Information We Collect</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>A. Customer &amp; Household Information:</strong> Name, phone number, address, family size, food &amp; gender preferences, and booking details.</li>
                <li><strong>B. Chef, Cook &amp; Hospitality Professional Information:</strong> Name, contact details, KYC/ID verification documents, work history, skills, salary expectations, and portfolio photos.</li>
                <li><strong>C. Business &amp; Employer Information:</strong> Outlet/company name, GST/business details, hiring requirements, and coordinator contacts.</li>
                <li><strong>D. Training &amp; Course Information:</strong> Enrolment details, training progress, and certification records.</li>
                <li><strong>E. Payment &amp; Transaction Information:</strong> Order IDs, package payments, and invoice records (we do not store full card numbers or CVV).</li>
                <li><strong>F. Device, Usage &amp; Technical Information:</strong> IP address, browser type, app version, and location permissions when you choose &ldquo;Fetch Location&rdquo;.</li>
                <li><strong>G. Messages, Reviews &amp; Uploaded Documents:</strong> Support queries, ratings, feedback, and verification documents.</li>
              </ul>
            </section>

            <section id="how-collect">
              <h2 className="text-lg font-black text-slate-900 mb-2">How We Collect Information</h2>
              <p>We collect data directly when you submit forms, verify OTP, create a profile, book staff, or contact support, as well as automatically via essential cookies and app analytics.</p>
            </section>

            <section id="how-use">
              <h2 className="text-lg font-black text-slate-900 mb-2">How We Use Information</h2>
              <p>We use your information to match requirements with verified cooks and chefs, coordinate interviews and trials, process service packages, prevent fraud, and improve platform reliability.</p>
            </section>

            <section id="public-display">
              <h2 className="text-lg font-black text-slate-900 mb-2">Candidate Profiles &amp; Public Website Display</h2>
              <p><strong>Public profile publication:</strong> Verified chef/staff profiles displayed in directories (such as Top Chefs) only show professional details (first/display name, role, city, experience, skills, and ratings). Personal phone numbers, Aadhaar numbers, and home addresses are kept strictly private and never published publicly. Candidates may request profile edits or removal at any time.</p>
            </section>

            <section id="sharing">
              <h2 className="text-lg font-black text-slate-900 mb-2">When We Share Information</h2>
              <p>We share relevant requirement or candidate details only with matched employers/candidates for hiring coordination, with trusted payment/SMS/OTP infrastructure providers, or when required by law. We never sell your personal data to third-party advertisers.</p>
            </section>

            <section id="payments">
              <h2 className="text-lg font-black text-slate-900 mb-2">Payments &amp; Transactions</h2>
              <p>Online payments are processed through PCI-compliant payment gateways using encrypted HTTPS connections.</p>
            </section>

            <section id="security">
              <h2 className="text-lg font-black text-slate-900 mb-2">Data Security &amp; Retention</h2>
              <p>We implement role-based access controls, OTP verification, and encrypted storage. Data is retained only as long as needed to provide services or fulfill statutory legal obligations.</p>
            </section>

            <section id="rights">
              <h2 className="text-lg font-black text-slate-900 mb-2">Your Rights &amp; Account Deletion</h2>
              <p>
                You can request access, correction, or permanent deletion of your account at any time via our{' '}
                <Link href="/delete-account" className="text-[#0d4388] font-bold underline">Account Deletion Page</Link>{' '}
                or by contacting{' '}
                <Link href="/contact" className="text-[#0d4388] font-bold underline">ZomoCook Support</Link>.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
