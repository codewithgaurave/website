"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

type PlacementRecord = {
  name: string;
  role: string;
  employer: string;
  city: string;
  salary: number;
  month: number;
  year: number;
  date: string;
  photo: string;
};

const PLACEMENTS: PlacementRecord[] = [
  {
    name: "Aarav Singh",
    role: "Executive Chef",
    employer: "Sample Grand Hotel",
    city: "Lucknow",
    salary: 65000,
    month: 12,
    year: 2026,
    date: "06 Dec 2026",
    photo:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=240&h=240&fit=crop&crop=faces",
  },
  {
    name: "Priya Sharma",
    role: "Continental Chef",
    employer: "Sample Bistro & Café",
    city: "Noida",
    salary: 38000,
    month: 11,
    year: 2026,
    date: "22 Nov 2026",
    photo:
      "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=240&h=240&fit=crop&crop=faces",
  },
  {
    name: "Rohit Verma",
    role: "Sous Chef",
    employer: "Sample City Restaurant",
    city: "Lucknow",
    salary: 42000,
    month: 11,
    year: 2026,
    date: "18 Nov 2026",
    photo:
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=240&h=240&fit=crop&crop=faces",
  },
  {
    name: "Neha Patel",
    role: "Restaurant Manager",
    employer: "Sample Hospitality Group",
    city: "Ahmedabad",
    salary: 46000,
    month: 10,
    year: 2026,
    date: "29 Oct 2026",
    photo:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=240&h=240&fit=crop&crop=faces",
  },
  {
    name: "Imran Khan",
    role: "Indian Chef",
    employer: "Sample Heritage Kitchen",
    city: "Jaipur",
    salary: 32000,
    month: 10,
    year: 2026,
    date: "16 Oct 2026",
    photo:
      "https://images.unsplash.com/photo-1574966390493-4f5c6e0c4b33?w=240&h=240&fit=crop&crop=faces",
  },
  {
    name: "Sandeep Yadav",
    role: "Waiter / Steward",
    employer: "Sample Fine Dine",
    city: "Lucknow",
    salary: 16000,
    month: 9,
    year: 2026,
    date: "25 Sep 2026",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&h=240&fit=crop&crop=faces",
  },
  {
    name: "Kavita Rao",
    role: "Home Cook",
    employer: "Private Household – Demo",
    city: "Bengaluru",
    salary: 22000,
    month: 8,
    year: 2026,
    date: "19 Aug 2026",
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=240&h=240&fit=crop&crop=faces",
  },
  {
    name: "Deepak Kumar",
    role: "Kitchen Helper",
    employer: "Sample Cloud Kitchen",
    city: "Kanpur",
    salary: 14000,
    month: 7,
    year: 2025,
    date: "12 Jul 2025",
    photo:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&h=240&fit=crop&crop=faces",
  },
  {
    name: "Manish Das",
    role: "CDP",
    employer: "Sample Business Hotel",
    city: "Kolkata",
    salary: 30000,
    month: 6,
    year: 2025,
    date: "08 Jun 2025",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&h=240&fit=crop&crop=faces",
  },
];

const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MONTHS_FULL = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const JOB_ROLES = [
  "Executive Chef",
  "Head Chef",
  "Sous Chef",
  "CDP",
  "Commis Chef",
  "Indian Chef",
  "Chinese Chef",
  "Continental Chef",
  "Home Cook",
  "Waiter / Steward",
  "Captain",
  "Kitchen Helper",
  "Restaurant Manager",
  "Housekeeping",
];

const HORECA_NETWORK = [
  {
    icon: "🏨",
    title: "Hotels & Resorts",
    desc: "Chef, kitchen and hospitality team recruitment",
  },
  {
    icon: "🍽️",
    title: "Restaurants & Cafés",
    desc: "Kitchen, service and management placements",
  },
  {
    icon: "🥡",
    title: "Cloud Kitchens & Catering",
    desc: "Food production and event staffing support",
  },
  {
    icon: "🏠",
    title: "Domestic Households",
    desc: "Home cooks and personal cooking professionals",
  },
];

export default function PlacementsPage() {
  const [yearFilter, setYearFilter] = useState("all");
  const [monthFilter, setMonthFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [searchFilter, setSearchFilter] = useState("");

  const filteredPlacements = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    return PLACEMENTS.filter(
      (p) =>
        (yearFilter === "all" || String(p.year) === yearFilter) &&
        (monthFilter === "all" || String(p.month) === monthFilter) &&
        (roleFilter === "all" || p.role === roleFilter) &&
        (!q ||
          [p.name, p.role, p.employer, p.city].join(" ").toLowerCase().includes(q))
    ).sort((a, b) => b.year - a.year || b.month - a.month);
  }, [yearFilter, monthFilter, roleFilter, searchFilter]);

  const yearlyCount = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    return PLACEMENTS.filter(
      (p) =>
        (yearFilter === "all" || String(p.year) === yearFilter) &&
        (roleFilter === "all" || p.role === roleFilter) &&
        (!q ||
          [p.name, p.role, p.employer, p.city].join(" ").toLowerCase().includes(q))
    ).length;
  }, [yearFilter, roleFilter, searchFilter]);

  const filterHint = useMemo(() => {
    const parts = [
      yearFilter !== "all" ? yearFilter : "",
      monthFilter !== "all" ? MONTHS_SHORT[Number(monthFilter) - 1] : "",
      roleFilter !== "all" ? roleFilter : "",
    ].filter(Boolean);
    return parts.length > 0 ? parts.join(" · ") : "Choose one or more filters";
  }, [yearFilter, monthFilter, roleFilter]);

  const chartData = useMemo(() => {
    const counts = MONTHS_SHORT.map((name, i) => ({
      name,
      count: PLACEMENTS.filter(
        (p) =>
          (yearFilter === "all" || String(p.year) === yearFilter) &&
          p.month === i + 1 &&
          (roleFilter === "all" || p.role === roleFilter)
      ).length,
    }));
    const max = Math.max(1, ...counts.map((d) => d.count));
    return counts.map((d) => ({
      ...d,
      heightPct: Math.max(5, (d.count / max) * 100),
    }));
  }, [yearFilter, roleFilter]);

  const resetFilters = () => {
    setYearFilter("all");
    setMonthFilter("all");
    setRoleFilter("all");
    setSearchFilter("");
  };

  return (
    <div className="min-h-screen bg-white text-[#14233d]">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b3977] via-[#08254e] to-[#061b38] text-white pt-32 sm:pt-36 pb-20 lg:pt-40 lg:pb-24">
        <div
          className="absolute inset-0 opacity-35 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="absolute -top-16 right-[10%] w-80 h-80 rounded-full bg-[#244f83]/50 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.15fr_0.85fr] gap-11 items-center">
          <div>
            <span className="inline-flex items-center gap-2.5 px-4 py-2 border border-white/25 bg-white/10 rounded-full text-[11px] font-extrabold tracking-widest uppercase text-[#eaf2ff]">
              <span className="w-2 h-2 rounded-full bg-[#ffd65a] ring-4 ring-[#ffd65a]/20" />
              Zomocook · Hospitality Placement Network
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.07] tracking-tight mt-5 mb-4">
              Connecting Hospitality Talent with{" "}
              <span className="text-[#ffd65a]">Great Workplaces.</span>
            </h1>

            <p className="text-base text-[#d8e5f5] max-w-xl leading-relaxed mb-7">
              Explore placement success stories of chefs, cooks, waiters, kitchen helpers and
              hospitality professionals who have found opportunities through Zomocook. Filter
              placements by year, month and job role.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#placements"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-gradient-to-r from-[#ed242b] to-[#ff6536] text-white font-extrabold text-sm shadow-lg shadow-[#ed242b]/30 hover:-translate-y-0.5 transition"
              >
                Explore Placements <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/join-as-chef"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white text-[#12396b] font-extrabold text-sm hover:bg-slate-50 transition"
              >
                Join Zomocook
              </Link>
            </div>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl backdrop-blur-sm">
            <div className="text-xs text-[#d5e4f7] font-extrabold uppercase tracking-wider">
              Hospitality careers · Real opportunities
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-white rounded-2xl p-4 text-[#14233d]">
                <strong className="block text-2xl font-extrabold text-[#ed242b]">12,500+</strong>
                <span className="text-[11px] text-[#64748b] font-bold">Staff placed*</span>
              </div>
              <div className="bg-white rounded-2xl p-4 text-[#14233d]">
                <strong className="block text-2xl font-extrabold text-[#ed242b]">7,500+</strong>
                <span className="text-[11px] text-[#64748b] font-bold">HoReCa partners*</span>
              </div>
              <div className="bg-white rounded-2xl p-4 text-[#14233d]">
                <strong className="block text-2xl font-extrabold text-[#ed242b]">4 Roles</strong>
                <span className="text-[11px] text-[#64748b] font-bold">
                  Kitchen · Service · Management
                </span>
              </div>
              <div className="bg-white rounded-2xl p-4 text-[#14233d]">
                <strong className="block text-2xl font-extrabold text-[#ed242b]">Pan India</strong>
                <span className="text-[11px] text-[#64748b] font-bold">Recruitment network</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS STRIP ================= */}
      <div className="relative z-20 max-w-6xl mx-auto px-5 -mt-7">
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#e3eaf3] rounded-2xl shadow-[0_18px_48px_rgba(18,45,83,0.09)] overflow-hidden">
          <div className="p-5 text-center border-b lg:border-b-0 border-r border-[#e3eaf3]">
            <strong className="block text-2xl font-extrabold text-[#0d3267]">
              {filteredPlacements.length}
            </strong>
            <span className="text-xs text-[#64748b] font-bold">Placements matching filters</span>
          </div>
          <div className="p-5 text-center border-b lg:border-b-0 lg:border-r border-[#e3eaf3]">
            <strong className="block text-2xl font-extrabold text-[#0d3267]">{yearlyCount}</strong>
            <span className="text-xs text-[#64748b] font-bold">Placements in selected year</span>
          </div>
          <div className="p-5 text-center border-r border-[#e3eaf3]">
            <strong className="block text-2xl font-extrabold text-[#0d3267]">12,500+</strong>
            <span className="text-xs text-[#64748b] font-bold">Staff placed*</span>
          </div>
          <div className="p-5 text-center">
            <strong className="block text-2xl font-extrabold text-[#0d3267]">7,500+</strong>
            <span className="text-xs text-[#64748b] font-bold">HoReCa partners*</span>
          </div>
        </div>
      </div>

      {/* ================= FILTER & PLACEMENTS DIRECTORY ================= */}
      <section className="bg-[#f5f8fc] py-16 mt-6" id="placements">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-[11px] uppercase tracking-[0.15em] text-[#ed242b] font-extrabold">
              Placement success stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071b38] mt-2 mb-2.5 tracking-tight">
              Find Placements by Year, Month &amp; Job Role
            </h2>
            <p className="text-[#64748b] text-[15px]">
              Explore hospitality placement records and see the roles, workplaces and salary ranges
              represented in the directory.
            </p>
          </div>

          {/* Filter Card */}
          <div className="bg-white border border-[#e3eaf3] rounded-2xl p-5 sm:p-6 shadow-[0_18px_48px_rgba(18,45,83,0.08)]">
            <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
              <h3 className="text-lg font-extrabold text-[#071b38]">Filter Placement Records</h3>
              <span className="text-xs text-[#64748b]">{filterHint}</span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-[1.1fr_1.1fr_1.2fr_1.6fr_auto] gap-3 items-end">
              <div>
                <label
                  htmlFor="yearFilter"
                  className="block text-xs font-extrabold text-[#33445f] mb-1.5"
                >
                  Year
                </label>
                <select
                  id="yearFilter"
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="w-full h-12 border border-[#dce5f0] rounded-xl px-3 bg-white text-sm text-[#263a58] outline-none focus:border-[#3979c6]"
                >
                  <option value="all">All Years</option>
                  <option value="2026">2026</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="monthFilter"
                  className="block text-xs font-extrabold text-[#33445f] mb-1.5"
                >
                  Month
                </label>
                <select
                  id="monthFilter"
                  value={monthFilter}
                  onChange={(e) => setMonthFilter(e.target.value)}
                  className="w-full h-12 border border-[#dce5f0] rounded-xl px-3 bg-white text-sm text-[#263a58] outline-none focus:border-[#3979c6]"
                >
                  <option value="all">All Months</option>
                  {MONTHS_FULL.map((m, idx) => (
                    <option key={m} value={String(idx + 1)}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="roleFilter"
                  className="block text-xs font-extrabold text-[#33445f] mb-1.5"
                >
                  Job Role
                </label>
                <select
                  id="roleFilter"
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="w-full h-12 border border-[#dce5f0] rounded-xl px-3 bg-white text-sm text-[#263a58] outline-none focus:border-[#3979c6]"
                >
                  <option value="all">All Job Roles</option>
                  {JOB_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="searchFilter"
                  className="block text-xs font-extrabold text-[#33445f] mb-1.5"
                >
                  Search
                </label>
                <input
                  id="searchFilter"
                  type="search"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Search name, employer or city"
                  className="w-full h-12 border border-[#dce5f0] rounded-xl px-3.5 bg-white text-sm text-[#263a58] outline-none focus:border-[#3979c6]"
                />
              </div>

              <button
                type="button"
                onClick={resetFilters}
                className="h-12 px-5 border border-[#dce5f0] rounded-xl bg-[#f8fbff] text-[#24466f] font-extrabold text-sm hover:bg-[#edf3fc] transition cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-2 mt-6 mb-4 text-[13px] text-[#64748b]">
            <div>
              <strong className="text-[#071b38]">
                {filteredPlacements.length} placement
                {filteredPlacements.length === 1 ? "" : "s"}
              </strong>{" "}
              <span>shown in this directory</span>
            </div>
            <span>Newest placements appear first</span>
          </div>

          {/* Placement Cards Grid */}
          {filteredPlacements.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPlacements.map((p) => (
                <article
                  key={`${p.name}-${p.date}`}
                  className="bg-white border border-[#e3eaf3] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(18,45,83,0.055)] hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(18,45,83,0.09)] transition"
                >
                  <div className="p-4 pb-3 flex items-center gap-3.5">
                    <img
                      src={p.photo}
                      alt={`Demo portrait for ${p.name}`}
                      loading="lazy"
                      className="w-[74px] h-[74px] rounded-2xl object-cover bg-[#e9eff8] shrink-0"
                    />
                    <div>
                      <h3 className="text-base font-extrabold text-[#071b38]">{p.name}</h3>
                      <div className="text-xs text-[#ed242b] font-extrabold">{p.role}</div>
                      <span className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-1 bg-[#e9f8f1] text-[#13855d] rounded-full text-[10px] font-extrabold">
                        <Check className="w-3 h-3 stroke-[3]" /> Placement recorded · Demo
                      </span>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <div className="bg-[#f7f9fc] rounded-xl p-3 mb-3">
                      <small className="block text-[10px] uppercase tracking-wider text-[#7a8aa2] font-extrabold mb-1">
                        Placed at · Sample employer
                      </small>
                      <strong className="text-[13px] text-[#1e3558]">{p.employer}</strong>
                      <div className="text-[11px] text-[#71829b] mt-0.5">{p.city}</div>
                    </div>

                    <div className="divide-y divide-[#edf1f6] text-xs">
                      <div className="flex justify-between py-2">
                        <span className="text-[#77869d]">Position</span>
                        <b className="text-[#273d5d]">{p.role}</b>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-[#77869d]">Monthly salary</span>
                        <b className="text-[#15986a] text-base font-extrabold">
                          ₹{p.salary.toLocaleString("en-IN")}/month
                        </b>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-[#77869d]">Placement date</span>
                        <b className="text-[#273d5d]">{p.date}</b>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#edf1f6] px-4 py-2.5 flex justify-between items-center text-[#7c8ba1] text-[11px]">
                    <span>
                      Year <b className="text-[#385679]">{p.year}</b>
                    </span>
                    <span>
                      Month <b className="text-[#385679]">{MONTHS_SHORT[p.month - 1]}</b>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 px-5 border border-dashed border-[#cbd7e5] bg-white rounded-2xl text-[#64748b]">
              <strong className="block text-[#071b38] mb-1">No placements found</strong>
              <p className="text-sm">Try changing the year, month or job role filters.</p>
            </div>
          )}

          <p className="mt-5 p-3.5 bg-[#fff8e8] border border-[#f4dfad] text-[#856020] rounded-xl text-[11px] leading-relaxed">
            *Placement totals and HoReCa network figures are business-reported headline figures
            supplied for this page and should be refreshed against current records before
            publication. Placement cards above contain illustrative demo data only. Replace them
            with candidates and employer details approved for public display. Obtain candidate
            consent before publishing photos, names, employer names or salary information.
          </p>
        </div>
      </section>

      {/* ================= MONTHLY CHART & HORECA NETWORK ================= */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.05fr_0.95fr] gap-6">
          <div className="border border-[#e3eaf3] rounded-2xl p-6 bg-white shadow-[0_12px_35px_rgba(18,45,83,0.05)]">
            <h3 className="text-lg font-extrabold text-[#071b38] mb-1">
              Monthly Placement Activity
            </h3>
            <p className="text-xs text-[#70819a] mb-5">
              Sample monthly activity based on the demo records currently displayed.
            </p>
            <div className="flex items-end gap-2 sm:gap-3 h-48 pt-6 pb-2 border-b border-[#e3eaf3]">
              {chartData.map((d) => (
                <div
                  key={d.name}
                  className="flex-1 h-full flex flex-col justify-end items-center gap-2"
                >
                  <div
                    className="w-full max-w-[34px] rounded-t-lg rounded-b-sm bg-gradient-to-b from-[#ff804c] to-[#ed242b] relative transition-all duration-300"
                    style={{ height: `${d.heightPct}%`, minHeight: "7px" }}
                  >
                    <em className="not-italic absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-extrabold text-[#425775]">
                      {d.count}
                    </em>
                  </div>
                  <small className="text-[10px] text-[#75859b] font-bold">{d.name}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#e3eaf3] rounded-2xl p-6 bg-white shadow-[0_12px_35px_rgba(18,45,83,0.05)]">
            <h3 className="text-lg font-extrabold text-[#071b38] mb-5">Our HoReCa Network</h3>
            <div className="grid gap-3.5">
              {HORECA_NETWORK.map((item) => (
                <div key={item.title} className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#eef4fd] grid place-items-center text-xl shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <strong className="block text-[15px] font-extrabold text-[#071b38]">
                      {item.title}
                    </strong>
                    <span className="text-xs text-[#64748b]">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="pb-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="bg-gradient-to-r from-[#0b3977] to-[#071b38] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
                Looking for Your Next Hospitality Opportunity?
              </h2>
              <p className="text-sm text-[#d2e0f3]">
                Join Zomocook, create your professional profile and explore suitable job
                opportunities.
              </p>
            </div>
            <Link
              href="/join-as-chef"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-gradient-to-r from-[#ed242b] to-[#ff6536] text-white font-extrabold text-sm shadow-lg shadow-[#ed242b]/30 whitespace-nowrap hover:-translate-y-0.5 transition"
            >
              Register as Staff <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
