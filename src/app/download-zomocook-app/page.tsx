'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=digi.coders.zomocook&hl=en';

const CUSTOMER_FEATURES = [
  {
    icon: '🏠',
    title: 'Explore Hiring Services',
    desc: 'Choose from Commercial, Domestic, Daily Needs and Chef for Party requirements.',
  },
  {
    icon: '📦',
    title: 'Manage Hiring Packages',
    desc: 'Review service charges, package validity, hiring allowance and replacement balance.',
  },
  {
    icon: '👨‍🍳',
    title: 'Review Candidate Profiles',
    desc: 'Check candidate and job details, including experience and trial information.',
  },
  {
    icon: '✅',
    title: 'Select or Reject Candidates',
    desc: 'Record your selection after a trial or provide a rejection reason.',
  },
  {
    icon: '📅',
    title: 'Track Bookings',
    desc: 'Review booking status, assigned staff and service details.',
  },
  {
    icon: '⭐',
    title: 'Feedback & Support',
    desc: 'Rate completed services and raise concerns through in-app support.',
  },
];

const CUSTOMER_SCREENS = [
  {
    label: '01 · Customer Home',
    src: '/app-screens/screen-1.jpg',
    alt: 'Zomocook Customer App home screen showing Commercial, Domestic, Daily Needs and Chef for Party hiring options.',
    caption: 'Explore hiring categories for homes, restaurants and special occasions.',
  },
  {
    label: '02 · Package Details',
    src: '/app-screens/screen-2.jpg',
    alt: 'Zomocook Customer App package details screen showing service charge, validity, hiring allowance and replacements left.',
    caption: 'Review plan validity, allowed hirings, replacement balance and package benefits.',
  },
  {
    label: '03 · Candidate Review',
    src: '/app-screens/screen-3.jpg',
    alt: 'Zomocook Customer App candidate review and rejection workflow after a trial.',
    caption: 'Review candidate and trial details, record a rejection reason when needed.',
  },
  {
    label: '04 · Selection Confirmation',
    src: '/app-screens/screen-4.jpg',
    alt: 'Zomocook Customer App selection confirmation screen with joining date and offered salary summary.',
    caption: 'Confirm a selected candidate and review joining details before proceeding.',
  },
  {
    label: '05 · Booking Feedback',
    src: '/app-screens/screen-5.jpg',
    alt: 'Zomocook Customer App feedback screen with star rating and service quality options.',
    caption: 'Rate a completed service and share feedback on cooking quality, taste, punctuality and hygiene.',
  },
  {
    label: '06 · Application Details',
    src: '/app-screens/screen-6.jpg',
    alt: 'Zomocook Customer App application details screen showing hired status, job information and demo details.',
    caption: 'Review candidate, job, joining and demo information in one place.',
  },
  {
    label: '07 · Support & Help',
    src: '/app-screens/screen-7.jpg',
    alt: 'Zomocook Customer App support and help message form.',
    caption: 'Raise a concern through the in-app support form.',
  },
];

const PARTNER_FEATURES = [
  {
    icon: '🔎',
    title: 'Explore Job Opportunities',
    desc: 'Use the job discovery and application areas to review available hospitality work.',
  },
  {
    icon: '📋',
    title: 'Review Job Details',
    desc: 'Check position, category, salary, facilities, leave and joining date.',
  },
  {
    icon: '📍',
    title: 'View Client & Location Details',
    desc: 'Review client information and location details for an assigned job or trial.',
  },
  {
    icon: '🗓️',
    title: 'Manage Trial Bookings',
    desc: 'Check scheduled demo details and start the trial from the booking screen.',
  },
  {
    icon: '⏱️',
    title: 'Track Trial Progress',
    desc: 'Use the trial timer and complete the trial workflow.',
  },
  {
    icon: '📄',
    title: 'Offers & Hiring History',
    desc: 'View or download offer letters, accept joining details and track hiring status.',
  },
];

const PARTNER_SCREENS = [
  {
    label: '01 · Offer Letter',
    src: '/app-screens/screen-8.jpg',
    alt: 'Zomocook Partner App job details screen with accepted status and view or download offer letter actions.',
    caption: 'Review an accepted job and view or download the offer letter.',
    wide: true,
  },
  {
    label: '02 · Job & Client Details',
    src: '/app-screens/screen-9.jpg',
    alt: 'Zomocook Partner App selected job details screen with client information and map option.',
    caption: 'Review job category, salary, facilities, joining date and client location.',
    wide: false,
  },
  {
    label: '03 · Scheduled Trial',
    src: '/app-screens/screen-10.jpg',
    alt: 'Zomocook Partner App booking details screen showing a scheduled demo and start trial action.',
    caption: 'Check demo information and start or cancel a scheduled trial.',
    wide: false,
  },
  {
    label: '04 · Trial in Progress',
    src: '/app-screens/screen-11.jpg',
    alt: 'Zomocook Partner App trial in progress screen with elapsed-time clock and complete trial action.',
    caption: 'Track trial time and mark the trial complete after the session.',
    wide: false,
  },
  {
    label: '05 · Accept & Join',
    src: '/app-screens/screen-12.jpg',
    alt: 'Zomocook Partner App job acceptance confirmation screen with job, salary and joining details.',
    caption: 'Review the offer summary and confirm acceptance and joining details.',
    wide: false,
  },
  {
    label: '06 · Hiring History',
    src: '/app-screens/screen-13.jpg',
    alt: 'Zomocook Partner App hiring history screen with Applied, Selected, Hired and Rejected status tabs.',
    caption: 'Track application outcomes and review jobs marked Selected or Hired.',
    wide: false,
  },
];

const FAQS = [
  {
    q: 'Where can I download the Zomocook app?',
    a: 'The Android version is available on Google Play. Use the Google Play download button on this page to visit the official app listing.',
  },
  {
    q: 'Is the Zomocook app available for iPhone?',
    a: 'The iOS app is under development and is not currently available on the Apple App Store. The App Store option is marked Coming Soon.',
  },
  {
    q: 'What hiring requirements can I manage?',
    a: 'The app supports domestic and commercial staffing workflows, including cook, chef and hospitality staff requirements. Other temporary or event services may follow their own booking process.',
  },
  {
    q: 'Can I browse and shortlist candidate profiles?',
    a: 'The app provides candidate profile browsing and shortlisting features for supported hiring workflows. Candidate availability and suitability need to be confirmed during the recruitment process.',
  },
  {
    q: 'Can I schedule trials through the app?',
    a: 'Supported workflows allow trial scheduling with OTP verification. The customer and candidate should follow the instructions shown during the trial coordination process.',
  },
  {
    q: 'Does downloading the app mean hiring is guaranteed?',
    a: 'No. Downloading the app does not guarantee candidate availability or successful hiring. Outcomes depend on the job requirement, location, candidate availability and selected service model.',
  },
  {
    q: 'Can I get help from the Zomocook team?',
    a: 'Yes. Customers can contact Zomocook for assistance and can choose a dedicated service support package where applicable.',
  },
];

export default function DownloadZomocookAppPage() {
  const [activeRole, setActiveRole] = useState<'customer' | 'partner'>('customer');
  const customerGalleryRef = useRef<HTMLDivElement>(null);
  const partnerGalleryRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (ref: React.RefObject<HTMLDivElement | null>, delta: number) => {
    ref.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div className="zc-app-page pt-[84px] md:pt-[116px]">
      <style jsx global>{`
        .zc-app-page {
          --navy: #08284f;
          --navy2: #0c3d75;
          --blue: #1765c1;
          --red: #ef252d;
          --orange: #ff6535;
          --yellow: #ffd452;
          --green: #12a879;
          --ink: #142b49;
          --muted: #6e8099;
          --line: #e4ebf4;
          --bg: #f5f8fc;
          --shadow: 0 16px 44px rgba(18, 48, 86, 0.1);
          overflow: hidden;
          color: var(--ink);
          background: #fff;
        }
        .zca-hero {
          background: radial-gradient(circle at 87% 10%, rgba(68, 125, 198, 0.24), transparent 29%),
            linear-gradient(115deg, #0a4383 0%, #092d5a 55%, #061c38 100%);
          color: #fff;
          position: relative;
          padding: 58px 22px 64px;
        }
        .zca-hero:before {
          content: "";
          position: absolute;
          width: 430px;
          height: 430px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          right: -110px;
          top: -250px;
          box-shadow: 0 0 0 32px rgba(255, 255, 255, 0.025), 0 0 0 72px rgba(255, 255, 255, 0.02);
        }
        .zca-hero-inner {
          max-width: 1220px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          gap: 55px;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        .zca-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.09);
          border-radius: 999px;
          padding: 9px 14px;
          color: #e4efff;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        .zca-eyebrow i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--yellow);
          box-shadow: 0 0 0 4px rgba(255, 212, 82, 0.13);
        }
        .zca-hero h1 {
          font-size: clamp(38px, 4.5vw, 58px);
          line-height: 1.13;
          letter-spacing: -1.9px;
          margin: 22px 0 17px;
          font-weight: 900;
          max-width: 700px;
        }
        .zca-hero h1 span {
          color: var(--yellow);
        }
        .zca-hero-copy {
          color: #d8e6f8;
          font-size: 15px;
          line-height: 1.85;
          max-width: 650px;
          margin: 0;
        }
        .zca-ticks {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 18px;
          margin: 24px 0 27px;
        }
        .zca-ticks span {
          font-size: 12px;
          font-weight: 800;
          color: #f3f7ff;
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .zca-ticks b {
          color: #75e1b8;
          font-size: 15px;
        }
        .zca-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .zca-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-decoration: none;
          border: 0;
          border-radius: 12px;
          padding: 15px 21px;
          font-size: 13px;
          font-weight: 900;
          transition: 0.2s;
        }
        .zca-btn:hover {
          transform: translateY(-2px);
        }
        .zca-btn-play {
          background: #fff;
          color: #102d51;
          box-shadow: 0 9px 22px rgba(0, 0, 0, 0.14);
        }
        .zca-btn-ghost {
          border: 1px solid rgba(255, 255, 255, 0.4);
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
        }
        .zca-store-icon {
          font-size: 21px;
          line-height: 1;
        }
        .zca-coming {
          display: inline-block;
          margin-left: 4px;
          padding: 3px 7px;
          background: #fff1d5;
          color: #885700;
          border-radius: 999px;
          font-size: 9px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }
        .zca-hero-note {
          font-size: 11px;
          color: #b8cce5;
          margin-top: 14px;
        }
        .zca-hero-visual {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 430px;
        }
        .zca-hero-glow {
          position: absolute;
          width: 390px;
          height: 390px;
          border-radius: 50%;
          background: rgba(82, 155, 239, 0.13);
          filter: blur(2px);
        }
        .zca-hero-phone {
          position: relative;
          width: 246px;
          height: 470px;
          padding: 9px;
          border-radius: 37px;
          background: linear-gradient(145deg, #fefefe, #a8b8cd);
          box-shadow: 0 28px 65px rgba(0, 0, 0, 0.36);
          transform: rotate(3deg);
        }
        .zca-phone-shell {
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 29px;
          background: #f5f8fd;
          position: relative;
          color: #152947;
        }
        .zca-notch {
          position: absolute;
          top: 6px;
          left: 50%;
          transform: translateX(-50%);
          width: 78px;
          height: 17px;
          background: #111c2b;
          border-radius: 0 0 12px 12px;
          z-index: 2;
        }
        .zca-screen-head {
          background: #fff;
          padding: 26px 15px 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 11px;
          font-weight: 900;
        }
        .zca-screen-head .mini-mark {
          background: #f12630;
          color: #fff;
          border-radius: 7px;
          padding: 5px 7px;
        }
        .zca-screen-body {
          padding: 10px 11px;
        }
        .zca-screen-welcome {
          background: linear-gradient(120deg, #114b8e, #08284f);
          border-radius: 13px;
          padding: 15px 12px;
          color: #fff;
          margin-bottom: 11px;
        }
        .zca-screen-welcome small {
          font-size: 8px;
          color: #d9e9ff;
        }
        .zca-screen-welcome strong {
          display: block;
          font-size: 15px;
          line-height: 1.25;
          margin: 7px 0;
        }
        .zca-screen-welcome span {
          font-size: 8px;
          color: #c8ddf9;
        }
        .zca-mini-label {
          font-size: 9px;
          font-weight: 900;
          margin: 12px 2px 7px;
        }
        .zca-mini-services {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 7px;
        }
        .zca-mini-service {
          background: #fff;
          border: 1px solid #e3eaf4;
          border-radius: 9px;
          padding: 10px 7px;
          font-size: 8px;
          font-weight: 800;
        }
        .zca-mini-service i {
          display: block;
          font-style: normal;
          font-size: 16px;
          margin-bottom: 5px;
        }
        .zca-mini-list {
          background: #fff;
          border: 1px solid #e3eaf4;
          border-radius: 10px;
          padding: 9px;
          margin-top: 9px;
        }
        .zca-mini-list div {
          font-size: 8px;
          color: #526782;
          padding: 5px 0;
          border-bottom: 1px solid #edf1f6;
        }
        .zca-mini-list div:last-child {
          border: 0;
        }
        .zca-float {
          position: absolute;
          background: #fff;
          color: #183452;
          border-radius: 13px;
          padding: 12px 15px;
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.18);
          font-size: 10px;
          font-weight: 900;
        }
        .zca-float.one {
          left: -8px;
          top: 70px;
        }
        .zca-float.two {
          right: -7px;
          bottom: 58px;
        }
        .zca-float span {
          display: block;
          color: #71839b;
          font-size: 9px;
          font-weight: 700;
          margin-top: 4px;
        }
        .zca-trust {
          max-width: 1120px;
          margin: -1px auto 0;
          position: relative;
          z-index: 2;
          padding: 0 20px;
        }
        .zca-trust-row {
          background: #fff;
          border: 1px solid var(--line);
          box-shadow: var(--shadow);
          border-radius: 16px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          overflow: hidden;
        }
        .zca-trust-item {
          padding: 20px 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border-right: 1px solid var(--line);
        }
        .zca-trust-item:last-child {
          border: 0;
        }
        .zca-trust-icon {
          width: 37px;
          height: 37px;
          background: #edf4ff;
          color: var(--blue);
          border-radius: 11px;
          display: grid;
          place-items: center;
          font-size: 18px;
        }
        .zca-trust-item strong {
          display: block;
          font-size: 12px;
        }
        .zca-trust-item small {
          display: block;
          font-size: 10px;
          color: var(--muted);
          margin-top: 3px;
        }
        .zca-section {
          padding: 76px 22px;
        }
        .zca-section.alt {
          background: var(--bg);
        }
        .zca-wrap {
          max-width: 1220px;
          margin: auto;
        }
        .zca-head {
          text-align: center;
          max-width: 770px;
          margin: 0 auto 36px;
        }
        .zca-kicker {
          font-size: 10px;
          color: var(--red);
          font-weight: 900;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }
        .zca-head h2 {
          font-size: clamp(27px, 3vw, 38px);
          line-height: 1.2;
          color: var(--navy);
          margin: 10px 0 12px;
          letter-spacing: -0.8px;
          font-weight: 800;
        }
        .zca-head p {
          font-size: 14px;
          color: var(--muted);
          line-height: 1.8;
          margin: 0;
        }
        .zca-diff {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 45px;
          align-items: center;
        }
        .zca-diff-panel {
          background: linear-gradient(145deg, #0b3c73, #071e3b);
          padding: 32px;
          border-radius: 23px;
          color: #fff;
          position: relative;
          overflow: hidden;
        }
        .zca-diff-panel:after {
          content: "";
          position: absolute;
          right: -90px;
          top: -110px;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.13);
          box-shadow: 0 0 0 28px rgba(255, 255, 255, 0.03), 0 0 0 58px rgba(255, 255, 255, 0.02);
        }
        .zca-diff-panel h3 {
          font-size: 24px;
          line-height: 1.25;
          position: relative;
          z-index: 1;
          margin: 14px 0 13px;
          font-weight: 800;
        }
        .zca-diff-panel p {
          position: relative;
          z-index: 1;
          color: #d9e7fa;
          font-size: 13px;
          line-height: 1.85;
          margin: 0;
        }
        .zca-diff-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .zca-diff-item {
          display: flex;
          gap: 12px;
        }
        .zca-diff-check {
          flex: 0 0 30px;
          width: 30px;
          height: 30px;
          border-radius: 9px;
          background: #eaf8f2;
          color: #0b9b6d;
          display: grid;
          place-items: center;
          font-weight: 900;
        }
        .zca-diff-item h3 {
          font-size: 13px;
          font-weight: 800;
          margin: 1px 0 5px;
        }
        .zca-diff-item p {
          font-size: 11px;
          line-height: 1.7;
          color: var(--muted);
          margin: 0;
        }
        .zca-gallery-controls {
          display: flex;
          justify-content: center;
          gap: 9px;
          margin-top: 6px;
        }
        .zca-gallery-controls button {
          border: 1px solid var(--line);
          background: #fff;
          border-radius: 50%;
          width: 38px;
          height: 38px;
          color: var(--blue);
          font-size: 18px;
          cursor: pointer;
          display: grid;
          place-items: center;
        }
        .zca-gallery-hint {
          text-align: center;
          color: var(--muted);
          font-size: 11px;
          margin: 6px 0 0;
        }
        .zca-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }
        .zca-step {
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 15px;
          padding: 22px;
        }
        .zca-step-number {
          width: 40px;
          height: 40px;
          background: #eaf2ff;
          color: #1559a7;
          border-radius: 12px;
          display: grid;
          place-items: center;
          font-size: 15px;
          font-weight: 900;
          margin-bottom: 17px;
        }
        .zca-step h3 {
          font-size: 14px;
          font-weight: 800;
          margin: 0 0 7px;
        }
        .zca-step p {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.7;
          margin: 0;
        }
        .zca-store-banner {
          background: linear-gradient(110deg, #0a3a71, #071d39);
          color: #fff;
          border-radius: 22px;
          padding: 34px 38px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
        }
        .zca-store-banner h2 {
          font-size: 26px;
          font-weight: 800;
          margin: 0 0 8px;
        }
        .zca-store-banner p {
          font-size: 12px;
          line-height: 1.7;
          color: #d5e3f4;
          margin: 0;
          max-width: 680px;
        }
        .zca-store-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          flex-shrink: 0;
        }
        .zca-faq {
          max-width: 920px;
          margin: auto;
        }
        .zca-faq details {
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 12px;
          margin: 10px 0;
          padding: 0 18px;
        }
        .zca-faq summary {
          cursor: pointer;
          list-style: none;
          padding: 16px 0;
          font-size: 13px;
          font-weight: 900;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }
        .zca-faq summary::-webkit-details-marker {
          display: none;
        }
        .zca-faq summary:after {
          content: "+";
          color: var(--blue);
          font-size: 19px;
        }
        .zca-faq details[open] summary:after {
          content: "−";
        }
        .zca-faq details p {
          font-size: 12px;
          color: var(--muted);
          line-height: 1.8;
          margin: 0;
          padding: 0 0 16px;
        }
        .zca-role-showcase {
          background: linear-gradient(180deg, #f2f6fc 0%, #f8faff 100%);
        }
        .zca-role-switch {
          max-width: 650px;
          margin: 0 auto 30px;
          padding: 7px;
          background: #e6edf7;
          border: 1px solid #dce6f2;
          border-radius: 18px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 7px;
        }
        .zca-role-tab {
          display: flex;
          align-items: center;
          gap: 12px;
          text-align: left;
          padding: 14px 17px;
          border: 1px solid transparent;
          border-radius: 13px;
          background: transparent;
          color: #24415f;
          cursor: pointer;
          transition: 0.2s;
          min-width: 0;
        }
        .zca-role-tab:hover {
          background: rgba(255, 255, 255, 0.56);
        }
        .zca-role-tab.active {
          background: #fff;
          border-color: #dce7f5;
          box-shadow: 0 6px 18px rgba(22, 55, 93, 0.09);
          color: var(--navy);
        }
        .zca-role-tab-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          background: #edf4ff;
          font-size: 22px;
          flex: 0 0 auto;
        }
        .zca-role-tab strong {
          display: block;
          font-size: 14px;
          font-weight: 800;
        }
        .zca-role-tab small {
          display: block;
          color: #7a8ca4;
          font-size: 10px;
          margin-top: 3px;
          font-weight: 700;
        }
        .zca-role-panel {
          background: #fff;
          border: 1px solid #e3ebf5;
          border-radius: 22px;
          padding: 27px;
          box-shadow: 0 16px 42px rgba(17, 46, 82, 0.06);
          animation: zcaRoleIn 0.28s ease;
        }
        @keyframes zcaRoleIn {
          from {
            opacity: 0;
            transform: translateY(7px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .zca-role-intro {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 21px 24px;
          margin-bottom: 22px;
          background: linear-gradient(110deg, #eaf3ff, #f7faff);
          border: 1px solid #dce9fb;
          border-radius: 16px;
        }
        .zca-role-intro.partner {
          background: linear-gradient(110deg, #e9f8f2, #f7fcf9);
          border-color: #d9efe5;
        }
        .zca-role-eyebrow {
          display: inline-block;
          font-size: 9px;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          font-weight: 900;
          color: #1765c1;
          margin-bottom: 7px;
        }
        .zca-role-intro.partner .zca-role-eyebrow {
          color: #07845e;
        }
        .zca-role-intro h3 {
          font-size: 21px;
          font-weight: 800;
          line-height: 1.3;
          color: #102d51;
          margin: 0 0 6px;
        }
        .zca-role-intro p {
          font-size: 12px;
          line-height: 1.7;
          color: #667c97;
          margin: 0;
          max-width: 720px;
        }
        .zca-role-pill {
          flex: 0 0 auto;
          padding: 8px 12px;
          background: #fff;
          border: 1px solid #d8e7f9;
          color: #1765c1;
          border-radius: 999px;
          font-size: 9px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }
        .zca-role-intro.partner .zca-role-pill {
          color: #07845e;
          border-color: #d0ebdf;
        }
        .zca-role-features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 28px;
        }
        .zca-role-feature {
          display: flex;
          gap: 11px;
          align-items: flex-start;
          padding: 15px 14px;
          border: 1px solid #e6edf5;
          border-radius: 13px;
          background: #fff;
          min-height: 102px;
        }
        .zca-role-feature-icon {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          background: #edf4ff;
          font-size: 17px;
          flex: 0 0 auto;
        }
        .zca-role-feature h4 {
          font-size: 12px;
          font-weight: 800;
          color: #173354;
          margin: 1px 0 5px;
        }
        .zca-role-feature p {
          font-size: 10px;
          line-height: 1.55;
          color: #71839a;
          margin: 0;
        }
        .zca-role-gallery-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 12px;
          margin: 0 0 14px;
          padding-top: 4px;
        }
        .zca-role-gallery-head h3 {
          color: #102d51;
          font-size: 17px;
          font-weight: 800;
          margin: 0 0 4px;
        }
        .zca-role-gallery-head p {
          color: #7b8ca3;
          font-size: 11px;
          margin: 0;
        }
        .zca-role-screen-count {
          background: #eef4fc;
          color: #315982;
          border-radius: 999px;
          padding: 7px 11px;
          font-size: 9px;
          font-weight: 900;
          white-space: nowrap;
        }
        .zca-real-gallery-wrap {
          position: relative;
        }
        .zca-real-gallery {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          padding: 6px 3px 20px;
          scrollbar-width: thin;
          scrollbar-color: #c5d2e3 transparent;
        }
        .zca-real-shot {
          flex: 0 0 246px;
          scroll-snap-align: start;
          min-width: 0;
        }
        .zca-real-shot-label {
          text-align: center;
          font-size: 11px;
          font-weight: 900;
          color: #203c5e;
          margin: 0 0 10px;
        }
        .zca-real-device {
          width: 100%;
          height: 510px;
          padding: 7px;
          border: 1px solid #bdc9d8;
          border-radius: 31px;
          background: linear-gradient(145deg, #17243a, #050b15);
          box-shadow: 0 15px 30px rgba(18, 42, 73, 0.18);
          overflow: hidden;
        }
        .zca-real-device img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center top;
          border-radius: 23px;
          background: #f7f9fc;
        }
        .zca-real-shot p {
          font-size: 10px;
          line-height: 1.55;
          text-align: center;
          color: #71839a;
          margin: 10px 5px 0;
          min-height: 31px;
        }
        .zca-real-shot-wide {
          flex-basis: 290px;
        }
        .zca-real-shot-wide .zca-real-device {
          height: 320px;
          border-radius: 25px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(145deg, #17243a, #050b15);
        }
        .zca-real-shot-wide .zca-real-device img {
          height: 100%;
          width: 100%;
          object-fit: contain;
          border-radius: 17px;
        }
        .zca-screen-privacy-note {
          text-align: center;
          color: #91a0b4;
          font-size: 9px;
          line-height: 1.5;
          margin: 15px 0 0;
        }
        @media (max-width: 980px) {
          .zca-hero-inner {
            gap: 24px;
          }
          .zca-diff {
            grid-template-columns: 1fr;
          }
          .zca-steps {
            grid-template-columns: repeat(2, 1fr);
          }
          .zca-store-banner {
            align-items: flex-start;
            flex-direction: column;
          }
        }
        @media (max-width: 900px) {
          .zca-role-features {
            grid-template-columns: repeat(2, 1fr);
          }
          .zca-role-panel {
            padding: 20px;
          }
        }
        @media (max-width: 700px) {
          .zca-hero {
            padding: 38px 17px 45px;
          }
          .zca-hero-inner {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .zca-hero h1 {
            font-size: 36px;
            letter-spacing: -1.2px;
            margin: 18px 0 12px;
          }
          .zca-hero-copy {
            font-size: 13px;
          }
          .zca-ticks {
            gap: 9px 13px;
            margin: 18px 0 21px;
          }
          .zca-ticks span {
            font-size: 10px;
          }
          .zca-btn {
            padding: 13px 15px;
            font-size: 11px;
          }
          .zca-hero-visual {
            min-height: 390px;
            margin-top: 0;
          }
          .zca-hero-phone {
            width: 218px;
            height: 405px;
          }
          .zca-float.one {
            left: 2px;
            top: 56px;
          }
          .zca-float.two {
            right: 0;
            bottom: 32px;
          }
          .zca-trust {
            padding: 0 14px;
          }
          .zca-trust-row {
            grid-template-columns: 1fr 1fr;
          }
          .zca-trust-item {
            justify-content: flex-start;
            padding: 13px 11px;
            border-bottom: 1px solid var(--line);
          }
          .zca-trust-item:nth-child(2) {
            border-right: 0;
          }
          .zca-trust-item:nth-child(3),
          .zca-trust-item:nth-child(4) {
            border-bottom: 0;
          }
          .zca-trust-item strong {
            font-size: 10px;
          }
          .zca-trust-item small {
            font-size: 8px;
          }
          .zca-section {
            padding: 54px 16px;
          }
          .zca-head {
            margin-bottom: 25px;
          }
          .zca-head h2 {
            font-size: 27px;
          }
          .zca-head p {
            font-size: 12px;
          }
          .zca-diff-panel {
            padding: 24px;
          }
          .zca-diff-panel h3 {
            font-size: 21px;
          }
          .zca-diff-list {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .zca-steps {
            grid-template-columns: 1fr 1fr;
            gap: 9px;
          }
          .zca-step {
            padding: 15px;
          }
          .zca-step h3 {
            font-size: 12px;
          }
          .zca-step p {
            font-size: 10px;
          }
          .zca-store-banner {
            padding: 24px 20px;
          }
          .zca-store-banner h2 {
            font-size: 21px;
          }
          .zca-store-actions {
            width: 100%;
          }
          .zca-store-actions .zca-btn {
            flex: 1;
          }
        }
        @media (max-width: 600px) {
          .zca-role-switch {
            gap: 5px;
            padding: 5px;
          }
          .zca-role-tab {
            padding: 11px 9px;
            gap: 8px;
          }
          .zca-role-tab-icon {
            width: 36px;
            height: 36px;
            font-size: 18px;
          }
          .zca-role-tab strong {
            font-size: 11px;
          }
          .zca-role-tab small {
            font-size: 8px;
          }
          .zca-role-panel {
            padding: 13px;
            border-radius: 16px;
          }
          .zca-role-intro {
            display: block;
            padding: 16px;
            margin-bottom: 16px;
          }
          .zca-role-intro h3 {
            font-size: 17px;
          }
          .zca-role-intro p {
            font-size: 11px;
          }
          .zca-role-pill {
            display: inline-block;
            margin-top: 11px;
          }
          .zca-role-features {
            grid-template-columns: 1fr;
            gap: 8px;
            margin-bottom: 22px;
          }
          .zca-role-feature {
            min-height: 0;
            padding: 12px;
          }
          .zca-role-feature h4 {
            font-size: 11px;
          }
          .zca-role-feature p {
            font-size: 9px;
          }
          .zca-role-gallery-head h3 {
            font-size: 14px;
          }
          .zca-real-shot {
            flex-basis: 218px;
          }
          .zca-real-device {
            height: 470px;
            border-radius: 28px;
            padding: 6px;
          }
          .zca-real-device img {
            border-radius: 21px;
          }
          .zca-real-shot-wide {
            flex-basis: 260px;
          }
          .zca-real-shot-wide .zca-real-device {
            height: 260px;
          }
          .zca-real-shot-label {
            font-size: 10px;
          }
          .zca-real-shot p {
            font-size: 9px;
          }
        }
        @media (max-width: 390px) {
          .zca-hero h1 {
            font-size: 32px;
          }
          .zca-hero-actions {
            flex-direction: column;
            align-items: stretch;
          }
          .zca-steps {
            grid-template-columns: 1fr;
          }
          .zca-store-actions {
            flex-direction: column;
          }
        }
      `}</style>

      {/* Hero Section */}
      <section className="zca-hero">
        <div className="zca-hero-inner">
          <div>
            <span className="zca-eyebrow">
              <i></i> ZOMOCOOK MOBILE APP
            </span>
            <h1>
              Hospitality Hiring.
              <br />
              <span>Simplified on Your Phone.</span>
            </h1>
            <p className="zca-hero-copy">
              Post domestic or commercial staffing requirements, explore cook and chef profiles,
              shortlist candidates, coordinate trials and manage key hiring steps from one app.
            </p>
            <div className="zca-ticks">
              <span>
                <b>✓</b> Domestic &amp; Commercial Hiring
              </span>
              <span>
                <b>✓</b> Candidate Profiles
              </span>
              <span>
                <b>✓</b> OTP Trial Coordination
              </span>
              <span>
                <b>✓</b> Digital Hiring Tools
              </span>
            </div>
            <div className="zca-hero-actions">
              <a
                className="zca-btn zca-btn-play"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="zca-store-icon">▶</span>
                <span>Get it on Google Play</span> ↗
              </a>
              <span className="zca-btn zca-btn-ghost" aria-disabled="true">
                <span className="zca-store-icon">●</span>
                <span>
                  App Store <span className="zca-coming">Coming Soon</span>
                </span>
              </span>
            </div>
            <div className="zca-hero-note">
              Android app available now. iOS version is under development.
            </div>
          </div>

          <div className="zca-hero-visual" aria-label="Illustrative Zomocook app preview">
            <div className="zca-hero-glow"></div>
            <div className="zca-float one">
              📋 Post a requirement<span>Choose role, city &amp; hiring need</span>
            </div>
            <div className="zca-hero-phone">
              <div className="zca-phone-shell">
                <div className="zca-notch"></div>
                <div className="zca-screen-head">
                  <span className="mini-mark">♨</span>
                  <span>Zomocook</span>
                  <span>☰</span>
                </div>
                <div className="zca-screen-body">
                  <div className="zca-screen-welcome">
                    <small>WELCOME TO ZOMOCOOK</small>
                    <strong>Find the right staff for your kitchen.</strong>
                    <span>Manage your hiring journey in one place.</span>
                  </div>
                  <div className="zca-mini-label">Choose your requirement</div>
                  <div className="zca-mini-services">
                    <div className="zca-mini-service">
                      <i>🏠</i>Home Cook
                    </div>
                    <div className="zca-mini-service">
                      <i>🏨</i>Hotel Staff
                    </div>
                    <div className="zca-mini-service">
                      <i>⚡</i>Daily Staff
                    </div>
                    <div className="zca-mini-service">
                      <i>🎉</i>Event Chef
                    </div>
                  </div>
                  <div className="zca-mini-label">Recent activity</div>
                  <div className="zca-mini-list">
                    <div>✓ &nbsp; Requirement submitted</div>
                    <div>♙ &nbsp; Candidate profiles received</div>
                    <div>◷ &nbsp; Trial scheduled</div>
                    <div>▣ &nbsp; Offer ready to review</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="zca-float two">
              ✓ Hiring tools in one place<span>Profiles • Trials • Offers • Agreements</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <div className="zca-trust">
        <div className="zca-trust-row">
          <div className="zca-trust-item">
            <span className="zca-trust-icon">🏠</span>
            <span>
              <strong>Domestic Hiring</strong>
              <small>Home cook requirements</small>
            </span>
          </div>
          <div className="zca-trust-item">
            <span className="zca-trust-icon">🏨</span>
            <span>
              <strong>Commercial Hiring</strong>
              <small>Hotel &amp; restaurant staff</small>
            </span>
          </div>
          <div className="zca-trust-item">
            <span className="zca-trust-icon">📲</span>
            <span>
              <strong>Digital Workflow</strong>
              <small>Trials and job offers</small>
            </span>
          </div>
          <div className="zca-trust-item">
            <span className="zca-trust-icon">🤝</span>
            <span>
              <strong>Hiring Support</strong>
              <small>Package-based assistance</small>
            </span>
          </div>
        </div>
      </div>

      {/* Role-based Customer App / Partner App Showcase */}
      <section className="zca-section alt zca-role-showcase" id="app-features">
        <div className="zca-wrap">
          <div className="zca-head">
            <span className="zca-kicker">Explore the app by role</span>
            <h2>Choose Your Zomocook App Experience</h2>
            <p>
              Select Customer App or Partner App to explore the features and real app screens
              relevant to you.
            </p>
          </div>

          <div className="zca-role-switch" role="tablist" aria-label="Choose app role">
            <button
              className={`zca-role-tab ${activeRole === 'customer' ? 'active' : ''}`}
              id="zcaCustomerTab"
              type="button"
              role="tab"
              aria-selected={activeRole === 'customer'}
              aria-controls="zcaCustomerPanel"
              onClick={() => setActiveRole('customer')}
            >
              <span className="zca-role-tab-icon">🏠</span>
              <span>
                <strong>Customer App</strong>
                <small>For homes &amp; businesses</small>
              </span>
            </button>
            <button
              className={`zca-role-tab ${activeRole === 'partner' ? 'active' : ''}`}
              id="zcaPartnerTab"
              type="button"
              role="tab"
              aria-selected={activeRole === 'partner'}
              aria-controls="zcaPartnerPanel"
              onClick={() => setActiveRole('partner')}
            >
              <span className="zca-role-tab-icon">👨‍🍳</span>
              <span>
                <strong>Partner App</strong>
                <small>For chefs &amp; hospitality staff</small>
              </span>
            </button>
          </div>

          {activeRole === 'customer' && (
            <div
              className="zca-role-panel"
              id="zcaCustomerPanel"
              role="tabpanel"
              aria-labelledby="zcaCustomerTab"
            >
              <div className="zca-role-intro">
                <div>
                  <span className="zca-role-eyebrow">For customers</span>
                  <h3>Hire and manage hospitality staff from your phone.</h3>
                  <p>
                    Explore hiring services, review profiles, manage packages, coordinate bookings
                    and share feedback through the Customer App.
                  </p>
                </div>
                <span className="zca-role-pill">Customer experience</span>
              </div>

              <div className="zca-role-features">
                {CUSTOMER_FEATURES.map((feat) => (
                  <article key={feat.title} className="zca-role-feature">
                    <span className="zca-role-feature-icon">{feat.icon}</span>
                    <div>
                      <h4>{feat.title}</h4>
                      <p>{feat.desc}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="zca-role-gallery-head">
                <div>
                  <h3>Customer App Screenshots</h3>
                  <p>Actual app screens shared by Zomocook.</p>
                </div>
                <span className="zca-role-screen-count">{CUSTOMER_SCREENS.length} screens</span>
              </div>

              <div className="zca-real-gallery-wrap">
                <div
                  className="zca-real-gallery"
                  ref={customerGalleryRef}
                  aria-label="Customer App screenshots"
                >
                  {CUSTOMER_SCREENS.map((shot) => (
                    <article key={shot.label} className="zca-real-shot">
                      <div className="zca-real-shot-label">{shot.label}</div>
                      <div className="zca-real-device">
                        <img src={shot.src} alt={shot.alt} loading="lazy" />
                      </div>
                      <p>{shot.caption}</p>
                    </article>
                  ))}
                </div>
                <div className="zca-gallery-controls">
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() => scrollGallery(customerGalleryRef, -280)}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => scrollGallery(customerGalleryRef, 280)}
                  >
                    ›
                  </button>
                </div>
                <p className="zca-gallery-hint">
                  Swipe horizontally or use the arrows to explore the app screens.
                </p>
              </div>
            </div>
          )}

          {activeRole === 'partner' && (
            <div
              className="zca-role-panel"
              id="zcaPartnerPanel"
              role="tabpanel"
              aria-labelledby="zcaPartnerTab"
            >
              <div className="zca-role-intro partner">
                <div>
                  <span className="zca-role-eyebrow">For chefs &amp; staff</span>
                  <h3>Discover opportunities and manage your work with Zomocook.</h3>
                  <p>
                    Review job details, manage trials, check client information, respond to offers
                    and follow your hiring history.
                  </p>
                </div>
                <span className="zca-role-pill">Partner experience</span>
              </div>

              <div className="zca-role-features">
                {PARTNER_FEATURES.map((feat) => (
                  <article key={feat.title} className="zca-role-feature">
                    <span className="zca-role-feature-icon">{feat.icon}</span>
                    <div>
                      <h4>{feat.title}</h4>
                      <p>{feat.desc}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="zca-role-gallery-head">
                <div>
                  <h3>Partner App Screenshots</h3>
                  <p>Actual app screens shared by Zomocook.</p>
                </div>
                <span className="zca-role-screen-count">{PARTNER_SCREENS.length} screens</span>
              </div>

              <div className="zca-real-gallery-wrap">
                <div
                  className="zca-real-gallery"
                  ref={partnerGalleryRef}
                  aria-label="Partner App screenshots"
                >
                  {PARTNER_SCREENS.map((shot) => (
                    <article
                      key={shot.label}
                      className={`zca-real-shot ${shot.wide ? 'zca-real-shot-wide' : ''}`}
                    >
                      <div className="zca-real-shot-label">{shot.label}</div>
                      <div className="zca-real-device">
                        <img src={shot.src} alt={shot.alt} loading="lazy" />
                      </div>
                      <p>{shot.caption}</p>
                    </article>
                  ))}
                </div>
                <div className="zca-gallery-controls">
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() => scrollGallery(partnerGalleryRef, -280)}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => scrollGallery(partnerGalleryRef, 280)}
                  >
                    ›
                  </button>
                </div>
                <p className="zca-gallery-hint">
                  Swipe horizontally or use the arrows to explore the app screens.
                </p>
              </div>
            </div>
          )}

          <p className="zca-screen-privacy-note">
            Personal names, phone numbers and address details in the example screenshots are
            obscured for privacy.
          </p>
        </div>
      </section>

      {/* Why Zomocook is different */}
      <section className="zca-section alt">
        <div className="zca-wrap zca-diff">
          <div className="zca-diff-panel">
            <span className="zca-eyebrow">Why Zomocook is different</span>
            <h3>Hospitality-focused hiring, not a generic job board.</h3>
            <p>
              From home cooks to restaurant kitchen teams, Zomocook is designed around the roles,
              cuisines and hiring steps commonly needed by households and hospitality businesses.
            </p>
          </div>
          <div className="zca-diff-list">
            <div className="zca-diff-item">
              <span className="zca-diff-check">✓</span>
              <div>
                <h3>Designed for hospitality roles</h3>
                <p>
                  Cook, chef, commis, waiter, helper, captain, manager and other relevant staff
                  categories.
                </p>
              </div>
            </div>
            <div className="zca-diff-item">
              <span className="zca-diff-check">✓</span>
              <div>
                <h3>Domestic and commercial needs</h3>
                <p>
                  Use one platform for home cook requirements and hotel, restaurant or café staffing.
                </p>
              </div>
            </div>
            <div className="zca-diff-item">
              <span className="zca-diff-check">✓</span>
              <div>
                <h3>Self-hiring or dedicated support</h3>
                <p>
                  Choose app-led candidate selection or a service package with Zomocook HR
                  coordination.
                </p>
              </div>
            </div>
            <div className="zca-diff-item">
              <span className="zca-diff-check">✓</span>
              <div>
                <h3>Trial and joining workflow</h3>
                <p>
                  Coordinate trials, offers and digital agreements using supported hiring tools.
                </p>
              </div>
            </div>
            <div className="zca-diff-item">
              <span className="zca-diff-check">✓</span>
              <div>
                <h3>Support beyond profile discovery</h3>
                <p>
                  Access package-based replacement support and hiring assistance where applicable.
                </p>
              </div>
            </div>
            <div className="zca-diff-item">
              <span className="zca-diff-check">✓</span>
              <div>
                <h3>Multiple hiring situations</h3>
                <p>
                  Explore permanent staffing, temporary requirements and private chef service
                  options.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-step Get Started */}
      <section className="zca-section alt">
        <div className="zca-wrap">
          <div className="zca-head">
            <span className="zca-kicker">Get started</span>
            <h2>How to Start Using the Zomocook App</h2>
            <p>
              Download the Android app and follow the hiring steps that match your requirement.
            </p>
          </div>
          <div className="zca-steps">
            <article className="zca-step">
              <div className="zca-step-number">01</div>
              <h3>Download the App</h3>
              <p>Install Zomocook from Google Play on your Android phone.</p>
            </article>
            <article className="zca-step">
              <div className="zca-step-number">02</div>
              <h3>Sign In &amp; Share Need</h3>
              <p>Access your account and submit your domestic or commercial staff requirement.</p>
            </article>
            <article className="zca-step">
              <div className="zca-step-number">03</div>
              <h3>Review &amp; Shortlist</h3>
              <p>Explore relevant candidate profiles and coordinate interviews or trials.</p>
            </article>
            <article className="zca-step">
              <div className="zca-step-number">04</div>
              <h3>Manage Hiring</h3>
              <p>Use available tools for offers, agreements and package-based support requests.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Store CTA Banner */}
      <section className="zca-section">
        <div className="zca-wrap">
          <div className="zca-store-banner">
            <div>
              <h2>Ready to manage hiring with Zomocook?</h2>
              <p>
                Download the Android app to post a requirement, review candidate profiles and
                coordinate hiring steps. Prefer personal assistance? You can also submit your
                requirement through our website.
              </p>
            </div>
            <div className="zca-store-actions">
              <a
                className="zca-btn zca-btn-play"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                ▶ &nbsp; Google Play
              </a>
              <Link className="zca-btn zca-btn-ghost" href="/">
                Submit Requirement
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="zca-section alt">
        <div className="zca-wrap">
          <div className="zca-head">
            <span className="zca-kicker">Need help?</span>
            <h2>Frequently Asked Questions</h2>
            <p>Useful details about downloading and using the Zomocook app.</p>
          </div>
          <div className="zca-faq">
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
