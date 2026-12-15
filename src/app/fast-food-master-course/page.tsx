'use client';

import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { getApiBaseUrl } from '@/lib/apiConfig';
import { fetchSavedCustomerProfile, saveCustomerProfileLocal } from '@/lib/customerProfileSync';

const COURSES = [
  { name: 'Fast Food Master Course', label: 'Fast Food Master Course – 15 Days', fee: 14999, duration: '15 Days' },
  { name: 'Professional Chef Master Course', label: 'Professional Chef Master Course – 30 Days', fee: 29999, duration: '30 Days' },
  { name: 'Momos Master Course', label: 'Momos Master Course – 5 Days', fee: 4999, duration: '5 Days' },
  { name: 'Biryani Master Course', label: 'Biryani Master Course – 10 Days', fee: 9999, duration: '10 Days' },
  { name: 'South Indian Master Course', label: 'South Indian Master Course – 15 Days', fee: 14999, duration: '15 Days' },
  { name: 'Tandoor Master Course', label: 'Tandoor Master Course – 15 Days', fee: 14999, duration: '15 Days' },
  { name: 'Home Cook Master Course', label: 'Home Cook Master Course – 15 Days', fee: 14999, duration: '15 Days' },
];

const LEARN_CARDS = [
  {
    title: 'Chinese Noodles & Rice',
    desc: 'Veg Hakka, Schezwan and chilli garlic noodles; veg, Schezwan and Manchurian fried rice.',
    img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Momos',
    desc: 'Veg steamed, fried, tandoori and Schezwan momos.',
    img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Starters & Paneer',
    desc: 'Veg Manchurian, crispy corn, honey chilli potato, chilli paneer and Paneer 65.',
    img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Burgers, Fries & Rolls',
    desc: 'Veg and paneer burgers, fries, rolls, wraps and grilled sandwiches.',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Pizza & Garlic Bread',
    desc: 'Margherita, veg, paneer, corn and cheese pizza, plus garlic bread.',
    img: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Pasta & Café Food',
    desc: 'White sauce, red sauce, Alfredo, Arrabbiata, quesadilla, nachos and coleslaw.',
    img: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: '15+ More Dishes',
    desc: 'Vegetable clear soup, crispy veg, hot garlic gravy, Schezwan gravy, cheese fries, garlic bread, nachos & salsa, quesadilla, coleslaw and more.',
    img: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
  },
];

const SYLLABUS_DAYS = [
  { day: 'DAY 01', title: 'Kitchen Foundation + Soup', desc: 'Kitchen safety, hygiene, equipment, knife skills, cutting, mise en place, pan/wok handling and vegetable clear soup.' },
  { day: 'DAY 02', title: 'Chinese Cooking Basics', desc: 'Wok handling, stir-fry, vegetable blanching, cornflour slurry, Chinese seasoning, Schezwan sauce and hot garlic sauce.' },
  { day: 'DAY 03', title: 'Chinese Noodles', desc: 'Veg Hakka noodles, Schezwan noodles and chilli garlic noodles.' },
  { day: 'DAY 04', title: 'Chinese Fried Rice', desc: 'Veg fried rice, Schezwan fried rice and Manchurian fried rice.' },
  { day: 'DAY 05', title: 'Momos', desc: 'Veg steamed momos, fried momos, tandoori momos and Schezwan momos.' },
  { day: 'DAY 06', title: 'Vegetarian Starters', desc: 'Veg Manchurian, crispy corn, honey chilli potato and crispy veg.' },
  { day: 'DAY 07', title: 'Paneer Starters', desc: 'Chilli paneer, Paneer 65, crispy paneer and paneer Manchurian.' },
  { day: 'DAY 08', title: 'Chinese Gravies & Sauces', desc: 'Chilli paneer gravy, Manchurian gravy, hot garlic gravy and Schezwan gravy.' },
  { day: 'DAY 09', title: 'Fries & Fast-Food Snacks', desc: 'French fries, peri peri fries, cheese fries, masala fries and crispy potato.' },
  { day: 'DAY 10', title: 'Burgers', desc: 'Veg burger, aloo tikki burger, paneer burger and cheese burger.' },
  { day: 'DAY 11', title: 'Rolls, Wraps & Sandwiches', desc: 'Veg roll, paneer roll, Schezwan paneer roll, veg wrap, cheese wrap and grilled sandwich.' },
  { day: 'DAY 12', title: 'Pizza', desc: 'Margherita pizza, veg pizza, paneer pizza, corn & cheese pizza and garlic bread.' },
  { day: 'DAY 13', title: 'Pasta', desc: 'White sauce pasta, red sauce pasta, Alfredo, Arrabbiata and pink sauce pasta.' },
  { day: 'DAY 14', title: 'Café / Continental', desc: 'Grilled sandwich, cheese quesadilla, nachos & salsa, coleslaw and veg sauté.' },
  { day: 'DAY 15', title: 'Final Commercial Practical', desc: 'Burger, pizza, pasta, noodles, starters, soup, plating, portion control, costing and order workflow.' },
];

const BENEFITS = [
  { icon: '👨‍🍳', title: 'Practical Hands-on Training', desc: 'Learn by preparing dishes and practising kitchen techniques.' },
  { icon: '🎓', title: 'Expert Trainer Guidance', desc: 'Get guidance from experienced culinary trainers.' },
  { icon: '📜', title: 'Completion Certificate', desc: 'Receive a certificate on successful course completion.' },
  { icon: '💼', title: 'Placement Assistance*', desc: 'Get placement assistance subject to academy policy and opportunities.' },
  { icon: '📊', title: 'Costing & Portion Control', desc: 'Understand portion control and basic food costing in the final practical.' },
  { icon: '🚀', title: 'Business Guidance', desc: 'Get guidance to help you understand fast-food business operations.' },
];

const FAQS = [
  { q: 'How long is the Fast Food Master Course?', a: 'The course duration is 15 days.' },
  { q: 'What type of food is covered?', a: 'This is a vegetarian fast-food programme covering Chinese dishes, momos, starters, paneer, fries, burgers, rolls, sandwiches, pizza, pasta and café/continental items.' },
  { q: 'Is the course practical?', a: 'Yes. The course objective focuses on practical, repeated practice and developing cooking techniques, consistency, presentation and portion control.' },
  { q: 'What is the course fee?', a: 'The listed course fee is ₹14,999. Please confirm the current batch schedule and payment details with the academy.' },
  { q: 'Will I receive a certificate?', a: "A certificate is provided on course completion, as stated in the academy's course information." },
  { q: 'Is placement assistance available?', a: 'Placement assistance is offered subject to academy policy and available opportunities. It is not a guaranteed job placement.' },
  { q: 'Can I get the complete syllabus and batch timing?', a: 'Submit the registration enquiry form and request the detailed syllabus, batch timings and upcoming batch date from the admission team.' },
];

const TRAINING_VIDEOS = [
  { id: 1, label: 'Training Video 1', src: '/videos/fast-food-demo-1.mp4' },
  { id: 2, label: 'Training Video 2', src: '/videos/fast-food-demo-2.mp4' },
];

export default function FastFoodMasterCoursePage() {
  const API_BASE = getApiBaseUrl();
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);

  // 3-Step Registration State
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [address, setAddress] = useState('');

  const [selectedCourse, setSelectedCourse] = useState(COURSES[0].name);
  const [joining, setJoining] = useState('Upcoming Batch');
  const [purpose, setPurpose] = useState('');
  const [agree, setAgree] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const courseObj = COURSES.find((c) => c.name === selectedCourse) || COURSES[0];
  const seatAdvance = 500;
  const remainingFee = Math.max(0, courseObj.fee - seatAdvance);

  const handleSendOtp = async () => {
    const cleanPhone = mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      Swal.fire({ icon: 'warning', title: 'Invalid Mobile Number', text: 'Please enter a valid 10-digit Indian mobile number.' });
      return;
    }
    setSendingOtp(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone }),
      });
      const data = await res.json();
      if (data.success) {
        setOtpSent(true);
        setOtpVerified(false);
        Swal.fire({
          icon: 'success',
          title: 'OTP Sent!',
          text: `We have sent a 6-digit OTP to ${cleanPhone.slice(0, 3)}*****${cleanPhone.slice(-2)}.`,
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({ icon: 'error', title: 'OTP Failed', text: data.message || 'Could not send OTP.' });
      }
    } catch {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Unable to send OTP right now. Please try again.' });
    } finally {
      setSendingOtp(false);
    }
  };

  const handleVerifyOtp = async () => {
    const cleanPhone = mobile.replace(/\D/g, '');
    if (!/^\d{4,6}$/.test(otp.trim())) {
      Swal.fire({ icon: 'warning', title: 'Invalid OTP', text: 'Please enter the 6-digit OTP sent to your mobile.' });
      return;
    }
    setVerifyingOtp(true);
    try {
      const res = await fetch(`${API_BASE}/api/users/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, otp: otp.trim(), source: 'web' }),
      });
      const data = await res.json();
      if (data.success) {
        setOtpVerified(true);
        if (data.token && typeof window !== 'undefined') {
          localStorage.setItem('zomocook_token', data.token);
          localStorage.setItem('userToken', data.token);
        }
        const saved = await fetchSavedCustomerProfile(API_BASE, cleanPhone, data.token, data.user);
        if (saved.name) setFullName((p) => p.trim() || saved.name || '');
        if (saved.address) setAddress((p) => p.trim() || saved.address || '');
        Swal.fire({
          icon: 'success',
          title: 'Mobile Verified!',
          text: saved.name ? `Welcome back, ${saved.name}!` : 'Mobile number verified successfully.',
          timer: 1800,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({ icon: 'error', title: 'Incorrect OTP', text: data.message || 'Invalid OTP. Please try again.' });
      }
    } catch {
      Swal.fire({ icon: 'error', title: 'Error', text: 'OTP verification failed. Please try again.' });
    } finally {
      setVerifyingOtp(false);
    }
  };

  const handleNextStep1 = () => {
    if (fullName.trim().length < 2) {
      Swal.fire({ icon: 'warning', title: 'Name Required', text: 'Please enter your full name.' });
      return;
    }
    const cleanPhone = mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      Swal.fire({ icon: 'warning', title: 'Mobile Required', text: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    if (!otpVerified) {
      Swal.fire({ icon: 'warning', title: 'Verify Mobile Number', text: 'Please verify your mobile number using OTP before continuing.' });
      return;
    }
    if (!address.trim()) {
      Swal.fire({ icon: 'warning', title: 'Address Required', text: 'Please enter your full address.' });
      return;
    }
    setStep(2);
  };

  const handleNextStep2 = () => {
    if (!purpose) {
      Swal.fire({ icon: 'warning', title: 'Select Purpose', text: 'Please select your purpose of training.' });
      return;
    }
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agree) {
      Swal.fire({ icon: 'warning', title: 'Confirmation Required', text: 'Please accept the confirmation checkbox before submitting.' });
      return;
    }
    const cleanPhone = mobile.replace(/\D/g, '');
    saveCustomerProfileLocal(cleanPhone, { name: fullName.trim(), address: address.trim() });

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName.trim(),
          phone: cleanPhone,
          subject: `Training Enquiry: ${courseObj.name} (${courseObj.duration})`,
          message: `Course: ${courseObj.name} (${courseObj.duration}) | Fee: ₹${courseObj.fee} | Seat Booking Advance: ₹${seatAdvance} | Remaining: ₹${remainingFee} | Preferred Joining: ${joining} | Purpose: ${purpose} | Address: ${address.trim()} | Chef Kit & Daily Study Materials Included`,
          source: 'website-training',
        }),
      });
      const data = await res.json();
      if (data.success !== false) {
        await Swal.fire({
          icon: 'success',
          title: 'Registration Enquiry Submitted!',
          text: `Thank you ${fullName.trim()}! Our Zomocook Culinary Academy team will contact you shortly with batch timing and admission details.`,
          confirmButtonColor: '#e86d0b',
        });
        setStep(1);
        setAgree(false);
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err: any) {
      Swal.fire({
        icon: 'error',
        title: 'Submission Failed',
        text: err?.message || 'Unable to submit registration right now. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#172033] pb-16 sm:pb-0">
      {/* HERO */}
      <section className="relative overflow-hidden text-white bg-gradient-to-br from-[#0d152c] via-[#19284b] to-[#25345a] pt-36 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-[1160px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/20 bg-white/10 text-[#ffe0c2] text-xs font-extrabold tracking-wider uppercase">
              ✦ Admissions Enquiry Open
            </div>
            <h1 className="mt-5 mb-4 text-4xl sm:text-5xl lg:text-[62px] font-black leading-[1.05] tracking-tight">
              Master the Art of <span className="text-[#ff8a24]">Fast Food</span> in 15 Days
            </h1>
            <p className="text-[#d5dced] text-base sm:text-[17px] max-w-[610px] mb-7">
              Learn to prepare popular vegetarian fast-food favourites with practical kitchen training—from Chinese noodles and momos to burgers, pizza, pasta and café-style dishes.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#register"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 bg-[#ff8a24] hover:bg-[#ff9b43] text-[#171717] font-extrabold text-sm shadow-lg transition"
              >
                Quick Registration →
              </a>
              <a
                href="#syllabus"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 border border-white/45 text-white hover:bg-white hover:text-[#10182f] font-bold text-sm transition"
              >
                Explore Syllabus
              </a>
            </div>
            <div className="flex flex-wrap gap-5 mt-8 text-[#e5eaf5] text-[13px] font-semibold">
              <span><b className="text-[#ff8a24]">✓</b> 15-day course</span>
              <span><b className="text-[#ff8a24]">✓</b> Hands-on practice</span>
              <span><b className="text-[#ff8a24]">✓</b> Certificate on completion</span>
            </div>
          </div>

          {/* HERO RIGHT CARD WITH 2 WHATSAPP TRAINING VIDEOS */}
          <div className="relative rounded-[28px] overflow-hidden bg-[#0b1226] border border-white/20 shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 bg-[#10182f] border-b border-white/10">
              <span className="text-xs font-extrabold text-[#ffe0c2] uppercase tracking-wider">
                🎥 Academy Training Preview
              </span>
              <div className="flex gap-1.5">
                {TRAINING_VIDEOS.map((vid, idx) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideoIdx(idx)}
                    className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition cursor-pointer ${
                      activeVideoIdx === idx
                        ? 'bg-[#ff8a24] text-[#171717]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    Video {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative aspect-[16/10] sm:aspect-[16/11] bg-black">
              <video
                key={TRAINING_VIDEOS[activeVideoIdx].src}
                src={TRAINING_VIDEOS[activeVideoIdx].src}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-5 py-4 bg-gradient-to-r from-[#0d152c] to-[#172342] flex items-center justify-between gap-3">
              <div>
                <strong className="block text-base sm:text-lg font-extrabold text-white">
                  Fast Food Master Course
                </strong>
                <small className="text-[#d9e0ef] text-xs">
                  15-Day Vegetarian Training Programme • {TRAINING_VIDEOS[activeVideoIdx].label}
                </small>
              </div>
              <div className="bg-[#ff8a24] text-[#1c1c1c] px-3.5 py-2 rounded-xl font-black text-sm whitespace-nowrap">
                ₹14,999/-
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="relative z-10 -mt-7 px-5">
        <div className="max-w-[1160px] mx-auto grid grid-cols-2 sm:grid-cols-4 bg-white rounded-2xl shadow-xl py-6 px-4 border border-[#e8eaf0]">
          {[
            ['15 Days', 'Course Duration'],
            ['100%', 'Practical Focus'],
            ['Veg', 'Course Menu'],
            ['₹14,999', 'Course Fee'],
          ].map(([val, lbl], i) => (
            <div key={lbl} className={`text-center px-3 py-1 ${i < 3 ? 'sm:border-r border-[#e8eaf0]' : ''}`}>
              <strong className="block text-[#10182f] text-xl sm:text-2xl font-black">{val}</strong>
              <span className="text-[#667085] text-xs font-bold">{lbl}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 items-center">
          <div
            className="min-h-[320px] sm:min-h-[420px] rounded-[22px] shadow-xl bg-cover bg-center"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1100&q=85")' }}
          />
          <div>
            <div className="text-[#e86d0b] text-xs font-black tracking-widest uppercase">About the programme</div>
            <h2 className="mt-2 mb-3 text-[#10182f] text-3xl sm:text-4xl font-black tracking-tight">
              Build Practical Fast-Food Cooking Skills
            </h2>
            <p className="text-[#667085] text-[15px] leading-relaxed">
              The Zomocook 15-Day Vegetarian Fast Food Course is designed to help students develop practical, commercial and job-oriented cooking skills. Training focuses on technique, repeated practice, consistency, presentation and portion control.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#39445a]">
              {[
                'Learn kitchen foundation, hygiene, equipment handling and knife skills.',
                'Practise preparing a range of popular vegetarian fast-food dishes.',
                'Understand sauces, gravies, seasoning and cooking techniques.',
                'Work on plating, portion control, costing and order workflow.',
                'Receive a course completion certificate and placement assistance as per academy policy.',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#e7f6ef] text-[#16845b] font-black text-xs grid place-items-center shrink-0 mt-0.5">
                    ✓
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BOTH VIDEOS SHOWCASE */}
      <section className="py-14 bg-[#f7f8fb] border-y border-[#e8eaf0]">
        <div className="max-w-[1160px] mx-auto px-5">
          <div className="max-w-[720px] mx-auto text-center mb-9">
            <div className="text-[#e86d0b] text-xs font-black tracking-widest uppercase">Inside our training kitchen</div>
            <h2 className="mt-2 mb-2 text-[#10182f] text-3xl sm:text-4xl font-black tracking-tight">
              Watch Practical Training Clips
            </h2>
            <p className="text-[#667085] text-sm sm:text-base">
              See real hands-on kitchen practice sessions from Zomocook Culinary Training Academy.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TRAINING_VIDEOS.map((vid) => (
              <div key={vid.id} className="rounded-2xl overflow-hidden bg-[#0b1226] border border-[#e8eaf0] shadow-lg">
                <div className="aspect-video bg-black">
                  <video src={vid.src} controls playsInline preload="metadata" className="w-full h-full object-cover" />
                </div>
                <div className="px-4 py-3 bg-white flex items-center justify-between">
                  <span className="font-extrabold text-sm text-[#10182f]">{vid.label}</span>
                  <span className="text-xs font-bold text-[#e86d0b]">15-Day Fast Food Course</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU'LL LEARN */}
      <section id="learn" className="py-16 sm:py-20 bg-[#fffaf4]">
        <div className="max-w-[1160px] mx-auto px-5">
          <div className="max-w-[720px] mx-auto text-center mb-10">
            <div className="text-[#e86d0b] text-xs font-black tracking-widest uppercase">Course highlights</div>
            <h2 className="mt-2 mb-3 text-[#10182f] text-3xl sm:text-4xl font-black tracking-tight">
              What Will You Learn?
            </h2>
            <p className="text-[#667085]">Explore key food categories covered during the 15-day practical training programme.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {LEARN_CARDS.map((card) => (
              <article key={card.title} className="bg-white border border-[#f0e9df] rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition">
                <img loading="lazy" src={card.img} alt={card.title} className="w-full h-36 sm:h-48 object-cover" />
                <div className="p-4 sm:p-5">
                  <h3 className="text-sm sm:text-lg font-extrabold text-[#10182f] mb-1">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-[#667085]">{card.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SYLLABUS */}
      <section id="syllabus" className="py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-5">
          <div className="max-w-[720px] mx-auto text-center mb-10">
            <div className="text-[#e86d0b] text-xs font-black tracking-widest uppercase">Day-by-day learning plan</div>
            <h2 className="mt-2 mb-3 text-[#10182f] text-3xl sm:text-4xl font-black tracking-tight">
              Complete 15-Day Course Syllabus
            </h2>
            <p className="text-[#667085]">A structured learning journey from kitchen foundations to a final commercial practical.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] gap-9 items-start">
            <aside className="lg:sticky lg:top-28 p-7 bg-[#10182f] text-white rounded-[22px]">
              <span className="inline-block px-3 py-1 rounded-full border border-white/20 bg-white/10 text-[#ffe0c2] text-[11px] font-extrabold uppercase">
                15-Day Programme
              </span>
              <h3 className="text-2xl font-black mt-3 mb-2">Learn. Practise. Improve.</h3>
              <p className="text-[#c6d0e4] text-sm">
                Build skills through guided practice across Chinese cooking, snacks, burgers, pizza, pasta and café-style food.
              </p>
              <div className="my-6 p-4 rounded-xl bg-white/10">
                <span className="text-xs text-[#c6d0e4] block">Course fee</span>
                <strong className="text-3xl font-black text-[#ff8a24]">₹14,999/-</strong>
                <span className="text-xs text-[#c6d0e4] block mt-0.5">15 days • Vegetarian menu</span>
              </div>
              <a href="#register" className="w-full inline-flex items-center justify-center rounded-full py-3.5 bg-[#ff8a24] text-[#171717] font-extrabold text-sm">
                Enquire for Admission →
              </a>
            </aside>
            <div className="grid gap-2.5">
              {SYLLABUS_DAYS.map((d) => (
                <article key={d.day} className="grid grid-cols-[54px_1fr] sm:grid-cols-[65px_1fr] gap-3 sm:gap-4 items-start p-4 border border-[#e8eaf0] rounded-2xl bg-white">
                  <div className="w-12 h-12 sm:w-[51px] sm:h-[51px] grid place-items-center bg-[#fff0e2] text-[#c45b06] rounded-xl text-[11px] font-black text-center">
                    {d.day}
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#10182f] mb-1">{d.title}</h3>
                    <p className="text-xs sm:text-[13px] text-[#667085]">{d.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 sm:py-20 bg-[#f7f8fb]">
        <div className="max-w-[1160px] mx-auto px-5">
          <div className="max-w-[720px] mx-auto text-center mb-10">
            <div className="text-[#e86d0b] text-xs font-black tracking-widest uppercase">Your learning experience</div>
            <h2 className="mt-2 mb-3 text-[#10182f] text-3xl sm:text-4xl font-black tracking-tight">
              Why Train with Zomocook?
            </h2>
            <p className="text-[#667085]">Build practical skills with guidance designed around real kitchen tasks.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {BENEFITS.map((b) => (
              <article key={b.title} className="p-5 sm:p-6 bg-white border border-[#e8eaf0] rounded-2xl">
                <div className="w-11 h-11 grid place-items-center rounded-xl bg-[#fff0e2] text-xl mb-3.5">{b.icon}</div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#10182f] mb-1">{b.title}</h3>
                <p className="text-xs sm:text-[13px] text-[#667085]">{b.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEES */}
      <section id="fees" className="py-16 sm:py-20 bg-gradient-to-br from-[#111a34] to-[#202f55] text-white">
        <div className="max-w-[1160px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[#ffb56f] text-xs font-black tracking-widest uppercase">Admission enquiry</div>
            <h2 className="mt-2 mb-3 text-3xl sm:text-4xl font-black tracking-tight">
              Start Your Fast-Food Culinary Journey
            </h2>
            <p className="text-[#d0d8e8] text-sm sm:text-base leading-relaxed">
              Take the next step towards building practical cooking skills. Submit the quick registration form and our team can share batch timing, upcoming batch date and admission details.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-[#e5eaf5]">
              <li>✓ 15-day vegetarian fast-food course</li>
              <li>✓ Practical menu and final commercial practical</li>
              <li>✓ Course completion certificate</li>
            </ul>
          </div>
          <div className="p-7 sm:p-8 rounded-[22px] bg-white text-[#172033] shadow-2xl">
            <span className="inline-block px-3 py-1 bg-[#e7f6ef] text-[#16845b] rounded-full text-[11px] font-black uppercase">
              Fast Food Master Course
            </span>
            <div className="text-4xl sm:text-[45px] font-black text-[#10182f] mt-4 mb-1 tracking-tight">₹14,999/-</div>
            <div className="text-xs text-[#667085]">15 Days • Vegetarian Fast Food Training</div>
            <ul className="my-6 space-y-2.5 text-sm text-[#485268]">
              <li><b className="text-[#16845b]">✓</b> Practical cooking training</li>
              <li><b className="text-[#16845b]">✓</b> Industry expert trainer guidance</li>
              <li><b className="text-[#16845b]">✓</b> Certificate on completion</li>
              <li><b className="text-[#16845b]">✓</b> Placement assistance*</li>
              <li><b className="text-[#16845b]">✓</b> Business guidance</li>
            </ul>
            <a href="#register" className="w-full inline-flex items-center justify-center rounded-full py-3.5 bg-[#ff8a24] hover:bg-[#ff9b43] text-[#171717] font-extrabold text-sm">
              Register Your Interest →
            </a>
            <p className="text-[11px] text-[#667085] mt-3">
              *Placement assistance is subject to academy policy and availability.
            </p>
          </div>
        </div>
      </section>

      {/* 3-STEP REGISTRATION FORM */}
      <section id="register" className="py-16 sm:py-20 bg-[#fffaf4]">
        <div className="max-w-[1160px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
          <div className="pt-2">
            <div className="text-[#e86d0b] text-xs font-black tracking-widest uppercase">Quick admission registration</div>
            <h2 className="mt-2 mb-3 text-[#10182f] text-3xl sm:text-4xl font-black tracking-tight">
              Book Your Course Seat in 3 Simple Steps
            </h2>
            <p className="text-[#667085] text-sm sm:text-base">
              Complete your basic details, choose your course and review your admission summary. A ₹500 advance booking amount is required to reserve your seat.
            </p>
            <div className="mt-6 p-4 border-l-4 border-[#ff8a24] bg-white rounded-r-xl text-xs sm:text-sm text-[#4e586d] shadow-xs">
              <strong>What&apos;s included?</strong>
              <br />
              Chef kit is included in the course. Daily study materials will also be available to support your learning.
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-[22px] shadow-xl border border-[#f0e9df]">
            {/* Stepper */}
            <div className="flex items-center gap-2 mb-7">
              {[
                [1, 'Basic Details'],
                [2, 'Course Details'],
                [3, 'Summary'],
              ].map(([n, lbl], idx) => {
                const num = Number(n);
                const active = step === num;
                const done = step > num;
                return (
                  <React.Fragment key={num}>
                    {idx > 0 && <div className="h-0.5 flex-1 bg-[#e5e8ef]" />}
                    <div className={`flex items-center gap-2 ${active || done ? 'text-[#10182f]' : 'text-[#98a0af]'}`}>
                      <span
                        className={`w-8 h-8 rounded-full grid place-items-center text-xs font-black shrink-0 ${
                          done
                            ? 'bg-[#16845b] text-white'
                            : active
                            ? 'bg-[#10182f] text-white ring-4 ring-[#e8ebf3]'
                            : 'bg-[#edf0f5] text-[#788195]'
                        }`}
                      >
                        {done ? '✓' : num}
                      </span>
                      <small className="text-[11px] font-extrabold whitespace-nowrap">{lbl}</small>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-black text-[#10182f]">Basic Details</h3>
                    <p className="text-xs text-[#667085]">Enter your contact details and verify your mobile number.</p>
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#344054] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full border border-[#d9deea] rounded-xl px-3.5 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#344054] mb-1.5">Mobile Number *</label>
                    <div className="flex gap-2">
                      <input
                        type="tel"
                        maxLength={10}
                        value={mobile}
                        disabled={otpVerified}
                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                        placeholder="10-digit mobile number"
                        className="flex-1 border border-[#d9deea] rounded-xl px-3.5 py-3 text-sm disabled:bg-slate-50"
                      />
                      {!otpVerified ? (
                        <button
                          type="button"
                          disabled={sendingOtp}
                          onClick={handleSendOtp}
                          className="rounded-full px-4 py-2.5 bg-[#ff8a24] hover:bg-[#ff9b43] text-[#171717] font-extrabold text-xs whitespace-nowrap cursor-pointer disabled:opacity-60"
                        >
                          {sendingOtp ? 'Sending...' : otpSent ? 'Resend OTP' : 'Send OTP'}
                        </button>
                      ) : (
                        <span className="inline-flex items-center px-3.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-extrabold">
                          ✓ Verified
                        </span>
                      )}
                    </div>
                  </div>

                  {otpSent && !otpVerified && (
                    <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2">
                      <label className="block text-xs font-extrabold text-[#344054]">Enter 6-Digit OTP *</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          maxLength={6}
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                          placeholder="Enter OTP"
                          className="flex-1 border border-[#d9deea] rounded-xl px-3.5 py-2.5 text-sm bg-white tracking-widest font-bold"
                        />
                        <button
                          type="button"
                          disabled={verifyingOtp}
                          onClick={handleVerifyOtp}
                          className="rounded-full px-4 py-2 bg-[#10182f] text-white font-extrabold text-xs cursor-pointer disabled:opacity-60"
                        >
                          {verifyingOtp ? 'Verifying...' : 'Verify OTP'}
                        </button>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-extrabold text-[#344054] mb-1.5">Full Address *</label>
                    <textarea
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / street, area, city, state and PIN code"
                      className="w-full border border-[#d9deea] rounded-xl px-3.5 py-3 text-sm"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={handleNextStep1}
                      className="rounded-full px-6 py-3 bg-[#ff8a24] hover:bg-[#ff9b43] text-[#171717] font-extrabold text-sm cursor-pointer"
                    >
                      Continue to Course Details →
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-black text-[#10182f]">Course Details</h3>
                    <p className="text-xs text-[#667085]">Choose the course you want to join and tell us your training purpose.</p>
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-[#344054] mb-1.5">Interested Course *</label>
                    <select
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="w-full border border-[#d9deea] rounded-xl px-3.5 py-3 text-sm bg-white"
                    >
                      {COURSES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-[#344054] mb-1.5">Preferred Joining *</label>
                      <select
                        value={joining}
                        onChange={(e) => setJoining(e.target.value)}
                        className="w-full border border-[#d9deea] rounded-xl px-3.5 py-3 text-sm bg-white"
                      >
                        <option value="Upcoming Batch">Upcoming Batch</option>
                        <option value="Immediately">Immediately</option>
                        <option value="Next Month">Next Month</option>
                        <option value="Need to discuss">Need to discuss</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-[#344054] mb-1.5">Purpose of Training *</label>
                      <select
                        value={purpose}
                        onChange={(e) => setPurpose(e.target.value)}
                        className="w-full border border-[#d9deea] rounded-xl px-3.5 py-3 text-sm bg-white"
                      >
                        <option value="">Select your purpose</option>
                        <option value="Self startup">Self startup</option>
                        <option value="For getting jobs">For getting jobs</option>
                        <option value="Personal">Personal</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-between pt-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="rounded-full px-5 py-3 bg-[#eef0f5] text-[#344054] font-extrabold text-sm cursor-pointer"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={handleNextStep2}
                      className="rounded-full px-6 py-3 bg-[#ff8a24] hover:bg-[#ff9b43] text-[#171717] font-extrabold text-sm cursor-pointer"
                    >
                      Review Summary →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-black text-[#10182f]">Registration Summary</h3>
                    <p className="text-xs text-[#667085]">Review your course and seat booking details before submitting.</p>
                  </div>
                  <div className="border border-[#e8eaf0] rounded-2xl p-5 bg-[#fbfcfe] space-y-2.5 text-sm">
                    <div className="pb-3 border-b border-[#e8eaf0]">
                      <span className="text-xs text-[#667085] block">Selected Course</span>
                      <strong className="text-base font-black text-[#10182f]">{courseObj.name}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#edf0f4]">
                      <span className="text-[#667085]">Course Duration</span>
                      <strong className="text-[#10182f]">{courseObj.duration}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#edf0f4]">
                      <span className="text-[#667085]">Course Fee</span>
                      <strong className="text-[#10182f]">₹{courseObj.fee.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#edf0f4] text-[#126344]">
                      <span>Advance for Seat Booking</span>
                      <strong>₹500</strong>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-[#667085]">Remaining Amount</span>
                      <strong className="text-[#10182f]">₹{remainingFee.toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#fff2e6] text-[#92500f] text-xs">
                      The remaining course fee is payable on the course joining date.
                    </div>
                    <div className="p-3 rounded-xl bg-[#edf8f2] text-[#155b40] text-xs">
                      <strong>Included with your course</strong>
                      <ul className="list-disc pl-5 mt-1 space-y-0.5">
                        <li>Chef kit included in the course</li>
                        <li>Daily study materials available</li>
                      </ul>
                    </div>
                  </div>

                  <div className="text-xs text-[#667085] leading-relaxed">
                    <strong>Applicant:</strong> {fullName} <br />
                    <strong>Mobile:</strong> +91 {mobile} <br />
                    <strong>Address:</strong> {address} <br />
                    <strong>Preferred joining:</strong> {joining} · <strong>Purpose:</strong> {purpose}
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-[#586174] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agree}
                      onChange={(e) => setAgree(e.target.checked)}
                      className="w-4 h-4 mt-0.5 accent-[#e86d0b]"
                    />
                    <span>
                      I confirm that the details above are correct and agree to be contacted by Zomocook regarding admission and seat booking.
                    </span>
                  </label>

                  <div className="flex justify-between pt-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="rounded-full px-5 py-3 bg-[#eef0f5] text-[#344054] font-extrabold text-sm cursor-pointer"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="rounded-full px-6 py-3 bg-[#ff8a24] hover:bg-[#ff9b43] text-[#171717] font-extrabold text-sm cursor-pointer disabled:opacity-60"
                    >
                      {submitting ? 'Submitting...' : 'Submit Registration Enquiry →'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section id="faqs" className="py-16 sm:py-20">
        <div className="max-w-[850px] mx-auto px-5">
          <div className="text-center mb-10">
            <div className="text-[#e86d0b] text-xs font-black tracking-widest uppercase">Need to know more?</div>
            <h2 className="mt-2 mb-3 text-[#10182f] text-3xl sm:text-4xl font-black tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-[#667085]">Quick answers about the Fast Food Master Course.</p>
          </div>
          <div className="space-y-2.5">
            {FAQS.map((f) => (
              <details key={f.q} className="border border-[#e8eaf0] rounded-2xl p-4 sm:p-5 bg-white">
                <summary className="cursor-pointer font-extrabold text-[#10182f] text-sm sm:text-[15px]">
                  {f.q}
                </summary>
                <p className="text-[#667085] text-xs sm:text-sm mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-14 bg-[#fff2e6] text-center px-5">
        <div className="text-[#e86d0b] text-xs font-black tracking-widest uppercase">Zomocook Culinary Training Academy</div>
        <h2 className="mt-2 mb-2 text-[#10182f] text-3xl sm:text-4xl font-black tracking-tight">
          Ready to Learn Fast-Food Cooking?
        </h2>
        <p className="text-[#667085] max-w-[620px] mx-auto mb-6 text-sm sm:text-base">
          Register your interest today and speak with our team about the 15-day Fast Food Master Course.
        </p>
        <a
          href="#register"
          className="inline-flex items-center justify-center rounded-full px-7 py-3.5 bg-[#ff8a24] hover:bg-[#ff9b43] text-[#171717] font-extrabold text-sm shadow-lg"
        >
          Quick Registration →
        </a>
      </section>

      {/* MOBILE STICKY CTA */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 p-3 bg-white/95 backdrop-blur border-t border-slate-200">
        <a
          href="#register"
          className="w-full inline-flex items-center justify-center rounded-full py-3 bg-[#ff8a24] text-[#171717] font-extrabold text-sm shadow-md"
        >
          Register for ₹14,999 Course →
        </a>
      </div>
    </div>
  );
}
