"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import HotelStaffHiringModal, { ServiceTabType } from '@/components/modals/HotelStaffHiringModal';

interface SearchSuggestion {
  label: string;
  tag: string;
  service: ServiceTabType;
  keywords: string[];
}

const SUGGESTIONS: SearchSuggestion[] = [
  {
    label: 'Hotel Staff Service',
    tag: 'HOTEL / RESTAURANT',
    service: 'commercial',
    keywords: ['hotel', 'restaurant', 'cafe', 'chef', 'chinese', 'tandoor', 'indian', 'conti', 'commis', 'helper', 'steward', 'commercial']
  },
  {
    label: 'Home Cook Services',
    tag: 'DOMESTIC',
    service: 'homecook',
    keywords: ['home', 'domestic', 'family', 'cook', 'house', 'maid', 'veg', 'non veg']
  },
  {
    label: 'Daily Basis Staff Hiring',
    tag: 'ON DEMAND',
    service: 'daily',
    keywords: ['daily', 'day', 'temporary', 'urgent', 'backup', 'on demand']
  },
  {
    label: 'Chef for Party / Occasion',
    tag: 'EVENTS',
    service: 'party',
    keywords: ['party', 'event', 'occasion', 'birthday', 'wedding', 'catering', 'celebration']
  }
];

const CHEF_SLIDES = [
  { src: '/chef-occasion.jpg', alt: 'Zomocook professional male chef in uniform' },
  { src: '/chef-occasion-female.jpg', alt: 'Zomocook professional female chef in uniform' },
  { src: '/executive-chef.png', alt: 'Zomocook executive chef' },
  { src: '/cdp.png', alt: 'Zomocook culinary specialist' }
];

export default function Hero() {
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceTabType>('commercial');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  // Auto-advance chef photo slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % CHEF_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Close suggestions dropdown on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filteredSuggestions = searchQuery.trim()
    ? SUGGESTIONS.filter(
        (s) =>
          s.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.keywords.some((k) => k.includes(searchQuery.toLowerCase()))
      )
    : SUGGESTIONS;

  const openHiringForService = (service: ServiceTabType) => {
    setSelectedService(service);
    setShowSuggestions(false);
    setIsHireModalOpen(true);
  };

  const handleSearchSubmit = () => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const matched = SUGGESTIONS.find(
        (s) =>
          s.label.toLowerCase().includes(q) ||
          s.keywords.some((k) => q.includes(k))
      );
      openHiringForService(matched ? matched.service : 'commercial');
    } else {
      setShowSuggestions((prev) => !prev);
    }
  };

  return (
    <>
      <section className="zc-hero">
        <div className="zc-hero-inner">
          {/* Left Copy */}
          <div className="zc-copy">
            <div className="zc-eyebrow">
              <i /> Zomocook &bull; Your Hospitality Staffing Partner
            </div>

            <h1 className="zc-h1">
              FIND YOUR <span className="zc-gradient">PERFECT CHEF!</span>
            </h1>

            <div className="zc-tagline">Your Kitchen. Your Chef. Your Choice.</div>

            <p className="zc-sub">
              Find trusted chefs, home cooks and hospitality professionals for your home, restaurant or special occasion.
            </p>

            <label className="zc-search-label" htmlFor="chefSearch">
              Search Your Requirement
            </label>

            <div className="zc-search-wrap" ref={searchWrapRef}>
              <div className="zc-searchbox">
                <span className="zc-search-icon" aria-hidden="true">⌕</span>
                <input
                  id="chefSearch"
                  type="search"
                  placeholder="Search Chef, Home Cook, Chinese Chef, Helper..."
                  autoComplete="off"
                  value={searchQuery}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSearchSubmit();
                    }
                  }}
                />
                <button type="button" onClick={handleSearchSubmit}>
                  Search ↗
                </button>
              </div>

              {showSuggestions && (
                <div className="zc-suggestions" role="listbox" aria-label="Available services">
                  {(filteredSuggestions.length > 0 ? filteredSuggestions : SUGGESTIONS).map((item) => (
                    <div
                      key={item.service}
                      className="zc-suggestion"
                      role="option"
                      aria-selected={selectedService === item.service}
                      tabIndex={0}
                      onClick={() => {
                        setSearchQuery(item.label);
                        openHiringForService(item.service);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSearchQuery(item.label);
                          openHiringForService(item.service);
                        }
                      }}
                    >
                      <span>{item.label}</span>
                      <small>{item.tag}</small>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="zc-actions">
              <button
                type="button"
                className="zc-action primary"
                onClick={() => openHiringForService('commercial')}
              >
                ♨ Hire Chef Now
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] text-sm font-black text-white bg-[#ff3f3f] hover:bg-[#e63232] border border-[#ff6868] shadow-[0_7px_18px_rgba(255,63,63,0.28)] transition-all hover:-translate-y-0.5"
              >
                ♙ Find Job
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="zc-visual">
            <div className="zc-chef-glow" />

            <svg className="zc-dash-arrow" viewBox="0 0 320 110" fill="none" aria-hidden="true">
              <path
                d="M4 12 C45 110 148 102 230 38"
                stroke="#ffdc48"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="10 10"
              />
              <path
                d="M213 27 L235 35 L220 54"
                stroke="#ffdc48"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="zc-stat one">
              <strong>50,000+</strong>
              Verified Hospitality
              <br />
              Professionals
            </div>

            <div className="zc-stat two">
              <strong>15,500+</strong>
              Hotel Partners
              <br />
              Across India
            </div>

            <div className="zc-chef-slider" aria-label="Zomocook chef photo slider">
              {CHEF_SLIDES.map((slide, idx) => (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  className={`zc-chef-slide ${idx === activeSlide ? 'active' : ''}`}
                />
              ))}
            </div>

            <div className="zc-slider-dots" role="tablist" aria-label="Chef slider controls">
              {CHEF_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show chef photo ${idx + 1}`}
                  className={`zc-slider-dot ${idx === activeSlide ? 'active' : ''}`}
                  onClick={() => setActiveSlide(idx)}
                />
              ))}
            </div>

            <div className="zc-trust">
              Trusted Chef &amp; Hospitality Staffing Platform
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .zc-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          min-height: 640px;
          background: radial-gradient(ellipse at 78% 35%, rgba(28, 101, 185, 0.42), transparent 34%),
            linear-gradient(112deg, #06489b 0%, #062e66 43%, #03152f 100%);
          padding: 155px clamp(20px, 6vw, 90px) 60px;
          display: flex;
          align-items: center;
          color: #fff;
        }
        .zc-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(90deg, rgba(2, 17, 42, 0.08), transparent 55%, rgba(0, 0, 0, 0.15));
        }
        .zc-hero::after {
          content: "";
          position: absolute;
          width: 480px;
          height: 480px;
          border-radius: 50%;
          right: 5%;
          top: 5%;
          background: rgba(86, 157, 255, 0.12);
          filter: blur(70px);
          z-index: -1;
        }
        .zc-hero-inner {
          width: min(1240px, 100%);
          margin: auto;
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          align-items: center;
          gap: 24px;
        }
        .zc-copy {
          position: relative;
          z-index: 30;
          padding: 10px 0;
        }
        .zc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 13px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.09);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #dbeaff;
          margin-bottom: 22px;
        }
        .zc-eyebrow i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #ffb34f;
          box-shadow: 0 0 14px #ffb34f;
          display: inline-block;
        }
        .zc-h1 {
          font-size: clamp(39px, 5.1vw, 68px);
          line-height: 1.02;
          letter-spacing: -0.045em;
          margin: 0 0 16px;
          font-weight: 900;
          max-width: 700px;
          color: #fff;
        }
        .zc-gradient {
          background: linear-gradient(90deg, #ffe16c 0%, #ffb3c9 58%, #fff 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .zc-tagline {
          display: inline-block;
          background: #ffe16c;
          color: #14233b;
          border-radius: 7px;
          padding: 8px 13px;
          font-weight: 800;
          font-size: clamp(13px, 1.35vw, 16px);
          margin-bottom: 24px;
          box-shadow: 0 5px 18px rgba(0, 0, 0, 0.12);
        }
        .zc-sub {
          color: #d9e6f8;
          font-size: 16px;
          line-height: 1.6;
          max-width: 540px;
          margin: 0 0 24px;
        }
        .zc-search-label {
          font-size: 16px;
          font-weight: 800;
          margin-bottom: 10px;
          display: block;
          color: #fff;
        }
        .zc-search-wrap {
          position: relative;
          max-width: 590px;
        }
        .zc-searchbox {
          display: flex;
          align-items: center;
          background: #fff;
          border: 2px solid rgba(255, 255, 255, 0.65);
          border-radius: 12px;
          padding: 6px 7px 6px 15px;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.22);
          gap: 10px;
        }
        .zc-searchbox:focus-within {
          border-color: #ffe16c;
          box-shadow: 0 0 0 3px rgba(255, 225, 108, 0.18), 0 12px 32px rgba(0, 0, 0, 0.22);
        }
        .zc-search-icon {
          color: #24364f;
          font-size: 22px;
          flex-shrink: 0;
        }
        .zc-searchbox input {
          border: 0;
          outline: 0;
          min-width: 0;
          flex: 1;
          padding: 11px 2px;
          color: #14233b;
          font-size: 14px;
          background: transparent;
        }
        .zc-searchbox input::placeholder {
          color: #8793a5;
        }
        .zc-searchbox button {
          border: 0;
          border-radius: 8px;
          padding: 13px 20px;
          background: #ff6335;
          color: white;
          font-size: 14px;
          font-weight: 900;
          cursor: pointer;
          white-space: nowrap;
          box-shadow: 0 5px 12px rgba(255, 99, 53, 0.25);
        }
        .zc-suggestions {
          position: absolute;
          top: calc(100% + 7px);
          left: 0;
          right: 0;
          background: #fff;
          color: #17243a;
          border-radius: 11px;
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.32);
          padding: 7px;
          z-index: 40;
          max-height: 280px;
          overflow: auto;
        }
        .zc-suggestion {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 13px;
          border-radius: 7px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
        }
        .zc-suggestion::before {
          content: "⌕";
          font-size: 18px;
          color: #1457d9;
        }
        .zc-suggestion small {
          margin-left: auto;
          color: #8793a5;
          font-size: 10px;
          font-weight: 700;
        }
        .zc-suggestion:hover {
          background: #edf3ff;
        }
        .zc-actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-top: 26px;
        }
        .zc-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 13px 19px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 900;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.8);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .zc-action:hover {
          transform: translateY(-2px);
          box-shadow: 0 9px 20px rgba(0, 0, 0, 0.2);
        }
        .zc-action.primary {
          background: #fff;
          color: #14233b;
        }
        .zc-action.secondary {
          background: #ff3f3f;
          color: #fff;
          border-color: #ff6868;
          box-shadow: 0 7px 18px rgba(255, 63, 63, 0.25);
        }
        .zc-visual {
          position: relative;
          min-height: 460px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }
        .zc-chef-glow {
          position: absolute;
          width: 72%;
          height: 75%;
          bottom: 5%;
          left: 15%;
          border-radius: 50%;
          background: rgba(104, 170, 255, 0.3);
          filter: blur(55px);
        }
        .zc-chef-slider {
          position: relative;
          z-index: 2;
          width: min(100%, 480px);
          height: 475px;
          overflow: hidden;
          border-radius: 44% 44% 18px 18px;
          mask-image: linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%);
          -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 76%, transparent 100%);
          filter: drop-shadow(0 22px 28px rgba(0, 0, 0, 0.35));
        }
        .zc-chef-slide {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 22%;
          opacity: 0;
          transform: scale(1.025);
          transition: opacity 0.9s ease, transform 5s ease;
        }
        .zc-chef-slide.active {
          opacity: 1;
          transform: scale(1);
        }
        .zc-slider-dots {
          position: absolute;
          z-index: 5;
          left: 50%;
          bottom: 18%;
          transform: translateX(-50%);
          display: flex;
          gap: 7px;
          padding: 6px 9px;
          border-radius: 20px;
          background: rgba(2, 16, 38, 0.45);
          backdrop-filter: blur(8px);
        }
        .zc-slider-dot {
          width: 7px;
          height: 7px;
          border: 0;
          border-radius: 50%;
          padding: 0;
          background: rgba(255, 255, 255, 0.5);
          cursor: pointer;
          transition: width 0.2s;
        }
        .zc-slider-dot.active {
          width: 20px;
          border-radius: 8px;
          background: #ffe16c;
        }
        .zc-stat {
          position: absolute;
          z-index: 4;
          background: #fff;
          color: #18243a;
          border-radius: 12px;
          padding: 12px 15px;
          min-width: 135px;
          text-align: center;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.2);
          font-size: 11px;
          font-weight: 600;
          line-height: 1.35;
        }
        .zc-stat strong {
          display: block;
          font-size: 20px;
          line-height: 1.15;
          margin-bottom: 4px;
          color: #ff4c4c;
          font-weight: 900;
        }
        .zc-stat.one {
          left: -1%;
          top: 19%;
        }
        .zc-stat.two {
          right: -2%;
          top: 36%;
        }
        .zc-trust {
          position: absolute;
          z-index: 4;
          bottom: 2%;
          left: 50%;
          transform: translateX(-50%);
          width: 245px;
          font-size: 12px;
          font-weight: 800;
          text-align: center;
          padding: 12px 15px;
          background: #fff;
          color: #17243a;
          border-radius: 12px;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
        }
        .zc-dash-arrow {
          position: absolute;
          z-index: 1;
          left: -7%;
          top: 47%;
          width: 48%;
          height: 110px;
          overflow: visible;
        }
        @media (max-width: 850px) {
          .zc-hero {
            padding: 162px 22px 36px;
            min-height: auto;
          }
          .zc-hero-inner {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          .zc-copy {
            padding-top: 5px;
          }
          .zc-sub {
            font-size: 14px;
            margin-bottom: 20px;
          }
          .zc-visual {
            min-height: 370px;
            margin-top: 8px;
          }
          .zc-chef-slider {
            height: 390px;
            width: min(88%, 420px);
          }
          .zc-stat.one {
            left: 0;
            top: 13%;
          }
          .zc-stat.two {
            right: 0;
            top: 34%;
          }
          .zc-trust {
            bottom: 1%;
            width: 215px;
          }
          .zc-dash-arrow {
            left: 4%;
            top: 22%;
            width: 40%;
            transform: rotate(-18deg);
          }
        }
        @media (max-width: 480px) {
          .zc-hero {
            padding: 168px 17px 28px;
          }
          .zc-h1 {
            font-size: 38px;
          }
          .zc-eyebrow {
            font-size: 9.5px;
            letter-spacing: 0.07em;
            padding: 7px 11px;
            margin-bottom: 16px;
          }
          .zc-tagline {
            font-size: 12px;
            margin-bottom: 18px;
          }
          .zc-searchbox {
            padding: 5px 5px 5px 11px;
            gap: 6px;
          }
          .zc-searchbox input {
            font-size: 12px;
          }
          .zc-searchbox button {
            padding: 12px 13px;
            font-size: 12px;
          }
          .zc-actions {
            gap: 9px;
            margin-top: 20px;
          }
          .zc-action {
            padding: 12px 14px;
            font-size: 12px;
          }
          .zc-visual {
            min-height: 320px;
          }
          .zc-chef-slider {
            height: 340px;
            width: 92%;
          }
          .zc-slider-dots {
            bottom: 20%;
          }
          .zc-suggestion {
            font-size: 13px;
            padding: 10px 11px;
            gap: 8px;
          }
          .zc-suggestion small {
            font-size: 9px;
            white-space: nowrap;
            flex-shrink: 0;
          }
          .zc-stat {
            min-width: 105px;
            padding: 9px 10px;
            font-size: 9px;
          }
          .zc-stat strong {
            font-size: 17px;
          }
          .zc-trust {
            font-size: 10px;
            width: 190px;
            padding: 10px;
          }
          .zc-dash-arrow {
            display: none;
          }
        }
      `}</style>

      {/* Master Staff Hiring Modal */}
      <HotelStaffHiringModal
        isOpen={isHireModalOpen}
        onClose={() => setIsHireModalOpen(false)}
        initialService={selectedService}
      />
    </>
  );
}
