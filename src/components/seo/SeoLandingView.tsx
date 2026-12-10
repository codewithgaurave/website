"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, PhoneCall, Star, Users } from "lucide-react";
import HotelStaffHiringModal, {
  ServiceTabType,
} from "@/components/modals/HotelStaffHiringModal";
import type { SeoPageEntry } from "@/lib/seoPagesData";

const CITY_LOCALITIES: Record<string, string[]> = {
  Lucknow: [
    "Gomti Nagar",
    "Vibhuti Khand",
    "Aliganj",
    "Kapoorthala",
    "Vikas Nagar",
    "Indira Nagar",
    "Alambagh",
    "Transport Nagar",
    "Sushant Golf City",
    "Hazratganj",
    "Ashiyana",
    "Charbagh",
    "Jankipuram",
    "Mahanagar",
    "Rajajipuram",
  ],
  Delhi: [
    "South Delhi",
    "Rohini",
    "Dwarka",
    "Pitampura",
    "Janakpuri",
    "Lajpat Nagar",
    "Saket",
    "Vasant Kunj",
    "Karol Bagh",
    "Mayur Vihar",
    "Preet Vihar",
    "Rajouri Garden",
  ],
  Noida: [
    "Sector 18",
    "Sector 62",
    "Sector 50",
    "Sector 75",
    "Sector 76",
    "Sector 137",
    "Noida Extension",
    "Greater Noida West",
    "Sector 44",
    "Sector 15",
    "Sector 128",
    "Sector 104",
  ],
  Mumbai: [
    "Andheri West",
    "Bandra",
    "Powai",
    "Juhu",
    "Malad",
    "Goregaon",
    "Borivali",
    "Thane",
    "Lower Parel",
    "Worli",
    "Navi Mumbai",
    "Chembur",
  ],
  Bengaluru: [
    "Koramangala",
    "Indiranagar",
    "Whitefield",
    "HSR Layout",
    "Jayanagar",
    "JP Nagar",
    "Marathahalli",
    "Electronic City",
    "Hebbal",
    "Yelahanka",
    "Malleshwaram",
    "Bellandur",
  ],
  Pune: [
    "Koregaon Park",
    "Kothrud",
    "Viman Nagar",
    "Baner",
    "Wakad",
    "Hinjewadi",
    "Aundh",
    "Hadapsar",
    "Kalyani Nagar",
    "Magarpatta",
    "Shivajinagar",
    "Pimpri-Chinchwad",
  ],
  Hyderabad: [
    "Jubilee Hills",
    "Banjara Hills",
    "Gachibowli",
    "Madhapur",
    "Kondapur",
    "Hitech City",
    "Kukatpally",
    "Begumpet",
    "Secunderabad",
    "Manikonda",
    "Miyapur",
    "Ameerpet",
  ],
  Kolkata: [
    "Salt Lake",
    "New Town",
    "Park Street",
    "Ballygunge",
    "Alipore",
    "Behala",
    "Gariahat",
    "Dum Dum",
    "Tollygunge",
    "Rajarhat",
    "Howrah",
    "Jadavpur",
  ],
};

const OTHER_CITIES = [
  { name: "Delhi", href: "/cook-in-delhi" },
  { name: "Noida", href: "/cook-in-noida" },
  { name: "Kanpur", href: "/cook-in-kanpur" },
  { name: "Agra", href: "/cook-in-agra" },
  { name: "Varanasi", href: "/cook-in-varanasi" },
  { name: "Prayagraj", href: "/cook-in-prayagraj" },
  { name: "Jaipur", href: "/cook-in-jaipur" },
  { name: "Gurugram", href: "/cook-in-gurgaon" },
  { name: "Ghaziabad", href: "/cook-in-ghaziabad" },
  { name: "Mumbai", href: "/cook-in-mumbai" },
  { name: "Pune", href: "/cook-in-pune" },
  { name: "Hyderabad", href: "/cook-in-hyderabad" },
  { name: "Bengaluru", href: "/cook-in-bengaluru" },
  { name: "Chennai", href: "/cook-service-in-chennai" },
  { name: "Kolkata", href: "/cook-in-kolkata" },
];

const SPECIALITIES = [
  {
    title: "North Indian & Homestyle",
    desc: "Everyday family meals and restaurant menus featuring curries, dal, breads, paneer and homestyle dishes.",
  },
  {
    title: "Awadhi & Mughlai Chefs",
    desc: "Regional cooking specialists for biryani, kebabs, korma, rich gravies and traditional menus.",
  },
  {
    title: "Chinese & Indo-Chinese",
    desc: "Experienced wok chefs for noodles, fried rice, starters, momos, stir-fries and café menus.",
  },
  {
    title: "Tandoor Specialists",
    desc: "Skilled tandoor cooks for tandoori roti, naan, kulcha, tikka, kebabs and clay-oven dishes.",
  },
  {
    title: "South Indian Chefs",
    desc: "Trained cooks for crispy dosa, idli, vada, uttapam, sambar and authentic South Indian meals.",
  },
  {
    title: "Continental & Multi-Cuisine",
    desc: "Chefs for hotels, cafés, restaurants and households seeking diverse international & fusion skills.",
  },
];

const WORKFLOW_STEPS = [
  {
    no: "01",
    title: "Share Requirement",
    desc: "Tell us the staff position, location, salary budget, working hours and expected joining date.",
  },
  {
    no: "02",
    title: "Choose Hiring Support",
    desc: "Select the Self-Hiring or Dedicated Service Support model where applicable.",
  },
  {
    no: "03",
    title: "Review Profiles",
    desc: "Review suitable candidate profiles and coordinate interviews or trials where applicable.",
  },
  {
    no: "04",
    title: "Select Candidate",
    desc: "Choose the candidate who best matches your requirements and expectations.",
  },
  {
    no: "05",
    title: "Joining Coordination",
    desc: "Complete the applicable service formalities and coordinate the joining process.",
  },
];

export default function SeoLandingView({ page }: { page: SeoPageEntry }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<ServiceTabType | undefined>(
    page.serviceMode === "homecook" ||
      page.serviceMode === "commercial" ||
      page.serviceMode === "daily" ||
      page.serviceMode === "party"
      ? page.serviceMode
      : undefined
  );

  const openModal = (svc?: ServiceTabType) => {
    setModalService(svc);
    setModalOpen(true);
  };

  const cityLabel = page.city || "India";
  const localities =
    (page.city && CITY_LOCALITIES[page.city]) || [
      "Central City",
      "Residential Sectors",
      "Commercial Hubs",
      "IT & Corporate Parks",
      "Hotel & Restaurant Zones",
      "Gated Societies",
      "PG & Hostel Areas",
      "Nearby Localities",
    ];

  const isExternalCta = Boolean(page.ctaHref && page.ctaHref.startsWith("http"));

  const serviceCards = [
    {
      service: "commercial" as ServiceTabType,
      badge: "♛ Most Trusted",
      title: "Hotel Staff Service",
      desc: `Chef, waiter, helper and kitchen staff for hotels, restaurants, cafés and hospitality businesses${page.city ? ` in ${page.city}` : ""}.`,
      customers: "4,959",
      rating: "4.6",
      photo: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=260&h=260&fit=crop",
      icon: "🏨",
      accent: "from-[#0868d7] to-[#064eb8]",
      cardBg: "from-white to-[#f7fbff] border-[#dcecff]",
      tintBg: "bg-[#dcecff]",
      badgeColor: "text-[#064eb8]",
    },
    {
      service: "homecook" as ServiceTabType,
      badge: "🔥 Trending",
      title: "Home Cook Service",
      desc: `Full-time, live-in and family cook hiring for everyday home cooking${page.city ? ` in ${page.city}` : ""}, subject to availability.`,
      customers: "8,456",
      rating: "4.6",
      photo: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=260&h=260&fit=crop",
      icon: "🏠",
      accent: "from-[#f32838] to-[#d9142b]",
      cardBg: "from-white to-[#fffafb] border-[#ffe1e7]",
      tintBg: "bg-[#ffe1e7]",
      badgeColor: "text-[#d9142b]",
    },
    {
      service: "daily" as ServiceTabType,
      badge: "⚡ Most Liked",
      title: "Daily Basis Staff",
      desc: `Temporary cooking and hospitality staffing for homes, offices, restaurants and businesses${page.city ? ` in ${page.city}` : ""}.`,
      customers: "11,478",
      rating: "4.5",
      photo: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=260&h=260&fit=crop",
      icon: "📅",
      accent: "from-[#09b879] to-[#079966]",
      cardBg: "from-white to-[#fafffd] border-[#d9f8eb]",
      tintBg: "bg-[#d9f8eb]",
      badgeColor: "text-[#079966]",
    },
    {
      service: "party" as ServiceTabType,
      badge: "★ Popular Choice",
      title: "Chef for Occasion",
      desc: `Private chefs for birthdays, house parties, family gatherings and special occasions${page.city ? ` in ${page.city}` : ""}.`,
      customers: "7,688",
      rating: "4.3",
      photo: "https://images.unsplash.com/photo-1555244162-803834f70033?w=260&h=260&fit=crop",
      icon: "✦",
      accent: "from-[#7437e7] to-[#5c20c8]",
      cardBg: "from-white to-[#fdfbff] border-[#ede2ff]",
      tintBg: "bg-[#ede2ff]",
      badgeColor: "text-[#5c20c8]",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#132b4b]">
      {/* ================= 1. HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef5ff] via-[#f8fbff] to-[#fff7f2] pt-32 sm:pt-36 pb-16 lg:pt-40 lg:pb-20">
        <div className="absolute w-[500px] h-[500px] rounded-full border border-[#15549a]/10 -right-36 -top-60 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.08fr_0.92fr] gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#d8e5f6] bg-white rounded-full text-[#15549a] text-[10px] font-extrabold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-[#ff6538]" />
              {page.eyebrow}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.12] tracking-tight text-[#071a32] mt-5 mb-4">
              {page.headline}
            </h1>

            <p className="text-[15px] sm:text-base text-[#536984] max-w-xl leading-relaxed mb-6">
              {page.subheadline}
            </p>

            <div className="flex flex-wrap gap-2.5 my-5">
              {[
                "✓ Domestic & Commercial Hiring",
                "✓ Candidate Screening",
                "✓ Multiple Staff Categories",
                "✓ Hiring Support",
              ].map((pt) => (
                <span
                  key={pt}
                  className="text-[11px] font-extrabold text-[#34516f] bg-white border border-[#e2eaf4] px-3 py-2 rounded-full"
                >
                  {pt}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              {page.ctaHref ? (
                isExternalCta ? (
                  <a
                    href={page.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-extrabold text-xs text-white bg-gradient-to-r from-[#ed252b] to-[#ff6538] shadow-lg shadow-[#ed252b]/20 hover:-translate-y-0.5 transition"
                  >
                    {page.ctaLabel} <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href={page.ctaHref}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-extrabold text-xs text-white bg-gradient-to-r from-[#ed252b] to-[#ff6538] shadow-lg shadow-[#ed252b]/20 hover:-translate-y-0.5 transition"
                  >
                    {page.ctaLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => openModal(undefined)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-extrabold text-xs text-white bg-gradient-to-r from-[#ed252b] to-[#ff6538] shadow-lg shadow-[#ed252b]/20 hover:-translate-y-0.5 transition cursor-pointer"
                >
                  {page.ctaLabel} <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <a
                href={`https://wa.me/919519808734?text=${encodeURIComponent(
                  `Hello Zomocook, I am looking for ${page.headline}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-extrabold text-xs border border-[#cddbed] text-[#15549a] bg-white hover:bg-[#edf4ff] transition"
              >
                WhatsApp Requirement
              </a>
            </div>
          </div>

          <div className="relative p-3 rounded-[34px] bg-gradient-to-br from-[#d9e8fb] to-white shadow-[0_16px_42px_rgba(12,42,78,0.09)]">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1100&q=85"
              alt={page.headline}
              className="w-full h-[320px] sm:h-[390px] object-cover rounded-[25px]"
            />
            <span className="absolute right-6 top-6 bg-[#071a32]/85 text-white px-3.5 py-2 rounded-full text-[10px] font-extrabold backdrop-blur-md">
              Domestic • Commercial • Events
            </span>
            <div className="absolute -left-2 sm:-left-5 bottom-7 bg-white p-4 rounded-2xl shadow-[0_16px_42px_rgba(12,42,78,0.12)] max-w-[220px]">
              <strong className="block text-[#ed252b] text-lg font-extrabold">{cityLabel}</strong>
              <span className="text-[11px] text-[#657791] font-bold">
                Explore cook and hospitality staffing options
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. TRUST STRIP ================= */}
      <section className="bg-white border-b border-[#e3eaf3]">
        <div className="max-w-6xl mx-auto px-5 py-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Domestic", sub: "Home cook requirements" },
            { title: "Commercial", sub: "Hotels & restaurant staffing" },
            { title: "Temporary", sub: "Daily & urgent requirements" },
            { title: "Events", sub: "Private chef enquiries" },
          ].map((item, idx) => (
            <div
              key={item.title}
              className={`text-center px-3 ${idx < 3 ? "lg:border-r border-[#e3eaf3]" : ""}`}
            >
              <strong className="block text-2xl font-extrabold text-[#071a32]">
                {item.title}
              </strong>
              <span className="text-[11px] text-[#657791] font-bold">{item.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 3. ABOUT SPLIT ================= */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-center">
          <div>
            <span className="text-[10px] tracking-[0.15em] uppercase text-[#ed252b] font-extrabold">
              ABOUT ZOMOCOOK {page.city ? `IN ${page.city.toUpperCase()}` : ""}
            </span>
            <h2 className="text-3xl font-extrabold text-[#071a32] mt-2 mb-3">
              {page.headline}
            </h2>
            <p className="text-[13px] text-[#657791] leading-relaxed mb-4">
              {page.description}
            </p>
            <div className="space-y-2 mb-6">
              {page.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2 text-xs text-[#34516f] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#15986a] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-extrabold text-xs bg-[#15549a] text-white hover:bg-[#0d417d] transition"
            >
              Explore Hiring Services
            </a>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-[#0b2b50] to-[#15549a] text-white p-8 rounded-3xl">
            <div className="absolute w-64 h-64 rounded-full border border-white/15 -right-24 -top-24 pointer-events-none" />
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-extrabold uppercase tracking-wider">
              For homes &amp; businesses
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mt-4 mb-3">
              One Platform for Different Hospitality Needs
            </h3>
            <p className="text-[13px] text-[#d6e5f8] leading-relaxed mb-4">
              Submit your requirement for permanent staff, daily-basis assistance or a private
              chef. The hiring process and service support depend on the selected service and
              package.
            </p>
            <p className="text-[13px] text-[#d6e5f8] leading-relaxed">
              <strong>Hiring tip:</strong> Mention your exact {cityLabel} locality, staff
              position, salary budget and expected joining date to help our team shortlist faster.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 4. 4 SERVICE CARDS ================= */}
      <section
        id="services"
        className="relative overflow-hidden bg-gradient-to-br from-[#f4f8ff] via-[#fbfdff] to-[#fff8f7] py-16 lg:py-20"
      >
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5ff] border border-[#deebfb] text-[#1764b6] text-[10px] font-black tracking-widest uppercase">
              Trusted Across {cityLabel}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102b4d] mt-3 mb-2">
              Professional <span className="text-[#ed252b]">Cooking &amp; Staffing</span> Services
            </h2>
            <p className="text-[13px] text-[#687d98] leading-relaxed">
              Hire suitable home cooks, professional chefs and hospitality staff for households,
              hotels, restaurants, cafés and special occasions.
            </p>
            <div className="w-24 h-1 rounded-full bg-gradient-to-r from-[#1764b6] via-[#7d54da] to-[#ed252b] mx-auto mt-4" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {serviceCards.map((c) => (
              <article
                key={c.service}
                className={`relative overflow-hidden flex flex-col justify-between p-5 border rounded-3xl bg-gradient-to-br ${c.cardBg} shadow-[0_13px_32px_rgba(21,56,96,0.07)] hover:-translate-y-1.5 transition`}
              >
                <div>
                  <div className="relative min-h-[104px] flex items-start justify-between">
                    <span
                      className={`inline-flex items-center px-3 py-1.5 rounded-full bg-white/90 border border-white shadow-sm text-[9px] font-black ${c.badgeColor}`}
                    >
                      {c.badge}
                    </span>
                    <div
                      className={`w-24 h-24 p-1 rounded-full border-2 border-white shadow-md ${c.tintBg} shrink-0`}
                    >
                      <img
                        src={c.photo}
                        alt={c.title}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`inline-grid place-items-center w-11 h-9 rounded-full text-white bg-gradient-to-r ${c.accent} text-base mb-2.5 shadow-sm`}
                  >
                    {c.icon}
                  </div>
                  <h3 className="text-[17px] font-extrabold text-[#102b4d] mb-1.5">{c.title}</h3>
                  <p className="text-[11.5px] text-[#637994] leading-relaxed mb-4 min-h-[52px]">
                    {c.desc}
                  </p>
                </div>

                <div>
                  <div className="grid grid-cols-2 gap-3 py-2.5 border-y border-[#dee8f4]">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#6b819d]" />
                      <div>
                        <strong className="block text-sm font-black text-[#102b4d]">
                          {c.customers}
                        </strong>
                        <small className="block text-[9px] text-[#8293a9]">Customers</small>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 border-l border-[#dee8f4] pl-3">
                      <Star className="w-4 h-4 text-[#f5aa16] fill-[#f5aa16]" />
                      <div>
                        <strong className="block text-sm font-black text-[#102b4d]">
                          {c.rating}
                        </strong>
                        <small className="block text-[9px] text-[#8293a9]">Rating</small>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal(c.service)}
                    className={`w-full mt-3 py-2.5 px-4 rounded-full bg-gradient-to-r ${c.accent} text-white text-xs font-black flex items-center justify-center gap-2 shadow-md hover:brightness-110 transition cursor-pointer`}
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="flex justify-center items-center gap-2.5 flex-wrap mt-7">
            {[
              { icon: "✓", text: "Verified Professionals" },
              { icon: "♟", text: "10,000+ Happy Customers" },
              { icon: "★", text: "4.5+ Average Rating" },
            ].map((b) => (
              <span
                key={b.text}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#e7eef8] rounded-full shadow-sm text-[10px] font-extrabold text-[#5f7591]"
              >
                <b className="text-sm text-[#1764b6]">{b.icon}</b> {b.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. SPECIALITIES ================= */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <span className="text-[10px] tracking-[0.15em] uppercase text-[#ed252b] font-extrabold">
              Cuisine &amp; role specialities
            </span>
            <h2 className="text-3xl font-extrabold text-[#071a32] mt-2 mb-2">
              Specialized Cooks &amp; Chefs {page.city ? `in ${page.city}` : ""}
            </h2>
            <p className="text-sm text-[#657791]">
              Share the cuisine or role you need. Zomocook assesses relevant candidate profiles
              based on experience, location and availability.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SPECIALITIES.map((sp) => (
              <article
                key={sp.title}
                className="p-5 rounded-2xl border border-[#e3eaf3] bg-white"
              >
                <h3 className="text-[15px] font-extrabold text-[#071a32] mb-1.5">{sp.title}</h3>
                <p className="text-xs text-[#657791] leading-relaxed">{sp.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 6. 5-STEP WORKFLOW ================= */}
      <section className="py-16 lg:py-20 bg-[#f4f7fb]">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <span className="text-[10px] tracking-[0.15em] uppercase text-[#ed252b] font-extrabold">
              Simple hiring workflow
            </span>
            <h2 className="text-3xl font-extrabold text-[#071a32] mt-2 mb-2">
              How to Hire with Zomocook
            </h2>
            <p className="text-sm text-[#657791]">
              Share your requirement and follow the relevant hiring process for your selected
              service.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {WORKFLOW_STEPS.map((st) => (
              <article
                key={st.no}
                className="bg-white border border-[#e3eaf3] rounded-2xl p-5"
              >
                <div className="w-9 h-9 rounded-xl bg-[#eaf2ff] text-[#15549a] grid place-items-center font-extrabold text-xs mb-4">
                  {st.no}
                </div>
                <h3 className="text-sm font-extrabold text-[#071a32] mb-1.5">{st.title}</h3>
                <p className="text-[11px] text-[#657791] leading-relaxed">{st.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 7. WHY ZOMOCOOK ================= */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[0.85fr_1.15fr] gap-10 items-center">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#0b2b50] to-[#15549a] text-white p-8 rounded-3xl">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-extrabold uppercase tracking-wider">
              Why choose Zomocook?
            </span>
            <h2 className="text-3xl font-extrabold mt-4 mb-3">
              Hiring Support for Homes &amp; Hospitality Businesses
            </h2>
            <p className="text-[13px] text-[#d6e5f8] leading-relaxed mb-6">
              Finding a suitable cook or hospitality professional requires clear job details,
              realistic expectations and coordination. Zomocook helps organise this process
              according to your requirement.
            </p>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-extrabold text-xs text-white bg-gradient-to-r from-[#ed252b] to-[#ff6538]"
            >
              View Hiring Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            {[
              {
                title: "Candidate Screening",
                desc: "Candidate details and profiles are reviewed according to the applicable screening process.",
              },
              {
                title: "Multiple Staff Categories",
                desc: "Explore cooks, chefs, helpers, waiters, captains, managers and housekeeping roles.",
              },
              {
                title: "Cuisine-Specific Hiring",
                desc: "Share cuisine preferences and job requirements to help identify relevant profiles.",
              },
              {
                title: "Hiring Coordination",
                desc: "Get assistance with candidate communication, interviews, trials and joining.",
              },
              {
                title: "Flexible Hiring Models",
                desc: "Choose the level of self-service or dedicated recruitment support that suits your need.",
              },
              {
                title: "Package-Based Support",
                desc: "Replacement assistance is provided according to the selected package and its terms.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="border border-[#e3eaf3] rounded-2xl p-4 bg-white"
              >
                <span className="text-[#15986a] font-black text-base">✓</span>
                <h3 className="text-sm font-extrabold text-[#071a32] my-1">{item.title}</h3>
                <p className="text-[11px] text-[#657791] leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 8. LOCAL SERVICE AREAS ================= */}
      <section className="py-14 bg-[#f4f7fb]">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[10px] tracking-[0.15em] uppercase text-[#ed252b] font-extrabold">
              Local service areas
            </span>
            <h2 className="text-3xl font-extrabold text-[#071a32] mt-2 mb-2">
              Areas We Serve {page.city ? `in ${page.city}` : "Across India"}
            </h2>
            <p className="text-sm text-[#657791]">
              Share your exact locality when submitting a requirement. Availability is checked
              according to the role and candidate network.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {localities.map((loc) => (
              <div
                key={loc}
                className="flex items-center gap-2 bg-white border border-[#e3eaf3] px-3.5 py-3 rounded-xl text-xs font-bold text-[#405873]"
              >
                <span className="text-[#ed252b] text-lg leading-none">•</span>
                <span>{loc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 9. EXPLORE OTHER CITIES ================= */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="relative overflow-hidden p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-[#0b2c52] via-[#15549a] to-[#163e70] text-white">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#ffd85b]">
              Zomocook across India
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-2 mb-2">
              Looking for a Cook or Chef in Another City?
            </h2>
            <p className="text-xs text-[#dce8f7] max-w-2xl leading-relaxed mb-5">
              Explore Zomocook city pages for domestic cooks, professional chefs and hospitality
              staffing across India.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {OTHER_CITIES.map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-xs font-extrabold transition"
                >
                  <span>{c.name}</span>
                  <span className="text-[#ffd85b]">↗</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 10. PACKAGES ================= */}
      <section className="py-14 bg-[#f4f7fb]">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[10px] tracking-[0.15em] uppercase text-[#ed252b] font-extrabold">
              Permanent staffing support
            </span>
            <h2 className="text-3xl font-extrabold text-[#071a32] mt-2 mb-2">
              Choose Your Hiring Support Model
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <article className="bg-white border border-[#e3eaf3] rounded-2xl p-6">
              <span className="inline-block px-3 py-1 rounded-full bg-[#edf4ff] text-[#15549a] text-[10px] font-extrabold uppercase">
                App-led hiring
              </span>
              <h3 className="text-xl font-extrabold text-[#071a32] mt-3 mb-2">
                Self-Hiring Package
              </h3>
              <p className="text-xs text-[#657791] mb-4">
                Manage candidate selection through the Zomocook platform using digital hiring tools.
              </p>
              <ul className="space-y-2 text-xs text-[#405873] mb-5">
                {[
                  "Post job requirements",
                  "View and shortlist candidate profiles",
                  "Coordinate trials through the platform",
                  "Send job offers and sign digital agreements",
                ].map((li) => (
                  <li key={li} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#15986a] stroke-[3]" />
                    <span>{li}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#15549a] text-white text-xs font-extrabold"
              >
                View Self-Hiring Packages →
              </Link>
            </article>

            <article className="bg-white border border-[#e3eaf3] rounded-2xl p-6">
              <span className="inline-block px-3 py-1 rounded-full bg-[#edf4ff] text-[#15549a] text-[10px] font-extrabold uppercase">
                Dedicated recruitment support
              </span>
              <h3 className="text-xl font-extrabold text-[#071a32] mt-3 mb-2">
                Dedicated Service Support
              </h3>
              <p className="text-xs text-[#657791] mb-4">
                Get sourcing and recruitment coordination from the Zomocook HR and Lead Manager
                team.
              </p>
              <ul className="space-y-2 text-xs text-[#405873] mb-5">
                {[
                  "Dedicated Lead Manager and HR support",
                  "Candidate sourcing and shortlisting",
                  "Interview and trial coordination",
                  "Offer, joining and replacement support",
                ].map((li) => (
                  <li key={li} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#15986a] stroke-[3]" />
                    <span>{li}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ed252b] to-[#ff6538] text-white text-xs font-extrabold"
              >
                View Dedicated Packages →
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ================= 11. MORE FROM ZOMOCOOK ================= */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <span className="text-[10px] tracking-[0.15em] uppercase text-[#ed252b] font-extrabold">
              More from Zomocook
            </span>
            <h2 className="text-3xl font-extrabold text-[#071a32] mt-2">
              Explore More Hospitality Services
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: "🎓",
                title: "Culinary Training Courses",
                desc: "Practical courses for aspiring chefs, home cooks and food entrepreneurs.",
                href: "/training",
                cta: "Explore Training →",
              },
              {
                icon: "👨‍🍳",
                title: "Train Your Hotel & Restaurant Staff",
                desc: "Kitchen-team training, service-staff development, SOPs and menu optimisation.",
                href: "/training/train-your-staff",
                cta: "Request Staff Training →",
              },
              {
                icon: "🏨",
                title: "Hotel & Restaurant Projects",
                desc: "Share a new or running hospitality project and the support your business needs.",
                href: "/projects",
                cta: "Explore Projects →",
              },
              {
                icon: "⭐",
                title: "Top Chefs Directory",
                desc: "Explore published chef and hospitality professional profiles and skills.",
                href: "/top-chefs",
                cta: "View Top Chefs →",
              },
              {
                icon: "🤝",
                title: "Permanent Hiring Packages",
                desc: "Compare self-hiring and dedicated recruitment support models.",
                href: "/pricing",
                cta: "View Hiring Packages →",
              },
              {
                icon: "🏆",
                title: "Placement Success",
                desc: "See placement updates and hospitality hiring outcomes shared by Zomocook.",
                href: "/placements",
                cta: "Explore Placements →",
              },
            ].map((m) => (
              <article
                key={m.title}
                className="flex gap-3.5 items-start p-5 border border-[#e3ebf5] rounded-2xl bg-white shadow-sm hover:-translate-y-1 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-[#edf4ff] grid place-items-center text-xl shrink-0">
                  {m.icon}
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#071a32] mb-1">{m.title}</h3>
                  <p className="text-[11px] text-[#6b7e97] leading-relaxed mb-2">{m.desc}</p>
                  <Link href={m.href} className="text-[11px] font-black text-[#14549a] hover:text-[#ed252b]">
                    {m.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 12. FAQS ================= */}
      {page.faqs.length > 0 && (
        <section className="py-14 bg-[#f4f7fb]">
          <div className="max-w-4xl mx-auto px-5">
            <h2 className="text-3xl font-extrabold text-[#071a32] text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {page.faqs.map((f) => (
                <details
                  key={f.q}
                  className="bg-white border border-[#e3eaf3] rounded-2xl px-5 py-4"
                >
                  <summary className="font-extrabold text-sm text-[#071a32] cursor-pointer">
                    {f.q}
                  </summary>
                  <p className="text-xs text-[#657791] mt-2.5 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= 13. BOTTOM CTA BAND ================= */}
      <section className="py-14 pb-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="bg-gradient-to-r from-[#0a2b51] to-[#15549a] rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
                {page.headline}
              </h2>
              <p className="text-xs sm:text-sm text-[#d8e6f7]">
                Tell us what you need for your home, restaurant, hotel or next celebration.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openModal(undefined)}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-[#ed252b] to-[#ff6538] text-white text-xs font-extrabold cursor-pointer"
              >
                Submit Your Requirement →
              </button>
              <a
                href="tel:+919519808734"
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-white text-[#15549a] text-xs font-extrabold"
              >
                <PhoneCall className="w-3.5 h-3.5" /> Call Zomocook
              </a>
            </div>
          </div>
        </div>
      </section>

      <HotelStaffHiringModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={modalService}
      />
    </div>
  );
}
