"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Swal from 'sweetalert2';
import {
  GraduationCap,
  ChefHat,
  Flame,
  TrendingUp,
  Home,
  Briefcase,
  Award,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Clock,
  Users
} from 'lucide-react';
import OtpPhoneField from '@/components/forms/OtpPhoneField';

const POSSIBILITIES = [
  {
    title: 'Build a Hospitality Career',
    desc: 'Prepare for high-demand chef & kitchen roles in hotels, restaurants, cafes, and cloud kitchens.',
    icon: Briefcase
  },
  {
    title: 'Start Your Food Business',
    desc: 'Learn recipes, food costing, hygiene, and menu execution to launch your own café, cart, or cloud kitchen.',
    icon: TrendingUp
  },
  {
    title: 'Become a Better Home Cook',
    desc: 'Master everyday Indian and multicuisine cooking with restaurant-grade taste and presentation.',
    icon: Home
  }
];

const MASTER_COURSES = [
  {
    title: 'Professional Chef Master Course',
    duration: '8–12 Weeks',
    level: 'Career Track',
    desc: 'Complete multi-cuisine culinary training covering North Indian, Chinese, Continental, Tandoor, food costing & kitchen SOPs.',
    img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Momos Master Course',
    duration: '1–2 Weeks',
    level: 'Startup Special',
    desc: 'Steamed, tandoori, kurkure & gravy momos with signature red/green chutneys and commercial batch prep.',
    img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Fast Food Master Course',
    duration: '2–4 Weeks',
    level: 'QSR & Cafe',
    desc: 'Burgers, pizzas, pasta, sandwiches, wraps, fries, and Indo-Chinese street favourites for fast-service outlets.',
    img: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Biryani Master Course',
    duration: '2 Weeks',
    level: 'Specialty',
    desc: 'Awadhi, Hyderabadi, Muradabadi & Kolkata Dum Biryani techniques with raita, salan, and bulk deg prep.',
    img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'South Indian Master Course',
    duration: '2 Weeks',
    level: 'Specialty',
    desc: 'Crispy dosa batter fermentation, idli, vada, uttapam, authentic sambar, and multiple chutneys.',
    img: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Tandoor Master Course',
    duration: '3 Weeks',
    level: 'High Demand',
    desc: 'Naan, kulcha, tandoori roti, paneer tikka, kebabs, marinades, and live tandoor temperature control.',
    img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: 'Home Cook Master Course',
    duration: '2–4 Weeks',
    level: 'Personal & Domestic',
    desc: 'Hygienic daily Indian meals, tiffin prep, healthy recipes, and smart kitchen management.',
    img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80'
  }
];

const OUTCOMES = [
  { title: 'Explore Job Opportunities', desc: 'Get placement assistance across ZomoCook’s 15,500+ hospitality partners & homes.', href: '/join-as-chef' },
  { title: 'Plan a Food Startup', desc: 'Launch your own cloud kitchen, food cart, or café with menu & costing clarity.', href: '/contact' },
  { title: 'Improve Personal Cooking', desc: 'Cook healthier, tastier meals with professional kitchen discipline.', href: '/what-we-do' }
];

export default function TrainingPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [course, setCourse] = useState(MASTER_COURSES[0].title);
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const selectCourseAndScroll = (courseTitle: string) => {
    setCourse(courseTitle);
    document.getElementById('training-enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone.trim())) {
      setStatus('error');
      setErrorMsg('Please enter your Full Name and valid 10-digit Mobile Number.');
      return;
    }
    if (!phoneVerified) {
      setStatus('error');
      setErrorMsg('Please verify your Mobile Number via OTP first.');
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
          city: city.trim(),
          queryCategory: 'Culinary Training Programme',
          notes: `Course: ${course}${notes.trim() ? ` | Notes: ${notes.trim()}` : ''}`,
          sourceType: `Culinary Training Enquiry (${course})`,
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
        setCity('');
        setNotes('');
        Swal.fire({
          icon: 'success',
          title: 'Training Enquiry Received!',
          text: `Thank you ${submittedName}. Our culinary training counsellor will contact you shortly.`,
          confirmButtonColor: '#2563eb'
        });
      } else {
        setStatus('error');
        setErrorMsg(data.message || 'Failed to submit enquiry.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#172b4d]">
      {/* HERO */}
      <section className="pt-[145px] pb-16 lg:pt-[155px] lg:pb-20 bg-gradient-to-br from-[#082d61] via-[#062e66] to-[#03152f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 text-[11px] font-extrabold tracking-widest uppercase mb-5">
              <GraduationCap className="w-3.5 h-3.5 text-[#ffd85c]" />
              ZomoCook Culinary Academy
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.1] tracking-tight mb-4">
              Learn Practical Skills. <span className="text-[#ffd85c]">Build Your Future.</span>
            </h1>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
              Hands-on culinary &amp; hospitality training designed by experienced chefs — whether you want a hotel career, a food startup, or master home cooking.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#master-courses"
                className="px-6 py-3.5 rounded-xl bg-[#ffd85c] hover:bg-[#fcd34d] text-[#082d61] text-xs sm:text-sm font-black shadow-lg inline-flex items-center gap-2"
              >
                <span>Explore Master Courses</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/training/train-your-staff"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold"
              >
                Train Your Restaurant Staff →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=85"
                alt="Culinary Training Kitchen"
                className="w-full h-[350px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 rounded-2xl p-4 text-slate-900 flex items-center justify-between">
                <div>
                  <strong className="text-sm font-black text-[#082d61] block">100% Practical Kitchen Training</strong>
                  <span className="text-[11px] text-slate-500 font-semibold">Live equipment, recipes &amp; certification</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold">7 Courses</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ONE SKILL, DIFFERENT CAREER POSSIBILITIES */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">One Skill. Different Career Possibilities.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {POSSIBILITIES.map((p) => {
              const IconComp = p.icon;
              return (
                <div key={p.title} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#082d61] flex items-center justify-center mb-3">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-black text-slate-900 mb-1.5">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MASTER COURSES */}
      <section id="master-courses" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Explore Our Culinary Master Courses</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">Choose a specialized track or complete professional chef program.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MASTER_COURSES.map((c) => (
              <div key={c.title} className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-xs hover:shadow-lg transition-all flex flex-col">
                <div className="relative h-44 bg-slate-100">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#082d61] text-white text-[10px] font-extrabold">
                    {c.level}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#e92226] mb-1">
                    <Clock className="w-3.5 h-3.5" /> {c.duration}
                  </div>
                  <h3 className="text-base font-black text-slate-900 mb-2">{c.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-1">{c.desc}</p>
                  <button
                    type="button"
                    onClick={() => selectCourseAndScroll(c.title)}
                    className="w-full py-2.5 rounded-xl bg-[#082d61] hover:bg-[#062e66] text-white text-xs font-extrabold cursor-pointer"
                  >
                    Enquire Now →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT CAN YOU DO AFTER TRAINING + TEAM */}
      <section className="py-16 bg-[#f4f7fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 text-center mb-8">What Can You Do After Training?</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {OUTCOMES.map((o) => (
                <Link key={o.title} href={o.href} className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-md transition-all block">
                  <h3 className="text-sm sm:text-base font-black text-[#082d61] mb-1.5">{o.title}</h3>
                  <p className="text-xs text-slate-600">{o.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4">
              <img src="/mentor.png" alt="Culinary Training Team" className="w-full h-56 object-cover rounded-2xl" />
            </div>
            <div className="md:col-span-8">
              <span className="text-xs font-black uppercase tracking-widest text-[#e92226]">Meet Your Culinary Training Team</span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1 mb-2">Professional Chef Trainer &amp; Industry Mentors</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                Learn directly from seasoned Executive Chefs and Hospitality Trainers who bring real hotel kitchen standards, hygiene discipline, and menu mastery into every session.
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-bold text-[#082d61]">
                <span className="px-3 py-1.5 rounded-full bg-blue-50 flex items-center gap-1.5"><Award className="w-3.5 h-3.5" /> Verified Certificate</span>
                <span className="px-3 py-1.5 rounded-full bg-blue-50 flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> Small Practical Batches</span>
                <span className="px-3 py-1.5 rounded-full bg-blue-50 flex items-center gap-1.5"><Flame className="w-3.5 h-3.5" /> Live Kitchen Practice</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING ENQUIRY FORM */}
      <section id="training-enquiry" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg">
            <div className="text-center mb-6">
              <span className="text-xs font-black uppercase tracking-widest text-[#e92226]">Admission &amp; Course Enquiry</span>
              <h2 className="text-2xl font-black text-slate-900 mt-1">Book Your Training Consultation</h2>
            </div>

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
                  Training enquiry submitted! Our counselor will call you with batch timings &amp; fee details.
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4 items-start">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#082d61]"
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

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Select Course *</label>
                  <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {MASTER_COURSES.map((c) => (
                      <option key={c.title} value={c.title}>{c.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Your City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Lucknow"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#082d61]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Any Questions (Optional)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred batch timing or career goal..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3.5 rounded-xl bg-[#082d61] hover:bg-[#062e66] text-white text-sm font-black shadow-lg cursor-pointer disabled:opacity-60"
              >
                {status === 'loading' ? 'Submitting...' : 'Submit Training Enquiry →'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
