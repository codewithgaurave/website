"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Check, ChevronDown, ChevronRight, Star, Phone, Loader2, CheckCircle2 } from 'lucide-react';
import { getApiBaseUrl } from '@/lib/apiConfig';
import HotelStaffHiringModal, { ServiceTabType } from '@/components/modals/HotelStaffHiringModal';

export interface CmsSection {
  id: string;
  type: string;
  label?: string;
  enabled?: boolean;
  content?: Record<string, any>;
  design?: {
    backgroundColor?: string;
    textColor?: string;
    accentColor?: string;
    paddingY?: 'sm' | 'md' | 'lg';
    alignment?: string;
  };
  advanced?: {
    customClass?: string;
    anchorId?: string;
    hideOnMobile?: boolean;
    hideOnDesktop?: boolean;
  };
}

interface DynamicSectionRendererProps {
  sections: CmsSection[];
  isFullWidth?: boolean;
}

export default function DynamicSectionRenderer({ sections, isFullWidth = false }: DynamicSectionRendererProps) {
  const API_BASE = getApiBaseUrl();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<ServiceTabType>('homecook');

  // Enquiry Form state
  const [enqName, setEnqName] = useState('');
  const [enqPhone, setEnqPhone] = useState('');
  const [enqMessage, setEnqMessage] = useState('');
  const [enqSubmitting, setEnqSubmitting] = useState(false);
  const [enqDone, setEnqDone] = useState(false);

  const resolveImage = (src?: string) => {
    if (!src) return '/chef-occasion.jpg';
    if (src.startsWith('http') || src.startsWith('data:')) return src;
    if (src.startsWith('/uploads')) return `${API_BASE}${src}`;
    return src;
  };

  const handleOpenBooking = (linkUrl?: string) => {
    if (!linkUrl) {
      setModalService('homecook');
      setModalOpen(true);
      return;
    }
    const lower = linkUrl.toLowerCase();
    if (lower.includes('hotel') || lower.includes('commercial')) {
      setModalService('commercial');
      setModalOpen(true);
    } else if (lower.includes('daily')) {
      setModalService('daily');
      setModalOpen(true);
    } else if (lower.includes('party')) {
      setModalService('party');
      setModalOpen(true);
    } else if (lower.includes('domestic') || lower.includes('hire-cook') || lower.includes('#services')) {
      setModalService('homecook');
      setModalOpen(true);
    }
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enqName.trim() || !enqPhone.trim()) return;
    setEnqSubmitting(true);
    try {
      await fetch(`${API_BASE}/api/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: enqName.trim(),
          phone: enqPhone.trim(),
          message: enqMessage.trim() || 'Callback requested from dynamic CMS page',
          source: 'website-cms'
        })
      });
      setEnqDone(true);
      setEnqName('');
      setEnqPhone('');
      setEnqMessage('');
    } catch {
      setEnqDone(true);
    } finally {
      setEnqSubmitting(false);
    }
  };

  return (
    <>
      <div className="w-full">
        {sections
          .filter((sec) => sec.enabled !== false)
          .map((sec) => {
            const padClass =
              sec.design?.paddingY === 'sm'
                ? 'py-8 sm:py-10'
                : sec.design?.paddingY === 'lg'
                ? 'py-16 sm:py-24'
                : 'py-12 sm:py-16';
            const visClass = `${sec.advanced?.hideOnMobile ? 'hidden md:block' : ''} ${
              sec.advanced?.hideOnDesktop ? 'md:hidden' : ''
            }`;
            const containerClass = isFullWidth ? 'w-full px-4 sm:px-8' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
            const content = sec.content || {};

            return (
              <section
                key={sec.id}
                id={sec.advanced?.anchorId || undefined}
                style={{
                  backgroundColor: sec.design?.backgroundColor || '#ffffff',
                  color: sec.design?.textColor || '#0f172a'
                }}
                className={`${padClass} ${visClass} ${sec.advanced?.customClass || ''}`}
              >
                <div className={containerClass}>
                  {/* 1. HERO / BANNER */}
                  {sec.type === 'hero' && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div className="lg:col-span-7 space-y-5">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                          {content.heading}
                        </h1>
                        {content.subheading && (
                          <p className="text-base sm:text-lg opacity-80 leading-relaxed max-w-2xl">
                            {content.subheading}
                          </p>
                        )}
                        {Array.isArray(content.features) && content.features.length > 0 && (
                          <div className="flex flex-wrap gap-3 pt-1">
                            {content.features.map((feat: string, fi: number) => (
                              <span
                                key={fi}
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200/70"
                              >
                                <Check className="w-4 h-4 text-rose-600" />
                                {feat}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="flex flex-wrap gap-3 pt-2">
                          {content.primaryBtnText && (
                            <button
                              type="button"
                              onClick={() => handleOpenBooking(content.primaryBtnUrl)}
                              className="px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm sm:text-base shadow-lg transition-all cursor-pointer"
                            >
                              {content.primaryBtnText} →
                            </button>
                          )}
                          {content.secondaryBtnText && (
                            <Link
                              href={content.secondaryBtnUrl || '/contact'}
                              className="px-6 py-3.5 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm sm:text-base transition-all"
                            >
                              {content.secondaryBtnText}
                            </Link>
                          )}
                        </div>
                      </div>
                      <div className="lg:col-span-5">
                        <img
                          src={resolveImage(content.image)}
                          alt={content.heading || 'ZomoCook'}
                          className="w-full h-64 sm:h-80 object-cover rounded-3xl shadow-xl border border-slate-200/80"
                        />
                      </div>
                    </div>
                  )}

                  {/* 2. TEXT / CONTENT */}
                  {sec.type === 'text' && (
                    <div className="max-w-4xl mx-auto space-y-4">
                      {content.heading && (
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{content.heading}</h2>
                      )}
                      {content.body && (
                        <p className="text-base leading-relaxed opacity-85 whitespace-pre-line">{content.body}</p>
                      )}
                      {content.image && (
                        <img
                          src={resolveImage(content.image)}
                          alt={content.heading || 'Content'}
                          className="w-full max-h-96 object-cover rounded-2xl mt-4"
                        />
                      )}
                    </div>
                  )}

                  {/* 3. SERVICE CARDS */}
                  {sec.type === 'services' && (
                    <div className="space-y-8">
                      <div className="text-center max-w-2xl mx-auto space-y-2">
                        {content.badge && (
                          <span className="inline-block px-3.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-extrabold uppercase tracking-wider">
                            {content.badge}
                          </span>
                        )}
                        {content.heading && (
                          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{content.heading}</h2>
                        )}
                        {content.subheading && (
                          <p className="text-sm sm:text-base opacity-75">{content.subheading}</p>
                        )}
                      </div>

                      <div
                        className={`grid grid-cols-1 sm:grid-cols-2 ${
                          content.columns === 3 ? 'lg:grid-cols-3' : content.columns === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-4'
                        } gap-5`}
                      >
                        {(content.cards || []).map((card: any, ci: number) => (
                          <div
                            key={ci}
                            onClick={() => handleOpenBooking(card.link)}
                            className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
                          >
                            <div>
                              <div className="text-3xl mb-3">{card.icon || '👨‍🍳'}</div>
                              <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors">
                                {card.title}
                              </h3>
                              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{card.description}</p>
                            </div>
                            <div className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-rose-600">
                              <span>Book Now</span>
                              <ChevronRight className="w-4 h-4" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 4. WHY CHOOSE US */}
                  {sec.type === 'why_choose_us' && (
                    <div className="space-y-8">
                      <div className="text-center max-w-2xl mx-auto space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{content.heading}</h2>
                        {content.subheading && <p className="text-sm sm:text-base opacity-75">{content.subheading}</p>}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {(content.items || []).map((item: any, ii: number) => (
                          <div key={ii} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
                            <div className="text-3xl">{item.icon || '⭐'}</div>
                            <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 5. HOW IT WORKS */}
                  {sec.type === 'how_it_works' && (
                    <div className="space-y-8">
                      <div className="text-center max-w-2xl mx-auto space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{content.heading}</h2>
                        {content.subheading && <p className="text-sm sm:text-base opacity-75">{content.subheading}</p>}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {(content.steps || []).map((st: any, si: number) => (
                          <div key={si} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
                            <span className="inline-block px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-black">
                              STEP {st.step || `0${si + 1}`}
                            </span>
                            <h3 className="text-lg font-extrabold text-slate-900 pt-1">{st.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed">{st.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 6. PRICING / PACKAGES */}
                  {sec.type === 'pricing' && (
                    <div className="space-y-8">
                      <div className="text-center max-w-2xl mx-auto space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{content.heading}</h2>
                        {content.subheading && <p className="text-sm sm:text-base opacity-75">{content.subheading}</p>}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {(content.plans || []).map((plan: any, pi: number) => (
                          <div key={pi} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
                            <div>
                              <h3 className="text-lg font-extrabold text-slate-900">{plan.name}</h3>
                              <div className="text-2xl font-black text-teal-700 mt-1">{plan.price}</div>
                              <ul className="mt-4 space-y-2">
                                {(plan.features || []).map((f: string, fi: number) => (
                                  <li key={fi} className="flex items-center gap-2 text-sm text-slate-700">
                                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                                    <span>{f}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleOpenBooking('/services/domestic-cook')}
                              className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
                            >
                              Choose Plan
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 7. TESTIMONIALS */}
                  {sec.type === 'testimonials' && (
                    <div className="space-y-8">
                      <div className="text-center max-w-2xl mx-auto space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{content.heading}</h2>
                        {content.subheading && <p className="text-sm sm:text-base opacity-75">{content.subheading}</p>}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {(content.items || []).map((t: any, ti: number) => (
                          <div key={ti} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
                            <div className="flex gap-1 text-amber-400">
                              {Array.from({ length: t.rating || 5 }).map((_, ri) => (
                                <Star key={ri} className="w-4 h-4 fill-amber-400" />
                              ))}
                            </div>
                            <p className="text-sm text-slate-700 italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                            <div className="text-xs font-extrabold text-slate-900">
                              {t.name} <span className="text-slate-500 font-medium">• {t.role}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 8. FAQS */}
                  {sec.type === 'faqs' && (
                    <div className="max-w-3xl mx-auto space-y-6">
                      <div className="text-center space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{content.heading}</h2>
                        {content.subheading && <p className="text-sm sm:text-base opacity-75">{content.subheading}</p>}
                      </div>
                      <div className="space-y-3">
                        {(content.items || []).map((faq: any, fi: number) => {
                          const isOpen = openFaqIdx === fi;
                          return (
                            <div key={fi} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                              <button
                                type="button"
                                onClick={() => setOpenFaqIdx(isOpen ? null : fi)}
                                className="w-full px-5 py-4 flex items-center justify-between text-left font-extrabold text-sm sm:text-base text-slate-900 cursor-pointer"
                              >
                                <span>{faq.question}</span>
                                <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                              </button>
                              {isOpen && (
                                <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                                  {faq.answer}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* 9. CALL TO ACTION (CTA) */}
                  {sec.type === 'cta' && (
                    <div className="text-center max-w-3xl mx-auto space-y-4">
                      <h2 className="text-2xl sm:text-4xl font-black tracking-tight">{content.heading}</h2>
                      {content.subheading && <p className="text-sm sm:text-base opacity-85">{content.subheading}</p>}
                      {content.buttonText && (
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => handleOpenBooking(content.buttonUrl)}
                            className="px-7 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm sm:text-base shadow-lg cursor-pointer"
                          >
                            {content.buttonText} →
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 10. IMAGE GALLERY */}
                  {sec.type === 'gallery' && (
                    <div className="space-y-6">
                      {content.heading && (
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-center">{content.heading}</h2>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {(content.images || []).map((img: string, gi: number) => (
                          <img
                            key={gi}
                            src={resolveImage(img)}
                            alt={`Gallery ${gi + 1}`}
                            className="w-full h-56 object-cover rounded-2xl border border-slate-200 shadow-xs"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 11. VIDEO SECTION */}
                  {sec.type === 'video' && (
                    <div className="max-w-4xl mx-auto space-y-4 text-center">
                      {content.heading && <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{content.heading}</h2>}
                      {content.videoUrl && (
                        <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-black">
                          <iframe
                            src={content.videoUrl}
                            className="w-full h-full"
                            allowFullScreen
                            title={content.heading || 'ZomoCook Video'}
                          />
                        </div>
                      )}
                      {content.caption && <p className="text-sm opacity-75">{content.caption}</p>}
                    </div>
                  )}

                  {/* 12. ENQUIRY FORM */}
                  {sec.type === 'enquiry_form' && (
                    <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
                      <div className="text-center space-y-1">
                        <h2 className="text-2xl font-black text-slate-900">{content.heading || 'Request a Callback'}</h2>
                        {content.subheading && <p className="text-sm text-slate-600">{content.subheading}</p>}
                      </div>

                      {enqDone ? (
                        <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2">
                          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                          <div className="font-extrabold text-emerald-900">Callback Request Received!</div>
                          <p className="text-xs text-emerald-700">Our hiring team will call you shortly.</p>
                        </div>
                      ) : (
                        <form onSubmit={handleEnquirySubmit} className="space-y-3">
                          <input
                            type="text"
                            required
                            value={enqName}
                            onChange={(e) => setEnqName(e.target.value)}
                            placeholder="Your Full Name *"
                            className="w-full h-12 px-4 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                          />
                          <input
                            type="tel"
                            required
                            maxLength={10}
                            value={enqPhone}
                            onChange={(e) => setEnqPhone(e.target.value.replace(/\D/g, ''))}
                            placeholder="10-Digit Mobile Number *"
                            className="w-full h-12 px-4 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                          />
                          <textarea
                            rows={3}
                            value={enqMessage}
                            onChange={(e) => setEnqMessage(e.target.value)}
                            placeholder="Your requirement (optional)"
                            className="w-full p-3.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                          />
                          <button
                            type="submit"
                            disabled={enqSubmitting}
                            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
                          >
                            {enqSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Phone className="w-4 h-4" />}
                            <span>{content.buttonText || 'Request Callback'}</span>
                          </button>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </section>
            );
          })}
      </div>

      <HotelStaffHiringModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={modalService}
      />
    </>
  );
}
