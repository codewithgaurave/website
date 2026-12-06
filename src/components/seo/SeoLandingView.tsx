"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, PhoneCall, ShieldCheck, Sparkles, Star } from "lucide-react";
import HotelStaffHiringModal, {
  ServiceTabType,
} from "@/components/modals/HotelStaffHiringModal";
import type { SeoPageEntry } from "@/lib/seoPagesData";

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

  const isExternalCta = Boolean(page.ctaHref && page.ctaHref.startsWith("http"));

  return (
    <div className="min-h-screen bg-[#f5f8fc] text-[#14233d]">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b3a76] via-[#082b59] to-[#071a32] text-white pt-32 pb-16 lg:pt-36 lg:pb-20">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-extrabold tracking-widest uppercase text-[#e4efff]">
              <span className="w-2 h-2 rounded-full bg-[#ffd65a]" />
              {page.eyebrow}
            </span>

            <h1 className="text-4xl sm:text-5xl font-black leading-[1.08] tracking-tight mt-5 mb-4">
              {page.headline}
            </h1>

            <p className="text-base sm:text-[17px] text-[#d7e5f8] max-w-2xl leading-relaxed mb-7">
              {page.subheadline}
            </p>

            <div className="flex flex-wrap gap-3">
              {page.ctaHref ? (
                isExternalCta ? (
                  <a
                    href={page.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-gradient-to-r from-[#ed242b] to-[#ff6735] text-white font-extrabold text-sm shadow-lg shadow-[#ed242b]/30 hover:-translate-y-0.5 transition"
                  >
                    {page.ctaLabel} <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href={page.ctaHref}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-gradient-to-r from-[#ed242b] to-[#ff6735] text-white font-extrabold text-sm shadow-lg shadow-[#ed242b]/30 hover:-translate-y-0.5 transition"
                  >
                    {page.ctaLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => openModal(modalService)}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-gradient-to-r from-[#ed242b] to-[#ff6735] text-white font-extrabold text-sm shadow-lg shadow-[#ed242b]/30 hover:-translate-y-0.5 transition cursor-pointer"
                >
                  {page.ctaLabel} <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => openModal(undefined)}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-white text-[#104b91] font-extrabold text-sm hover:bg-slate-50 transition cursor-pointer"
              >
                Choose Another Service
              </button>
            </div>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-3xl p-6 backdrop-blur-md shadow-2xl space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#ffd65a]">
              Why Zomocook
            </div>
            {page.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 bg-white/10 border border-white/15 rounded-2xl p-3.5 text-sm text-[#eaf2ff]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#ffd65a] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4 QUICK HIRING OPTIONS ================= */}
      <section className="py-14">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <span className="text-[#ed242b] text-[11px] font-black tracking-[0.15em] uppercase">
              OUR CORE SERVICES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#102747] mt-2">
              Choose What You Want to Book
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                service: "homecook" as ServiceTabType,
                badge: "Trusted & Verified",
                title: "Domestic Cook Hiring",
                desc: "10-hour or 24-hour live-in home cooks.",
                icon: ShieldCheck,
              },
              {
                service: "commercial" as ServiceTabType,
                badge: "Most Reliable",
                title: "Commercial Staffing",
                desc: "Chefs, waiters, helpers & hotel managers.",
                icon: Star,
              },
              {
                service: "daily" as ServiceTabType,
                badge: "Quick Booking",
                title: "Daily / Urgent Staff",
                desc: "Short-term backup cooks & helpers.",
                icon: Sparkles,
              },
              {
                service: "party" as ServiceTabType,
                badge: "Most Popular",
                title: "Chef for Party & Events",
                desc: "Private chefs for birthdays & celebrations.",
                icon: PhoneCall,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.service}
                  type="button"
                  onClick={() => openModal(card.service)}
                  className="text-left bg-white border border-[#e4ebf4] rounded-2xl p-5 shadow-sm hover:-translate-y-1 hover:shadow-md transition cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#eaf2ff] text-[#104b91] grid place-items-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#ed242b]">
                      {card.badge}
                    </span>
                    <h3 className="text-base font-extrabold text-[#102747] mt-1 mb-1.5">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#66758d] leading-relaxed">{card.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#104b91] mt-4">
                    Book Now <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FAQS ================= */}
      {page.faqs.length > 0 && (
        <section className="py-12 pb-16">
          <div className="max-w-4xl mx-auto px-5">
            <h2 className="text-2xl font-black text-[#102747] text-center mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {page.faqs.map((f) => (
                <details
                  key={f.q}
                  className="bg-white border border-[#e4ebf4] rounded-2xl px-5 py-4"
                >
                  <summary className="font-extrabold text-[#172f50] cursor-pointer">
                    {f.q}
                  </summary>
                  <p className="text-sm text-[#66758d] mt-2.5 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <HotelStaffHiringModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={modalService}
      />
    </div>
  );
}
