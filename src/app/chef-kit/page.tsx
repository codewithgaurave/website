'use client';

import React, { useState } from 'react';
import Swal from 'sweetalert2';
import BookingSuccessModal, { BookingSuccessData } from '@/components/modals/BookingSuccessModal';
import { fetchSavedCustomerProfile, saveCustomerProfileLocal } from '@/lib/customerProfileSync';

const KIT_PRICE = 1499;

const BENEFITS = [
  {
    ico: '✦',
    title: 'Professional Identity',
    desc: 'A smart branded uniform helps you create a professional impression.',
  },
  {
    ico: '♧',
    title: 'Partner Community',
    desc: 'Be part of the Zomocook hospitality professional network.',
  },
  {
    ico: '✓',
    title: 'Better Presentation',
    desc: 'Show customers and employers that you value grooming and presentation.',
  },
  {
    ico: '♜',
    title: 'Career Opportunities',
    desc: 'Stay connected with relevant hospitality opportunities, subject to availability and selection.',
  },
  {
    ico: '◎',
    title: 'Recognisable Branding',
    desc: 'Represent Zomocook at kitchens, restaurants and events.',
  },
  {
    ico: '↗',
    title: 'Professional Confidence',
    desc: 'Feel work-ready with a coordinated chef uniform.',
  },
];

const STEPS = [
  {
    num: '1',
    title: 'Select your size',
    desc: 'Choose the best fit for your uniform.',
  },
  {
    num: '2',
    title: 'Fill the order form',
    desc: 'Enter your name, mobile, quantity and delivery address.',
  },
  {
    num: '3',
    title: 'Confirm your order',
    desc: 'Our team verifies size, availability, delivery charges and final amount.',
  },
  {
    num: '4',
    title: 'Pay and receive',
    desc: 'Pay through the official payment link and receive your kit.',
  },
];

const FAQS = [
  {
    q: 'What is included in the Chef Kit?',
    a: 'The listed kit includes a branded chef coat, apron, chef cap and neckerchief.',
  },
  {
    q: 'Which sizes are available?',
    a: 'Sizes shown are S, M, L, XL, XXL and XXXL. Confirm measurements and stock before payment.',
  },
  {
    q: 'Is delivery included in ₹1,499?',
    a: 'Delivery charges are not included in the listed kit price and will be confirmed by our team before payment.',
  },
  {
    q: 'Does buying the kit guarantee a job?',
    a: 'No. Purchasing a kit does not guarantee employment, assignments or selection. Opportunities depend on requirements, availability and the applicable selection process.',
  },
];

export default function ChefKitPage() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [role, setRole] = useState('');
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [pin, setPin] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<BookingSuccessData | null>(null);

  const totalAmount = KIT_PRICE * qty;

  const handleMobileBlur = async () => {
    const cleaned = mobile.replace(/\D/g, '').slice(-10);
    if (cleaned.length !== 10) return;
    try {
      const profile = await fetchSavedCustomerProfile(cleaned);
      if (profile) {
        if (!name && profile.name) setName(profile.name);
        if (!city && profile.city) setCity(profile.city);
        if (!address && profile.address) setAddress(profile.address);
      }
    } catch {
      // ignore autofill errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = mobile.replace(/\D/g, '').slice(-10);
    if (!name.trim() || cleanedPhone.length !== 10 || !role || !size || !city.trim() || !address.trim() || pin.replace(/\D/g, '').length !== 6) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete Details',
        text: 'Please fill all required fields including 10-digit mobile number and 6-digit PIN code.',
        confirmButtonColor: '#d9252a',
      });
      return;
    }

    setSubmitting(true);
    saveCustomerProfileLocal(cleanedPhone, {
      name: name.trim(),
      city: city.trim(),
      address: address.trim(),
    });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanedPhone,
          city: city.trim(),
          address: `${address.trim()} - PIN: ${pin.trim()}`,
          profession: role,
          queryCategory: 'Chef Kit Order',
          sourceType: 'Chef Kit Order',
          sourceUrl: '/chef-kit',
          notes: `Size: ${size} | Qty: ${qty} | Total (before delivery): ₹${totalAmount.toLocaleString('en-IN')}`,
          message: [
            `Chef Kit Order Request`,
            `Role: ${role}`,
            `Uniform Size: ${size}`,
            `Quantity: ${qty}`,
            `Kit Total (before delivery): ₹${totalAmount.toLocaleString('en-IN')}`,
            `PIN Code: ${pin.trim()}`,
            `Delivery Address: ${address.trim()}, ${city.trim()}`,
            note.trim() ? `Additional Note: ${note.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n'),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.message || 'Could not submit order request.');
      }

      const orderCode = `ZCK-${Date.now().toString().slice(-6)}`;
      setSuccessData({
        serviceType: 'Zomocook Chef Kit Order',
        bookingId: orderCode,
        customerName: name.trim(),
        customerMobile: cleanedPhone,
        serviceLocation: `${address.trim()}, ${city.trim()} - ${pin.trim()}`,
        totalAmount,
        paymentStatus: 'PENDING',
        requirements: `Role: ${role} | Uniform Size: ${size} | Quantity: ${qty} Kit${qty > 1 ? 's' : ''}`,
        notes: note.trim() || 'Our team will verify size availability, confirm delivery charges, and share the official payment link.',
      });

      setRole('');
      setSize('');
      setQty(1);
      setPin('');
      setNote('');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong while submitting your request.';
      Swal.fire({
        icon: 'error',
        title: 'Submission Failed',
        text: msg,
        confirmButtonColor: '#d9252a',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ck-page">
      <style jsx>{`
        .ck-page {
          --navy: #101a35;
          --orange: #d9252a;
          --muted: #667085;
          --light: #f5f7fb;
          color: #172033;
          line-height: 1.55;
        }
        .ck-wrap {
          width: min(1160px, 92%);
          margin: auto;
        }
        .ck-subnav {
          background: #ffffff;
          border-bottom: 1px solid #e6eaf1;
          padding: 12px 0;
        }
        .ck-subnav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .ck-links {
          display: flex;
          gap: 24px;
          font-size: 14px;
          font-weight: 700;
          color: #536078;
        }
        .ck-links a:hover {
          color: var(--navy);
        }
        .ck-btn {
          display: inline-block;
          border: 0;
          border-radius: 10px;
          padding: 13px 20px;
          background: linear-gradient(110deg, #e02b32, #b91f28);
          color: #ffffff;
          font-weight: 800;
          cursor: pointer;
          text-decoration: none;
          transition: transform 0.15s ease, opacity 0.15s ease;
        }
        .ck-btn:hover {
          transform: translateY(-1px);
        }
        .ck-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        .ck-hero {
          background: linear-gradient(120deg, #0d172e, #1d3157);
          color: #ffffff;
          padding: 56px 0;
        }
        .ck-hero-grid {
          display: grid;
          grid-template-columns: 1fr 1.08fr;
          gap: 38px;
          align-items: center;
        }
        .ck-tag {
          display: inline-block;
          padding: 7px 13px;
          border-radius: 30px;
          background: rgba(224, 43, 50, 0.15);
          color: #ffb14d;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        .ck-hero h1 {
          font-size: clamp(36px, 5vw, 58px);
          line-height: 1.06;
          letter-spacing: -1.5px;
          margin: 18px 0;
          font-weight: 900;
        }
        .ck-hero h1 span {
          color: #e02b32;
        }
        .ck-hero p {
          color: #d5dced;
          font-size: 17px;
        }
        .ck-hero img {
          width: 100%;
          display: block;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          box-shadow: 0 24px 55px rgba(0, 0, 0, 0.35);
        }
        .ck-hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 24px;
        }
        .ck-outline {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.5);
        }
        .ck-trust {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          text-align: center;
          padding: 23px 16px;
          background: #ffffff;
          box-shadow: 0 8px 24px rgba(16, 26, 53, 0.06);
          border-radius: 14px;
          margin-top: -22px;
          position: relative;
          z-index: 2;
        }
        .ck-trust b {
          display: block;
          color: var(--navy);
        }
        .ck-trust small {
          color: var(--muted);
        }
        .ck-section {
          padding: 72px 0;
        }
        .ck-soft {
          background: var(--light);
        }
        .ck-head {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 36px;
        }
        .ck-kicker {
          color: #c9252c;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }
        .ck-head h2,
        .ck-kit-copy h2 {
          font-size: clamp(28px, 3.5vw, 40px);
          line-height: 1.15;
          color: var(--navy);
          margin: 10px 0;
          font-weight: 900;
        }
        .ck-head p,
        .ck-muted {
          color: var(--muted);
        }
        .ck-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 17px;
        }
        .ck-card,
        .ck-step {
          background: #ffffff;
          border: 1px solid #e6eaf1;
          border-radius: 15px;
          padding: 23px;
        }
        .ck-card .ck-ico {
          font-size: 23px;
          color: #c9252c;
        }
        .ck-card h3,
        .ck-step h3 {
          color: var(--navy);
          margin: 8px 0;
          font-weight: 800;
          font-size: 18px;
        }
        .ck-card p,
        .ck-step p {
          font-size: 14px;
          color: var(--muted);
          margin: 0;
        }
        .ck-kit-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 42px;
          align-items: center;
        }
        .ck-kit-bag-image {
          display: block;
          width: 100%;
          height: auto;
          max-height: 520px;
          object-fit: contain;
        }
        .ck-included {
          padding: 0;
          list-style: none;
          margin: 16px 0;
        }
        .ck-included li {
          padding: 9px 0;
          border-bottom: 1px solid #e6eaf1;
          font-weight: 700;
        }
        .ck-included li:before {
          content: '✓';
          color: #159957;
          margin-right: 10px;
        }
        .ck-pricebox {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          border: 1px solid #f4c9a6;
          border-radius: 15px;
          padding: 18px;
          margin-top: 20px;
          background: #fffaf5;
        }
        .ck-price {
          font-size: 32px;
          font-weight: 900;
          color: var(--navy);
        }
        .ck-pricebox small {
          display: block;
          color: var(--muted);
        }
        .ck-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
        }
        .ck-num {
          background: var(--navy);
          color: #ffffff;
          border-radius: 50%;
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          font-weight: 700;
        }
        .ck-order {
          background: linear-gradient(120deg, #101a35, #1d3157);
          color: #ffffff;
        }
        .ck-order .ck-head h2 {
          color: #ffffff;
        }
        .ck-order .ck-head p {
          color: #c6d0e2;
        }
        .ck-order-grid {
          display: grid;
          grid-template-columns: 0.8fr 1.2fr;
          gap: 25px;
        }
        .ck-info {
          padding: 25px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.05);
          border-radius: 16px;
        }
        .ck-info h3 {
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 10px;
        }
        .ck-info ul {
          padding-left: 18px;
          margin-top: 14px;
        }
        .ck-info li {
          margin: 12px 0;
          color: #e5eaf3;
          list-style: disc;
        }
        .ck-form {
          background: #ffffff;
          color: #172033;
          padding: 27px;
          border-radius: 17px;
        }
        .ck-form h3 {
          margin: 0;
          color: var(--navy);
          font-size: 20px;
          font-weight: 800;
        }
        .ck-fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
          margin-top: 18px;
        }
        .ck-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .ck-field.full {
          grid-column: 1 / -1;
        }
        .ck-field label {
          font-size: 12px;
          font-weight: 700;
          color: #475467;
        }
        .ck-field input,
        .ck-field select,
        .ck-field textarea {
          padding: 12px;
          border: 1px solid #d9dee8;
          border-radius: 8px;
          font: inherit;
          width: 100%;
          background: #ffffff;
          color: #172033;
        }
        .ck-total {
          display: flex;
          justify-content: space-between;
          background: #f5f7fb;
          border-radius: 9px;
          padding: 14px;
          margin: 18px 0;
          font-weight: 700;
        }
        .ck-form button {
          width: 100%;
        }
        .ck-fine {
          font-size: 11px;
          color: #7b8496;
          text-align: center;
          margin-top: 12px;
        }
        .ck-faq {
          max-width: 800px;
          margin: auto;
        }
        .ck-faq details {
          padding: 17px 0;
          border-bottom: 1px solid #e6eaf1;
        }
        .ck-faq summary {
          font-weight: 700;
          color: var(--navy);
          cursor: pointer;
        }
        .ck-faq p {
          color: var(--muted);
          font-size: 14px;
          margin-top: 8px;
        }
        @media (max-width: 850px) {
          .ck-hero-grid,
          .ck-kit-grid,
          .ck-order-grid {
            grid-template-columns: 1fr;
          }
          .ck-cards {
            grid-template-columns: repeat(2, 1fr);
          }
          .ck-steps {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 540px) {
          .ck-hero {
            padding: 36px 0;
          }
          .ck-hero-grid {
            gap: 24px;
          }
          .ck-trust {
            gap: 6px;
            margin-top: 12px;
          }
          .ck-trust small {
            font-size: 10px;
          }
          .ck-trust b {
            font-size: 14px;
          }
          .ck-section {
            padding: 52px 0;
          }
          .ck-cards,
          .ck-steps,
          .ck-fields {
            grid-template-columns: 1fr;
          }
          .ck-field.full {
            grid-column: auto;
          }
          .ck-pricebox {
            align-items: flex-start;
            flex-direction: column;
          }
          .ck-form {
            padding: 20px;
          }
        }
      `}</style>

      {/* Quick Anchor Sub-nav */}
      <div className="ck-subnav">
        <div className="ck-wrap ck-subnav-inner">
          <div style={{ fontWeight: 900, fontSize: 16, color: '#101a35' }}>
            ZOMO<span style={{ color: '#d9252a' }}>COOK</span>{' '}
            <span style={{ fontWeight: 600, fontSize: 13, color: '#667085' }}>· Official Chef Kit</span>
          </div>
          <nav className="ck-links">
            <a href="#benefits">Partner Benefits</a>
            <a href="#kit">Chef Kit</a>
            <a href="#how">How to Order</a>
          </nav>
          <a className="ck-btn" href="#order" style={{ padding: '9px 16px', fontSize: 13 }}>
            Order Your Kit
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="ck-hero">
        <div className="ck-wrap ck-hero-grid">
          <div>
            <span className="ck-tag">Zomocook Pro Partner</span>
            <h1>
              Wear the Identity.
              <br />
              <span>Cook with Confidence.</span>
            </h1>
            <p>
              Give your professional journey a smart new look with the official Zomocook chef uniform. Join the Zomocook Pro Partner community.
            </p>
            <div className="ck-hero-actions">
              <a className="ck-btn" href="#order">
                Get Your Chef Kit – ₹1,499
              </a>
              <a className="ck-btn ck-outline" href="#benefits">
                Explore Benefits
              </a>
            </div>
            <p style={{ fontSize: 12, marginTop: 14 }}>
              Professional appearance • Branded uniform • Made for hospitality professionals
            </p>
          </div>
          <div>
            <img
              src="/images/chef-kit/chef-kit-1.png"
              alt="Four Zomocook hospitality professionals wearing branded uniforms"
            />
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <div className="ck-wrap ck-trust">
        <div>
          <b>Professional Look</b>
          <small>Represent your skills with pride</small>
        </div>
        <div>
          <b>Official Branding</b>
          <small>Show your Zomocook identity</small>
        </div>
        <div>
          <b>Easy Ordering</b>
          <small>Choose your size and place a request</small>
        </div>
      </div>

      {/* Benefits */}
      <section className="ck-section ck-soft" id="benefits">
        <div className="ck-wrap">
          <div className="ck-head">
            <span className="ck-kicker">Grow with Zomocook</span>
            <h2>Benefits of Becoming a Zomocook Pro Partner</h2>
            <p>Be part of a professional hospitality network and present yourself with confidence.</p>
          </div>
          <div className="ck-cards">
            {BENEFITS.map((b) => (
              <article key={b.title} className="ck-card">
                <div className="ck-ico">{b.ico}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Kit Details */}
      <section className="ck-section" id="kit">
        <div className="ck-wrap ck-kit-grid">
          <div>
            <img
              className="ck-kit-bag-image"
              src="/images/chef-kit/chef-kit-2.png"
              alt="Zomocook chef kit crossbody bag with orange trim"
            />
          </div>
          <div className="ck-kit-copy">
            <span className="ck-kicker">Official merchandise</span>
            <h2>Zomocook Professional Chef Kit</h2>
            <p className="ck-muted">
              A coordinated uniform set for chefs and kitchen professionals. Wear it with pride at work, trials and hospitality assignments.
            </p>
            <ul className="ck-included">
              <li>Branded Chef Coat</li>
              <li>Professional Apron</li>
              <li>Chef Cap</li>
              <li>Neckerchief</li>
            </ul>
            <p>
              <b>Available sizes:</b> S, M, L, XL, XXL, XXXL
            </p>
            <div className="ck-pricebox">
              <div>
                <small>Chef Kit price</small>
                <div className="ck-price">₹1,499</div>
                <small>Listed price; team confirms delivery & final payable amount before payment.</small>
              </div>
              <a className="ck-btn" href="#order">
                Buy Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How to Order */}
      <section className="ck-section ck-soft" id="how">
        <div className="ck-wrap">
          <div className="ck-head">
            <span className="ck-kicker">Simple ordering process</span>
            <h2>How to Place Your Order</h2>
            <p>Choose your kit, share your details and confirm your order with the Zomocook team.</p>
          </div>
          <div className="ck-steps">
            {STEPS.map((s) => (
              <article key={s.num} className="ck-step">
                <div className="ck-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Order Form */}
      <section className="ck-section ck-order" id="order">
        <div className="ck-wrap">
          <div className="ck-head">
            <span className="ck-kicker">Order request</span>
            <h2>Get Your Zomocook Chef Kit</h2>
            <p>Submit your details so the team can confirm availability and payment instructions.</p>
          </div>
          <div className="ck-order-grid">
            <div className="ck-info">
              <h3>Ready to represent Zomocook?</h3>
              <p>Complete the form with accurate delivery details. Please verify your size before confirming.</p>
              <ul>
                <li>Chef coat, apron, cap and neckerchief</li>
                <li>Sizes S to XXXL</li>
                <li>Listed kit price: ₹1,499</li>
                <li>Delivery charges: to be confirmed</li>
              </ul>
            </div>

            <form className="ck-form" onSubmit={handleSubmit}>
              <h3>Order details</h3>
              <p className="ck-muted" style={{ fontSize: 13 }}>
                All fields marked * are required.
              </p>
              <div className="ck-fields">
                <div className="ck-field">
                  <label htmlFor="ck-name">Full name *</label>
                  <input
                    id="ck-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                  />
                </div>
                <div className="ck-field">
                  <label htmlFor="ck-mobile">Mobile number *</label>
                  <input
                    id="ck-mobile"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    onBlur={handleMobileBlur}
                    placeholder="10-digit mobile"
                  />
                </div>
                <div className="ck-field">
                  <label htmlFor="ck-role">Your role *</label>
                  <select id="ck-role" required value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="">Select role</option>
                    <option value="Chef">Chef</option>
                    <option value="Home Cook">Home Cook</option>
                    <option value="Commis / Kitchen Staff">Commis / Kitchen Staff</option>
                    <option value="Other Hospitality Professional">Other Hospitality Professional</option>
                  </select>
                </div>
                <div className="ck-field">
                  <label htmlFor="ck-size">Uniform size *</label>
                  <select id="ck-size" required value={size} onChange={(e) => setSize(e.target.value)}>
                    <option value="">Choose size</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="XXL">XXL</option>
                    <option value="XXXL">XXXL</option>
                  </select>
                </div>
                <div className="ck-field">
                  <label htmlFor="ck-qty">Quantity *</label>
                  <select id="ck-qty" value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="ck-field">
                  <label htmlFor="ck-city">City *</label>
                  <input
                    id="ck-city"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                  />
                </div>
                <div className="ck-field full">
                  <label htmlFor="ck-address">Full delivery address *</label>
                  <textarea
                    id="ck-address"
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House, street, area, landmark"
                  />
                </div>
                <div className="ck-field">
                  <label htmlFor="ck-pin">PIN code *</label>
                  <input
                    id="ck-pin"
                    required
                    inputMode="numeric"
                    maxLength={6}
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="6-digit PIN"
                  />
                </div>
                <div className="ck-field">
                  <label htmlFor="ck-note">Additional note</label>
                  <input
                    id="ck-note"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional instruction"
                  />
                </div>
              </div>

              <div className="ck-total">
                <span>Kit total (before delivery)</span>
                <strong>₹{totalAmount.toLocaleString('en-IN')}</strong>
              </div>
              <button className="ck-btn" type="submit" disabled={submitting}>
                {submitting ? 'Submitting Request...' : 'Submit Order Request'}
              </button>
              <div className="ck-fine">
                Our team will verify availability, confirm delivery charges, and share the official payment link.
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ck-section">
        <div className="ck-wrap">
          <div className="ck-head">
            <span className="ck-kicker">Need help?</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="ck-faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <BookingSuccessModal
        isOpen={Boolean(successData)}
        onClose={() => setSuccessData(null)}
        data={successData}
      />
    </div>
  );
}
