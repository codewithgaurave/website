'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ChatChoice {
  label: string;
  onClick: () => void;
}

interface PackagePlan {
  name: string;
  rate: number;
  discount: number;
  months: string;
  replace: string;
  serviceCharges: number;
  gst: number;
  finalPrice: number;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text?: string;
  choices?: ChatChoice[];
  packages?: PackagePlan[];
  payUrl?: string;
}

interface CustomerState {
  type?: 'Customer' | 'Partner';
  staff?: string;
  details?: string;
  city?: string;
  quantity?: number;
  salary?: number | string;
  name?: string;
  mobile?: string;
  experience?: string;
  contact?: string;
  plan?: string;
  amount?: number;
}

const makeId = () => `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

function ZomoAiLogoIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Main 4-point AI Sparkle */}
      <path
        d="M14.5 3.5L17.1 10.9L24.5 13.5L17.1 16.1L14.5 23.5L11.9 16.1L4.5 13.5L11.9 10.9L14.5 3.5Z"
        fill="white"
      />
      {/* Secondary AI Sparkle */}
      <path
        d="M24.5 19L25.7 22.3L29 23.5L25.7 24.7L24.5 28L23.3 24.7L20 23.5L23.3 22.3L24.5 19Z"
        fill="#FDE047"
      />
      {/* Tiny Accent Star */}
      <circle cx="24.5" cy="7.5" r="1.5" fill="#A7F3D0" />
    </svg>
  );
}

export default function ZomoAiWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const stepRef = useRef<number>(0);
  const customerRef = useRef<CustomerState>({});
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const initializedRef = useRef(false);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  };

  const addBot = (text: string, choices?: ChatChoice[]) => {
    setMessages((prev) => [...prev, { id: makeId(), sender: 'bot', text, choices }]);
    scrollToBottom();
  };

  const addUser = (text: string) => {
    setMessages((prev) => [...prev, { id: makeId(), sender: 'user', text }]);
    scrollToBottom();
  };

  const saveLead = async (payload: Record<string, string>) => {
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceType: 'ZOMO AI Assistant',
          queryCategory: 'ZOMO AI Chat Lead',
          sourceUrl: typeof window !== 'undefined' ? window.location.pathname : '/',
          ...payload,
        }),
      });
    } catch {
      // non-blocking
    }
  };

  const selectStaff = (type: string) => {
    addUser(type);
    customerRef.current.staff = type;
    stepRef.current = 2;
    addBot('Aapko kitne staff chahiye aur kis cuisine ka?');
  };

  const selectPartner = (type: string) => {
    addUser(type);
    customerRef.current.staff = type;
    stepRef.current = 21;
    addBot('Aapka experience kitne saal ka hai?');
  };

  const handlePayment = () => {
    addUser('Yes, Proceed');
    const c = customerRef.current;
    addBot(
      `Thank you ${c.name || ''} ji! 😊\n\nYour ${c.plan} package is ready for activation.\n\nFinal Amount: ₹${(c.amount || 0).toLocaleString('en-IN')}\n\nClick below to continue with package activation.`
    );
    setMessages((prev) => [
      ...prev,
      {
        id: makeId(),
        sender: 'bot',
        payUrl: 'https://payments.cashfree.com/forms/zomopackage',
      },
    ]);
    scrollToBottom();
  };

  const showPackages = () => {
    const c = customerRef.current;
    const qty = Number(c.quantity || 1);
    const sal = Number(c.salary || 0);
    const total = sal * qty;

    addBot(
      `Thank you ${c.name || ''} ji! 😊\n\nAapki hiring requirement:\n\nStaff: ${c.staff}\nQuantity: ${qty}\nMonthly salary per staff: ₹${sal.toLocaleString('en-IN')}\nLocation: ${c.city}\n\nTotal Monthly Staff Salary: ₹${total.toLocaleString('en-IN')}\n\nAapke liye ye packages available hain:`
    );

    const plansDef = [
      { name: 'BASIC', rate: 0.4, discount: 0, months: '3 Months', replace: '1 Replacement' },
      { name: 'STANDARD', rate: 0.6, discount: 0.1, months: '6 Months', replace: '2 Replacements' },
      { name: 'PREMIUM', rate: 1, discount: 0.2, months: '11 Months', replace: '4 Replacements' },
    ];

    const packages: PackagePlan[] = plansDef.map((p) => {
      const fee = total * p.rate * (1 - p.discount);
      const gst = fee * 0.18;
      const finalPrice = Math.round(fee + gst);
      return {
        ...p,
        serviceCharges: Math.round(total * p.rate),
        gst: Math.round(gst),
        finalPrice,
      };
    });

    setMessages((prev) => [...prev, { id: makeId(), sender: 'bot', packages }]);
    scrollToBottom();
  };

  const handleSelectPlan = (pkg: PackagePlan) => {
    customerRef.current.plan = pkg.name;
    customerRef.current.amount = pkg.finalPrice;
    addUser(`Select ${pkg.name} Package`);
    addBot(
      `Excellent choice! 😊\n\nYour ${pkg.name} package price is ₹${pkg.finalPrice.toLocaleString('en-IN')} including GST.\n\nShall I share the package activation payment link?`,
      [
        { label: 'Yes, Proceed', onClick: handlePayment },
        {
          label: 'Talk to Team',
          onClick: () => {
            addUser('Talk to Team');
            addBot('Sure! Our Zomocook team will assist you with your hiring requirement.');
          },
        },
      ]
    );
  };

  const startConversation = () => {
    stepRef.current = 0;
    customerRef.current = {};
    setMessages([]);
    addBot('Namaste! 👋 Welcome to Zomocook.\n\nMain ZOMO AI hoon. Aapko kis tarah ki help chahiye?', [
      {
        label: '👨‍🍳 Hire Staff',
        onClick: () => {
          addUser('Hire Staff');
          customerRef.current.type = 'Customer';
          stepRef.current = 1;
          addBot('Bilkul sir! Aapko kis type ka staff chahiye?', [
            { label: 'Home Cook', onClick: () => selectStaff('Home Cook') },
            { label: 'Commercial Staff', onClick: () => selectStaff('Commercial Staff') },
            { label: 'Chef for Party', onClick: () => selectStaff('Chef on Demand') },
          ]);
        },
      },
      {
        label: '💼 Find a Job',
        onClick: () => {
          addUser('Find a Job');
          customerRef.current.type = 'Partner';
          stepRef.current = 20;
          addBot('Welcome to Zomocook Partner! Aap kis position ke liye job chahte hain?', [
            { label: 'Chef', onClick: () => selectPartner('Chef') },
            { label: 'Home Cook', onClick: () => selectPartner('Home Cook') },
            { label: 'Helper / Waiter', onClick: () => selectPartner('Helper / Waiter') },
          ]);
        },
      },
    ]);
  };

  useEffect(() => {
    if (!initializedRef.current) {
      initializedRef.current = true;
      startConversation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUserInput = (text: string) => {
    addUser(text);
    const step = stepRef.current;
    const c = customerRef.current;

    if (step === 2) {
      c.details = text;
      stepRef.current = 3;
      addBot('Aapki hiring location kya hai?');
    } else if (step === 3) {
      c.city = text;
      stepRef.current = 4;
      addBot('Kitne staff chahiye?');
    } else if (step === 4) {
      const qty = parseInt(text, 10);
      if (!qty || qty < 1) {
        addBot('Please valid staff quantity enter karein.');
        return;
      }
      c.quantity = qty;
      stepRef.current = 5;
      addBot('Per staff monthly salary kitni rahegi? (₹)');
    } else if (step === 5) {
      const sal = parseInt(text.replace(/[^0-9]/g, ''), 10);
      if (!sal || sal < 1) {
        addBot('Please valid salary enter karein.');
        return;
      }
      c.salary = sal;
      stepRef.current = 6;
      addBot('Aapka naam kya hai?');
    } else if (step === 6) {
      c.name = text;
      stepRef.current = 7;
      addBot('Aapka mobile number share karein.');
    } else if (step === 7) {
      c.mobile = text;
      stepRef.current = 8;
      addBot('Thank you! Aapki requirement note ho gayi hai.');
      saveLead({
        name: c.name || 'ZOMO AI Customer',
        phone: text.replace(/\D/g, '').slice(-10) || text,
        city: c.city || '',
        message: `ZOMO AI Customer Lead\nStaff Type: ${c.staff}\nDetails: ${c.details}\nQuantity: ${c.quantity}\nMonthly Salary: ₹${c.salary}\nCity: ${c.city}`,
      });
      showPackages();
    } else if (step === 21) {
      c.experience = text;
      stepRef.current = 22;
      addBot('Aapka expected monthly salary kya hai?');
    } else if (step === 22) {
      c.salary = text;
      stepRef.current = 23;
      addBot('Aapka naam kya hai?');
    } else if (step === 23) {
      c.name = text;
      stepRef.current = 24;
      addBot('Aapka mobile number aur preferred job location share karein.');
    } else if (step === 24) {
      c.contact = text;
      addBot(
        `Thank you ${c.name || ''} ji! Aapki partner enquiry note ho gayi hai. Our HR team can assist you with the registration process.`
      );
      saveLead({
        name: c.name || 'ZOMO AI Partner',
        phone: text.replace(/\D/g, '').slice(-10) || text,
        profession: c.staff || 'Partner',
        message: `ZOMO AI Partner Enquiry\nPosition: ${c.staff}\nExperience: ${c.experience}\nExpected Salary: ${c.salary}\nContact & Location: ${text}`,
      });
      stepRef.current = 0;
    } else {
      addBot('Main aapki help kar sakta hoon. Please apni requirement thodi detail mein batayein.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = inputValue.trim();
    if (!text) return;
    setInputValue('');
    handleUserInput(text);
  };

  return (
    <>
      <style jsx>{`
        .zomo-ai-launcher {
          position: fixed;
          right: 16px;
          bottom: 136px;
          height: 44px;
          padding: 0 14px 0 10px;
          border: 1.5px solid rgba(255, 255, 255, 0.35);
          border-radius: 999px;
          background: linear-gradient(135deg, #0f172a 0%, #166534 55%, #0d9488 100%);
          color: #ffffff;
          cursor: pointer;
          box-shadow: 0 8px 26px rgba(13, 148, 136, 0.45);
          z-index: 9998;
          display: flex;
          align-items: center;
          gap: 7px;
          font-weight: 800;
          font-size: 13px;
          letter-spacing: 0.3px;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        .zomo-ai-launcher:hover {
          transform: translateY(-2px) scale(1.03);
          box-shadow: 0 12px 30px rgba(13, 148, 136, 0.58);
        }
        .zomo-ai-badge-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 8px #4ade80;
        }
        .zomo-ai-chat {
          position: fixed;
          right: 25px;
          bottom: 98px;
          width: 390px;
          height: 600px;
          max-height: 80dvh;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 12px 42px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 10001;
          color: #26352b;
        }
        .zomo-ai-header {
          background: #16834a;
          color: #ffffff;
          padding: 15px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          shrink: 0;
        }
        .zomo-ai-brand {
          display: flex;
          gap: 11px;
          align-items: center;
        }
        .zomo-ai-logo {
          width: 42px;
          height: 42px;
          border-radius: 13px;
          background: rgba(255, 255, 255, 0.18);
          display: grid;
          place-items: center;
          font-size: 22px;
        }
        .zomo-ai-brand small {
          display: block;
          margin-top: 2px;
          font-size: 11px;
          opacity: 0.92;
        }
        .zomo-ai-close {
          background: none;
          border: 0;
          color: #ffffff;
          font-size: 26px;
          line-height: 1;
          cursor: pointer;
        }
        .zomo-ai-messages {
          flex: 1;
          overflow-y: auto;
          padding: 15px;
          background: #f7faf8;
        }
        .zomo-ai-msg {
          padding: 11px 14px;
          border-radius: 13px;
          margin-bottom: 10px;
          font-size: 13.5px;
          line-height: 1.55;
          max-width: 90%;
          white-space: pre-wrap;
        }
        .zomo-ai-msg.bot {
          background: #ffffff;
          border: 1px solid #e9eee9;
        }
        .zomo-ai-msg.user {
          background: #dff2e5;
          margin-left: auto;
          text-align: left;
        }
        .zomo-ai-options {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 6px 0 14px;
        }
        .zomo-ai-options button {
          border: 1px solid #16834a;
          color: #16834a;
          background: #ffffff;
          padding: 8px 12px;
          border-radius: 10px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 600;
        }
        .zomo-ai-options button:hover {
          background: #e9f6ed;
        }
        .zomo-ai-package {
          background: #ffffff;
          border: 1px solid #dddddd;
          border-radius: 12px;
          padding: 12px;
          margin: 9px 0;
          font-size: 13px;
        }
        .zomo-ai-package strong {
          color: #16834a;
        }
        .zomo-ai-package hr {
          border: 0;
          border-top: 1px solid #eeeeee;
          margin: 8px 0;
        }
        .zomo-ai-pkg-btn,
        .zomo-ai-pay {
          background: #16834a;
          color: #ffffff;
          border: 0;
          border-radius: 9px;
          padding: 10px 14px;
          cursor: pointer;
          width: 100%;
          margin-top: 9px;
          font-weight: 700;
          font-size: 13px;
        }
        .zomo-ai-pay {
          display: block;
          text-align: center;
          text-decoration: none;
          margin-bottom: 10px;
        }
        .zomo-ai-input-area {
          display: flex;
          gap: 8px;
          padding: 11px;
          border-top: 1px solid #eeeeee;
          background: #ffffff;
        }
        .zomo-ai-input {
          flex: 1;
          min-width: 0;
          padding: 11px 12px;
          border: 1px solid #dddddd;
          border-radius: 10px;
          outline: none;
          font-size: 13.5px;
        }
        .zomo-ai-send {
          background: #16834a;
          color: #ffffff;
          border: 0;
          border-radius: 10px;
          padding: 0 16px;
          cursor: pointer;
          font-size: 15px;
        }
        .zomo-ai-footer {
          text-align: center;
          padding: 7px;
          color: #999999;
          font-size: 11px;
          background: #ffffff;
        }
        @media (min-width: 768px) {
          .zomo-ai-launcher {
            right: 32px;
            bottom: 102px;
            height: 48px;
            padding: 0 18px 0 13px;
            font-size: 14px;
          }
        }
        @media (max-width: 480px) {
          .zomo-ai-chat {
            right: 10px;
            bottom: 85px;
            width: calc(100% - 20px);
            height: 76dvh;
          }
        }
      `}</style>

      {!isOpen && (
        <button
          type="button"
          className="zomo-ai-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open ZOMO AI Assistant"
          title="ZOMO AI Assistant"
        >
          <ZomoAiLogoIcon size={22} />
          <span>ZOMO AI</span>
          <span className="zomo-ai-badge-dot" />
        </button>
      )}

      {isOpen && (
        <div className="zomo-ai-chat" role="dialog" aria-label="ZOMO AI Smart Hiring Assistant">
          <header className="zomo-ai-header">
            <div className="zomo-ai-brand">
              <div className="zomo-ai-logo">
                <ZomoAiLogoIcon size={26} />
              </div>
              <div>
                <strong>ZOMO AI</strong>
                <small>● Online | Smart Hiring Assistant</small>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                onClick={startConversation}
                title="Restart chat"
                style={{
                  background: 'rgba(255,255,255,0.16)',
                  border: 0,
                  color: '#fff',
                  borderRadius: 8,
                  padding: '4px 8px',
                  fontSize: 11,
                  cursor: 'pointer',
                }}
              >
                Reset
              </button>
              <button
                type="button"
                className="zomo-ai-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close ZOMO AI"
              >
                ×
              </button>
            </div>
          </header>

          <div className="zomo-ai-messages">
            {messages.map((m) => (
              <React.Fragment key={m.id}>
                {m.text && <div className={`zomo-ai-msg ${m.sender}`}>{m.text}</div>}
                {m.choices && (
                  <div className="zomo-ai-options">
                    {m.choices.map((ch) => (
                      <button key={ch.label} type="button" onClick={ch.onClick}>
                        {ch.label}
                      </button>
                    ))}
                  </div>
                )}
                {m.packages &&
                  m.packages.map((p) => (
                    <div key={p.name} className="zomo-ai-package">
                      <strong>{p.name} PLAN</strong>
                      <br />
                      <small>
                        {p.months} Guarantee | {p.replace}
                      </small>
                      <hr />
                      Service Charges: ₹{p.serviceCharges.toLocaleString('en-IN')}
                      <br />
                      Discount: {Math.round(p.discount * 100)}%
                      <br />
                      GST: ₹{p.gst.toLocaleString('en-IN')}
                      <br />
                      <strong>Final Price: ₹{p.finalPrice.toLocaleString('en-IN')}</strong>
                      <button
                        type="button"
                        className="zomo-ai-pkg-btn"
                        onClick={() => handleSelectPlan(p)}
                      >
                        Select {p.name}
                      </button>
                    </div>
                  ))}
                {m.payUrl && (
                  <a
                    href={m.payUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="zomo-ai-pay"
                  >
                    Activate Package &amp; Pay
                  </a>
                )}
              </React.Fragment>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="zomo-ai-input-area" onSubmit={handleSubmit}>
            <input
              className="zomo-ai-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              required
            />
            <button className="zomo-ai-send" type="submit" aria-label="Send message">
              ➤
            </button>
          </form>
          <footer className="zomo-ai-footer">Powered by Zomocook AI</footer>
        </div>
      )}
    </>
  );
}
