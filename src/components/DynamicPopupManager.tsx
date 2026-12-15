'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X, Copy, Check } from 'lucide-react';
import { getApiBaseUrl } from '@/lib/apiConfig';

interface DynamicPopup {
  _id: string;
  name: string;
  type: string;
  channels: string[];
  priority?: string;
  heading: string;
  subheading?: string;
  message: string;
  banner?: string;
  theme?: 'navy' | 'light' | 'promo' | 'success';
  couponCode?: string;
  discountType?: string;
  discountValue?: number;
  offerTerms?: string;
  videoUrl?: string;
  videoDisplay?: '16:9' | '9:16' | '1:1';
  videoAutoplay?: 'muted' | 'click';
  videoPoster?: string;
  ctaText?: string;
  ctaUrl?: string;
  secondaryText?: string;
  secondaryUrl?: string;
  trigger?: string;
  frequency?: string;
  pageTarget?: string;
  startDate?: string | null;
  endDate?: string | null;
}

const getVideoEmbed = (raw: string, autoplay?: string) => {
  try {
    const u = new URL(raw);
    const auto = autoplay === 'muted' ? '1' : '0';
    if (/(^|\.)youtu\.be$/.test(u.hostname) || /(^|\.)youtube\.com$/.test(u.hostname)) {
      let id = '';
      if (u.hostname.includes('youtu.be')) id = u.pathname.split('/').filter(Boolean)[0] || '';
      else if (u.pathname.includes('/embed/')) id = u.pathname.split('/embed/')[1].split('/')[0] || '';
      else id = u.searchParams.get('v') || '';
      if (!id) return null;
      return {
        kind: 'iframe' as const,
        src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=${auto}&mute=${auto}&rel=0`,
      };
    }
    if (u.hostname.endsWith('vimeo.com')) {
      const id = u.pathname.split('/').filter(Boolean).pop();
      if (!/^\d+$/.test(id || '')) return null;
      return {
        kind: 'iframe' as const,
        src: `https://player.vimeo.com/video/${id}?autoplay=${auto}&muted=${auto}`,
      };
    }
    return { kind: 'video' as const, src: raw };
  } catch {
    return null;
  }
};

const canShowForFrequency = (id: string, frequency?: string): boolean => {
  if (typeof window === 'undefined') return false;
  const f = (frequency || 'Once per session').toLowerCase();
  if (f === 'every visit') return true;
  if (f === 'once per user') {
    return !localStorage.getItem(`zomo_popup_seen_${id}`);
  }
  if (f === 'once per day') {
    const today = new Date().toISOString().slice(0, 10);
    return localStorage.getItem(`zomo_popup_day_${id}`) !== today;
  }
  return !sessionStorage.getItem(`zomo_popup_session_${id}`);
};

const markSeenForFrequency = (id: string, frequency?: string) => {
  if (typeof window === 'undefined') return;
  const f = (frequency || 'Once per session').toLowerCase();
  if (f === 'once per user') {
    localStorage.setItem(`zomo_popup_seen_${id}`, '1');
  } else if (f === 'once per day') {
    localStorage.setItem(`zomo_popup_day_${id}`, new Date().toISOString().slice(0, 10));
  } else if (f !== 'every visit') {
    sessionStorage.setItem(`zomo_popup_session_${id}`, '1');
  }
};

export default function DynamicPopupManager() {
  const pathname = usePathname() || '/';
  const [activePopup, setActivePopup] = useState<DynamicPopup | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    let exitListener: ((e: MouseEvent) => void) | null = null;

    const API_BASE = getApiBaseUrl();
    fetch(`${API_BASE}/api/popups?channel=Website&activeOnly=true&_t=${Date.now()}`)
      .then((r) => r.json())
      .then((json) => {
        if (cancelled || !json?.success || !Array.isArray(json.popups)) return;
        const now = Date.now();
        const eligible = (json.popups as DynamicPopup[]).filter((p) => {
          if (p.startDate && new Date(p.startDate).getTime() > now) return false;
          if (p.endDate && new Date(p.endDate).getTime() < now) return false;
          if (p.pageTarget && p.pageTarget.trim()) {
            const target = p.pageTarget.trim().toLowerCase();
            if (!pathname.toLowerCase().includes(target)) return false;
          }
          return canShowForFrequency(p._id, p.frequency);
        });

        if (eligible.length === 0) return;

        const priorityScore = (p: DynamicPopup) =>
          p.priority === 'Urgent' ? 3 : p.priority === 'High' ? 2 : 1;
        eligible.sort((a, b) => priorityScore(b) - priorityScore(a));
        const chosen = eligible[0];

        const trigger = (chosen.trigger || '').toLowerCase();
        const openNow = () => {
          if (cancelled) return;
          setActivePopup(chosen);
          markSeenForFrequency(chosen._id, chosen.frequency);
        };

        if (trigger.includes('5 seconds')) {
          timerId = setTimeout(openNow, 5000);
        } else if (trigger.includes('10 seconds')) {
          timerId = setTimeout(openNow, 10000);
        } else if (trigger.includes('exit intent')) {
          exitListener = (e: MouseEvent) => {
            if (e.clientY <= 10) {
              openNow();
              if (exitListener) document.removeEventListener('mouseleave', exitListener);
            }
          };
          document.addEventListener('mouseleave', exitListener);
        } else {
          timerId = setTimeout(openNow, 800);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
      if (exitListener) document.removeEventListener('mouseleave', exitListener);
    };
  }, [pathname]);

  if (!activePopup) return null;

  const videoEmbed =
    activePopup.type === 'Video Promotion' && activePopup.videoUrl
      ? getVideoEmbed(activePopup.videoUrl, activePopup.videoAutoplay)
      : null;

  const bannerGradient =
    activePopup.theme === 'promo'
      ? 'linear-gradient(120deg, #ef272c, #ff6534)'
      : activePopup.theme === 'success'
      ? 'linear-gradient(120deg, #08784b, #16b878)'
      : activePopup.theme === 'light'
      ? 'linear-gradient(120deg, #eaf2ff, #ffffff)'
      : 'linear-gradient(120deg, #193b70, #2472bd)';

  const ctaBg =
    activePopup.theme === 'success'
      ? 'bg-emerald-600 hover:bg-emerald-700'
      : activePopup.theme === 'navy'
      ? 'bg-[#172554] hover:bg-[#1e316d]'
      : 'bg-gradient-to-r from-[#ef272c] to-[#ff6534] hover:opacity-95';

  const handleCopyCoupon = () => {
    if (!activePopup.couponCode) return;
    navigator.clipboard?.writeText(activePopup.couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-[10050] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
      onClick={() => setActivePopup(null)}
    >
      <div
        className="relative w-full max-w-[440px] max-h-[90dvh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setActivePopup(null)}
          aria-label="Close popup"
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/95 text-slate-700 shadow-md flex items-center justify-center hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {videoEmbed ? (
          <div
            className="w-full bg-black"
            style={{
              aspectRatio:
                activePopup.videoDisplay === '9:16'
                  ? '9 / 16'
                  : activePopup.videoDisplay === '1:1'
                  ? '1 / 1'
                  : '16 / 9',
              maxHeight: '52dvh',
            }}
          >
            {videoEmbed.kind === 'iframe' ? (
              <iframe
                src={videoEmbed.src}
                title={activePopup.heading || activePopup.name}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <video
                src={videoEmbed.src}
                autoPlay={activePopup.videoAutoplay === 'muted'}
                muted={activePopup.videoAutoplay === 'muted'}
                controls
                playsInline
                poster={activePopup.videoPoster || undefined}
                className="w-full h-full object-contain"
              />
            )}
          </div>
        ) : (
          <div
            className="w-full h-36 flex items-center justify-center font-black text-2xl tracking-tight bg-cover bg-center"
            style={{
              background: activePopup.banner ? undefined : bannerGradient,
              backgroundImage: activePopup.banner ? `url(${activePopup.banner})` : undefined,
              color: activePopup.theme === 'light' ? '#18345e' : '#ffffff',
            }}
          >
            {!activePopup.banner && 'ZOMOCOOK'}
          </div>
        )}

        <div className="p-5 sm:p-6">
          <h3 className="text-xl font-extrabold text-[#172554] leading-snug">
            {activePopup.heading}
          </h3>
          {activePopup.subheading && (
            <p className="text-xs font-bold text-[#e86d0b] mt-1">{activePopup.subheading}</p>
          )}
          <p className="text-sm text-slate-600 mt-2 leading-relaxed whitespace-pre-line">
            {activePopup.message}
          </p>

          {activePopup.type === 'Offer / Discount' && activePopup.couponCode && (
            <div className="mt-4 p-3 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 flex items-center justify-between gap-2">
              <div>
                <span className="block text-[10px] font-extrabold text-amber-800 uppercase">
                  Coupon Code
                </span>
                <strong className="text-base font-black tracking-widest text-[#172554]">
                  {activePopup.couponCode}
                </strong>
              </div>
              <button
                type="button"
                onClick={handleCopyCoupon}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-extrabold text-amber-900 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          )}

          <div className="mt-5 flex flex-col gap-2">
            {activePopup.ctaUrl ? (
              <a
                href={activePopup.ctaUrl}
                onClick={() => setActivePopup(null)}
                className={`w-full py-3 rounded-xl text-white font-extrabold text-sm text-center shadow-md transition ${ctaBg}`}
              >
                {activePopup.ctaText || 'Explore Now'} →
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setActivePopup(null)}
                className={`w-full py-3 rounded-xl text-white font-extrabold text-sm text-center shadow-md transition cursor-pointer ${ctaBg}`}
              >
                {activePopup.ctaText || 'Explore Now'}
              </button>
            )}

            {activePopup.secondaryText && (
              activePopup.secondaryUrl ? (
                <a
                  href={activePopup.secondaryUrl}
                  onClick={() => setActivePopup(null)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs text-center"
                >
                  {activePopup.secondaryText}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setActivePopup(null)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  {activePopup.secondaryText}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
