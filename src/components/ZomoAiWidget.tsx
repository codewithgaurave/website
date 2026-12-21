'use client';

import React, { useEffect, useRef, useState } from 'react';
import { getApiBaseUrl } from '@/lib/apiConfig';

interface PaymentAction {
  paymentSessionId: string;
  orderId: string;
  environment: string;
  amount: number;
  jobId: string;
  jobCode: string;
  packageName: string;
  paid?: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  quickReplies?: string[];
  leadSaved?: boolean;
  paymentAction?: PaymentAction | null;
}

const makeId = () => `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

const INITIAL_BOT_MESSAGE: ChatMessage = {
  id: 'welcome_1',
  sender: 'bot',
  text: 'Namaste! 👋 Welcome to Zomocook.\n\nMain ZOMO AI hoon. Aapko kis tarah ki help chahiye?',
  quickReplies: [
    '👨‍🍳 Hire Home Cook',
    '🏨 Commercial Staff',
    '⚡ Daily / Urgent Staff',
    '🎉 Chef for Party',
    '💼 Find a Job',
  ],
};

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
      <path
        d="M14.5 3.5L17.1 10.9L24.5 13.5L17.1 16.1L14.5 23.5L11.9 16.1L4.5 13.5L11.9 10.9L14.5 3.5Z"
        fill="white"
      />
      <path
        d="M24.5 19L25.7 22.3L29 23.5L25.7 24.7L24.5 28L23.3 24.7L20 23.5L23.3 22.3L24.5 19Z"
        fill="#FDE047"
      />
      <circle cx="24.5" cy="7.5" r="1.5" fill="#A7F3D0" />
    </svg>
  );
}

export default function ZomoAiWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_BOT_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const [payingOrderId, setPayingOrderId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [isOpen, messages, isTyping]);

  const handlePayNow = async (msgId: string, action: PaymentAction) => {
    if (payingOrderId) return;
    setPayingOrderId(action.orderId);
    try {
      if (typeof window !== 'undefined' && !(window as unknown as { Cashfree?: unknown }).Cashfree) {
        await new Promise<void>((resolve) => {
          const script = document.createElement('script');
          script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => resolve();
          document.body.appendChild(script);
        });
      }

      const CashfreeCtor = (window as unknown as {
        Cashfree?: (opts: { mode: string }) => {
          checkout: (opts: { paymentSessionId: string; redirectTarget: string }) => Promise<{ error?: { message?: string } }>;
        };
      }).Cashfree;

      if (!CashfreeCtor) {
        throw new Error('Payment gateway could not be loaded.');
      }

      const cfEnv =
        action.environment === 'SANDBOX' || action.environment === 'TEST'
          ? 'sandbox'
          : 'production';
      const cashfree = CashfreeCtor({ mode: cfEnv });
      const res = await cashfree.checkout({
        paymentSessionId: action.paymentSessionId,
        redirectTarget: '_modal',
      });

      if (res?.error) {
        setMessages((prev) => [
          ...prev,
          {
            id: makeId(),
            sender: 'bot',
            text: `Payment complete nahi ho payi (${res.error.message || 'Cancelled'}). Aap upar wale Pay button se dubara try kar sakte hain.`,
          },
        ]);
        return;
      }

      const apiBase = getApiBaseUrl();
      const token = typeof window !== 'undefined' ? localStorage.getItem('zomocook_token') || '' : '';
      if (token && action.orderId) {
        await fetch(`${apiBase}/api/payments/verify`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            orderId: action.orderId,
            jobId: action.jobId,
            type: 'job_post_fee',
          }),
        }).catch(() => {});
      }

      setMessages((prev) => [
        ...prev.map((m) =>
          m.id === msgId && m.paymentAction
            ? { ...m, paymentAction: { ...m.paymentAction, paid: true } }
            : m
        ),
        {
          id: makeId(),
          sender: 'bot',
          text: `🎉 Payment Successful! (₹${action.amount.toLocaleString('en-IN')})\n\nBooking ID: ${action.jobCode}\nPackage: ${action.packageName}\n\nHamari team ab aapki requirement par kaam shuru kar rahi hai.`,
        },
      ]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Payment error';
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          sender: 'bot',
          text: `Payment start karne me issue aaya: ${msg}. Aap +91 95198 08734 par call kar sakte hain.`,
        },
      ]);
    } finally {
      setPayingOrderId(null);
    }
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: makeId(),
      sender: 'user',
      text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputValue('');
    setIsTyping(true);

    try {
      const apiHistory = nextMessages.map((m) => ({
        role: m.sender === 'bot' ? 'assistant' : 'user',
        content: m.text,
      }));

      const res = await fetch('/api/zomo-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiHistory }),
      });

      const data = await res.json().catch(() => ({}));
      const replyText =
        data.reply ||
        'Maaf kijiye, abhi response nahi aa paya. Aap +91 95198 08734 par call kar sakte hain.';

      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          sender: 'bot',
          text: replyText,
          quickReplies: Array.isArray(data.quickReplies) ? data.quickReplies : [],
          leadSaved: Boolean(data.leadSaved),
          paymentAction: data.paymentAction || null,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          sender: 'bot',
          text: 'Network error aa raha hai. Kripya thodi der baad try karein ya +91 95198 08734 par call karein.',
          quickReplies: ['Try Again'],
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickReply = (label: string) => {
    if (label.includes('95198 08734')) {
      window.location.href = 'tel:+919519808734';
      return;
    }
    sendMessage(label);
  };

  const handleReset = () => {
    setMessages([{ ...INITIAL_BOT_MESSAGE, id: makeId() }]);
    setInputValue('');
    setIsTyping(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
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
          background: linear-gradient(135deg, #0f172a 0%, #166534 65%, #0d9488 100%);
          color: #ffffff;
          padding: 15px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-shrink: 0;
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
          background: rgba(255, 255, 255, 0.16);
          display: grid;
          place-items: center;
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
          word-break: break-word;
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
        .zomo-ai-lead-badge {
          display: inline-block;
          margin-top: 6px;
          padding: 3px 8px;
          border-radius: 999px;
          background: #ecfdf5;
          color: #047857;
          border: 1px solid #a7f3d0;
          font-size: 11px;
          font-weight: 700;
        }
        .zomo-ai-pay-card {
          margin-top: 10px;
          padding: 11px 12px;
          border-radius: 12px;
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
        }
        .zomo-ai-pay-btn {
          width: 100%;
          margin-top: 8px;
          padding: 10px 14px;
          border: 0;
          border-radius: 9px;
          background: linear-gradient(110deg, #16a34a, #0d9488);
          color: #ffffff;
          font-weight: 800;
          font-size: 13px;
          cursor: pointer;
        }
        .zomo-ai-pay-btn:disabled {
          opacity: 0.65;
          cursor: default;
        }
        .zomo-ai-options {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 8px;
          margin: 10px 0 16px;
        }
        .zomo-ai-options button {
          position: relative;
          border: 1.5px solid #16834a;
          color: #16834a;
          background: #ffffff;
          padding: 9px 13px;
          border-radius: 12px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 700;
          transition: background 0.15s ease, transform 0.15s ease;
        }
        .zomo-ai-options button:hover {
          background: #e9f6ed;
          transform: translateY(-1px);
        }
        .zomo-ai-chip-badge {
          position: absolute;
          top: -10px;
          left: 10px;
          padding: 2px 8px;
          border-radius: 999px;
          font-size: 9.5px;
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: 0.2px;
          white-space: nowrap;
          pointer-events: none;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
        }
        .zomo-ai-chip-badge.recommended {
          background: #86efac;
          color: #064e3b;
        }
        .zomo-ai-chip-badge.fast {
          background: #bae6fd;
          color: #0c4a6e;
        }
        .zomo-ai-typing {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 10px 14px;
          background: #ffffff;
          border: 1px solid #e9eee9;
          border-radius: 13px;
          font-size: 12.5px;
          color: #64748b;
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
        .zomo-ai-input:focus {
          border-color: #16834a;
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
        .zomo-ai-send:disabled {
          opacity: 0.55;
          cursor: not-allowed;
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
                <ZomoAiLogoIcon size={24} />
              </div>
              <div>
                <strong>ZOMO AI</strong>
                <small>● Online | Smart Hiring Assistant</small>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                type="button"
                onClick={handleReset}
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
            {messages.map((m, idx) => {
              const isLastBot = idx === messages.length - 1 && m.sender === 'bot';
              return (
                <React.Fragment key={m.id}>
                  <div className={`zomo-ai-msg ${m.sender}`}>
                    {m.text}
                    {m.leadSaved && (
                      <div>
                        <span className="zomo-ai-lead-badge">✓ Requirement Saved to Zomocook Team</span>
                      </div>
                    )}
                    {m.paymentAction && (
                      <div className="zomo-ai-pay-card">
                        <div style={{ fontSize: 12, fontWeight: 700, color: '#065f46' }}>
                          {m.paymentAction.packageName} · {m.paymentAction.jobCode}
                        </div>
                        <button
                          type="button"
                          className="zomo-ai-pay-btn"
                          disabled={Boolean(m.paymentAction.paid) || payingOrderId === m.paymentAction.orderId}
                          onClick={() => handlePayNow(m.id, m.paymentAction!)}
                        >
                          {m.paymentAction.paid
                            ? '✓ Paid & Activated'
                            : payingOrderId === m.paymentAction.orderId
                              ? 'Opening Cashfree...'
                              : `💳 Pay ₹${m.paymentAction.amount.toLocaleString('en-IN')} Now`}
                        </button>
                      </div>
                    )}
                  </div>
                  {isLastBot && m.quickReplies && m.quickReplies.length > 0 && !isTyping && (
                    <div className="zomo-ai-options">
                      {m.quickReplies.map((label) => {
                        const lower = label.toLowerCase();
                        const badge =
                          lower.includes('299') || lower.includes('register job') || lower.includes('standard cook')
                            ? { text: 'Recommended', cls: 'recommended' }
                            : lower.includes('quick hiring') || lower.includes('dedicated')
                              ? { text: 'Fast Process', cls: 'fast' }
                              : null;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => handleQuickReply(label)}
                          >
                            {badge && (
                              <span className={`zomo-ai-chip-badge ${badge.cls}`}>
                                {badge.text}
                              </span>
                            )}
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </React.Fragment>
              );
            })}
            {isTyping && <div className="zomo-ai-typing">ZOMO AI is typing...</div>}
            <div ref={messagesEndRef} />
          </div>

          <form className="zomo-ai-input-area" onSubmit={handleSubmit}>
            <input
              className="zomo-ai-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about cook, staff, rates, or jobs..."
              disabled={isTyping}
              required
            />
            <button className="zomo-ai-send" type="submit" disabled={isTyping} aria-label="Send message">
              ➤
            </button>
          </form>
          <footer className="zomo-ai-footer">Powered by Zomocook AI</footer>
        </div>
      )}
    </>
  );
}
