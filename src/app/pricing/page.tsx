"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { ArrowRight, Check, ChevronDown, Search, X } from "lucide-react";
import OtpPhoneField from "@/components/forms/OtpPhoneField";
import HotelStaffHiringModal, {
  ServiceTabType,
} from "@/components/modals/HotelStaffHiringModal";

const MASTER_ROLES = [
  "Home Cook",
  "Female Cook",
  "Male Cook",
  "Personal Chef",
  "Multi-Cuisine Cook",
  "Executive Chef",
  "Head Chef",
  "Sous Chef",
  "CDP",
  "DCDP",
  "Commi 1",
  "Commi 2",
  "Commi 3",
  "Indian Chef",
  "Chinese Chef",
  "Continental Chef",
  "Tandoor Chef",
  "Bakery Chef",
  "Fast Food Chef",
  "Kitchen Helper",
  "Assistant Cook",
  "Waiter / Steward",
  "Captain / Supervisor",
  "Restaurant Manager",
  "Hotel Manager",
  "Barista",
  "Housekeeping Staff",
  "Cleaner",
  "Other",
];

const SELF_PACKAGES = [
  {
    name: "Basic",
    duration: "3 Months Service Support",
    price: "₹4,999",
    unit: "/ one-time",
    sub: "Fixed service charge",
    popular: false,
    packageValue: "Basic · 3 Months",
    features: [
      "Post job requirements through app",
      "Self-shortlist candidate profiles",
      "Schedule cook trials with OTP",
      "Candidate verification",
      "Replacement support",
    ],
  },
  {
    name: "Standard",
    duration: "6 Months Service Support",
    price: "₹9,999",
    unit: "/ one-time",
    sub: "Fixed service charge",
    popular: true,
    packageValue: "Standard · 6 Months",
    features: [
      "All Basic features",
      "Multiple cook trials",
      "Priority candidate shortlisting",
      "Alternate cook arrangement during leave",
      "Send offers & sign digital agreements",
      "Raise replacement requests",
    ],
  },
  {
    name: "Premium",
    duration: "12 Months Service Support",
    price: "₹14,999",
    unit: "/ one-time",
    sub: "Fixed service charge",
    popular: false,
    packageValue: "Premium · 12 Months",
    features: [
      "All Standard features",
      "Multiple cook trials",
      "Priority candidate shortlisting",
      "Alternate cook arrangement during leave",
      "Dedicated Lead Manager for faster assistance",
      "Digital offer & agreement management",
    ],
  },
];

const DEDICATED_PACKAGES = [
  {
    name: "Basic",
    duration: "3 Months Service Support",
    price: "40%",
    unit: "of one month's salary",
    sub: "One-time service charge",
    popular: false,
    packageValue: "Basic · 3 Months",
    features: [
      "Dedicated HR & Lead Manager support",
      "Recruitment & candidate shortlisting",
      "Candidate verification",
      "Cook trials and interview coordination",
      "Replacement support",
    ],
  },
  {
    name: "Standard",
    duration: "6 Months Service Support",
    price: "60%",
    unit: "of one month's salary",
    sub: "One-time service charge",
    popular: true,
    packageValue: "Standard · 6 Months",
    features: [
      "All Basic features",
      "Multiple cook trials",
      "Priority candidate shortlisting",
      "Alternate cook arrangement during leave",
      "Trial, interview and joining coordination",
    ],
  },
  {
    name: "Premium",
    duration: "12 Months Service Support",
    price: "100%",
    unit: "of one month's salary",
    sub: "One-time service charge",
    popular: false,
    packageValue: "Premium · 12 Months",
    features: [
      "All Standard features",
      "Dedicated Lead Manager for faster assistance",
      "Priority candidate shortlisting",
      "Alternate cook arrangement during leave",
      "Offer and joining management",
      "Replacement support on call",
    ],
  },
];

const COMPARISON_ROWS = [
  ["Service support", "3 months", "6 months", "12 months", "3 months", "6 months", "12 months"],
  ["Post job through app", "✓", "✓", "✓", "HR-managed", "HR-managed", "HR-managed"],
  ["Candidate shortlisting", "Self", "Self + priority", "Self + priority", "HR-managed", "Priority HR", "Priority HR"],
  ["Trial coordination", "✓", "Multiple trials", "Multiple trials", "✓", "Multiple trials", "Multiple trials"],
  ["Candidate verification", "✓", "✓", "✓", "✓", "✓", "✓"],
  ["Alternate cook during leave", "—", "✓", "✓", "As per package", "✓", "✓"],
  ["Dedicated Lead Manager", "—", "—", "✓", "Dedicated HR support", "Dedicated HR support", "Dedicated HR support"],
  ["Service charge", "₹4,999", "₹9,999", "₹14,999", "40% salary", "60% salary", "100% salary"],
];

const STEPS = [
  {
    num: "01",
    title: "Share Requirement",
    desc: "Tell us the role, salary, location, working hours and joining expectation.",
  },
  {
    num: "02",
    title: "Choose Package",
    desc: "Select Self-Hiring or Dedicated Service Support and confirm the quotation.",
  },
  {
    num: "03",
    title: "Shortlist & Trial",
    desc: "Review suitable profiles, arrange interviews or trials and select your candidate.",
  },
  {
    num: "04",
    title: "Offer & Joining",
    desc: "Complete the offer and service formalities and coordinate joining.",
  },
];

const FAQS = [
  {
    q: "Are package charges separate from the staff salary?",
    a: "Yes. Package charges are one-time service charges. The customer's monthly salary payment to the staff member is separate.",
  },
  {
    q: "Are GST charges included?",
    a: "No. GST, if applicable, will be charged extra and shown in the quotation or invoice.",
  },
  {
    q: "What is the difference between Self-Hiring and Dedicated Support?",
    a: "With Self-Hiring, you manage job posting, profile shortlisting and hiring steps through the app. With Dedicated Support, Zomocook's Lead Manager and HR team coordinate recruitment and candidate selection.",
  },
  {
    q: "How quickly will I receive candidate profiles?",
    a: "For Dedicated Service Support, the target candidate shortlisting timeline is 24–48 hours. Actual timelines depend on the position, location and candidate availability.",
  },
  {
    q: "Does every package include replacement support?",
    a: "Replacement support is included according to the selected package, service validity and applicable terms shown in your quotation.",
  },
  {
    q: "Can I use these packages for domestic and commercial hiring?",
    a: "Yes. The two hiring models are designed for permanent domestic cook hiring and commercial hospitality staffing. The applicable role and scope will be confirmed in your quotation.",
  },
];

export default function PricingPage() {
  // Dedicated Package Calculator state
  const [calcSalary, setCalcSalary] = useState<string>("20000");
  const [calcTier, setCalcTier] = useState<string>("0.6");

  const estimatedCharge = useMemo(() => {
    const s = Math.max(0, Number(calcSalary) || 0);
    const p = Number(calcTier) || 0;
    return Math.round(s * p).toLocaleString("en-IN");
  }, [calcSalary, calcTier]);

  // Enquiry Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [customerType, setCustomerType] = useState("");
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [city, setCity] = useState("");
  const [model, setModel] = useState("");
  const [pkg, setPkg] = useState("");
  const [expectedSalary, setExpectedSalary] = useState("");
  const [details, setDetails] = useState("");

  // Multi-select dropdown state
  const [roleOpen, setRoleOpen] = useState(false);
  const [roleSearch, setRoleSearch] = useState("");
  const [roleError, setRoleError] = useState("");
  const roleBoxRef = useRef<HTMLDivElement>(null);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Service Hiring Modal state
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [hireModalService, setHireModalService] = useState<ServiceTabType | undefined>(
    undefined
  );

  const filteredRoles = useMemo(() => {
    const q = roleSearch.trim().toLowerCase();
    if (!q) return MASTER_ROLES;
    return MASTER_ROLES.filter((r) => r.toLowerCase().includes(q));
  }, [roleSearch]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (roleBoxRef.current && !roleBoxRef.current.contains(e.target as Node)) {
        setRoleOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRoleOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const toggleRole = (role: string) => {
    setRoleError("");
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const handleSelectPackage = (modelName: string, packageValue: string) => {
    setModel(modelName);
    setPkg(packageValue);
    const el = document.getElementById("enquiry");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (!phoneVerified) {
      setSubmitStatus({
        type: "error",
        message: "Please verify your mobile number with OTP before submitting the enquiry.",
      });
      return;
    }
    if (selectedRoles.length === 0) {
      setRoleError("Please select at least one position / role.");
      setRoleOpen(true);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          city: city.trim(),
          subject: `Hiring Package Enquiry - ${model || "General"} (${pkg || "Unspecified"})`,
          message: [
            `Hiring Type: ${customerType}`,
            `Positions: ${selectedRoles.join(", ")}`,
            `Preferred Model: ${model}`,
            `Preferred Package: ${pkg || "Not specified"}`,
            expectedSalary ? `Expected Monthly Salary: ₹${expectedSalary}` : null,
            details.trim() ? `Additional Requirement: ${details.trim()}` : null,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit enquiry. Please try again.");
      }

      setSubmitStatus({
        type: "success",
        message:
          "Thank you! Your hiring package enquiry has been received. Our team will contact you shortly.",
      });
      Swal.fire({
        icon: "success",
        title: "Package Enquiry Received!",
        text: `Thank you ${name.trim()}. Our staffing team will call you shortly with verified options.`,
        confirmButtonColor: "#2563eb",
      });
      setName("");
      setCity("");
      setCustomerType("");
      setSelectedRoles([]);
      setModel("");
      setPkg("");
      setExpectedSalary("");
      setDetails("");
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setSubmitStatus({ type: "error", message: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#15243b]">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b3a76] via-[#082b59] to-[#071a32] text-white pt-32 sm:pt-36 pb-20 lg:pt-40 lg:pb-24">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
            backgroundSize: "23px 23px",
          }}
        />
        <div className="absolute -top-24 right-[12%] w-96 h-96 rounded-full bg-[#1c5797]/40 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.15fr_0.85fr] items-center gap-12">
          <div>
            <span className="inline-flex items-center gap-2.5 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-[11px] font-extrabold tracking-widest text-[#e4efff] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#ffd65a]" />
              PERMANENT STAFFING • DOMESTIC &amp; COMMERCIAL
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black leading-[1.07] tracking-tight mt-6 mb-4">
              Hire the Right Staff.
              <br />
              <span className="text-[#ffd65a]">Choose Your Support Model.</span>
            </h1>

            <p className="text-base sm:text-[17px] text-[#d7e5f8] max-w-xl mb-7 leading-relaxed">
              Permanent hiring support for households, hotels, restaurants, cafés and cloud
              kitchens. Choose app-led Self-Hiring or Dedicated HR Support from Zomocook.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#models"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-extrabold text-sm text-white bg-gradient-to-r from-[#ed242b] to-[#ff6735] shadow-lg shadow-[#ed242b]/30 hover:-translate-y-0.5 transition"
              >
                Explore Hiring Packages <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-extrabold text-sm bg-white text-[#104b91] hover:-translate-y-0.5 transition"
              >
                Request a Quote
              </a>
            </div>

            <div className="flex flex-wrap gap-2.5 mt-6">
              <span className="border border-white/20 bg-white/10 px-3.5 py-2 rounded-full text-xs font-bold text-[#e9f2ff]">
                🏠 Domestic Cook Hiring
              </span>
              <span className="border border-white/20 bg-white/10 px-3.5 py-2 rounded-full text-xs font-bold text-[#e9f2ff]">
                🏨 Hotel &amp; Restaurant Staffing
              </span>
              <span className="border border-white/20 bg-white/10 px-3.5 py-2 rounded-full text-xs font-bold text-[#e9f2ff]">
                👨‍🍳 Chefs &amp; Kitchen Teams
              </span>
            </div>

            <p className="mt-5 text-xs text-[#cfdef1]">
              One-time service charges. Staff salary is paid separately by the customer.
            </p>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-3xl p-6 sm:p-7 backdrop-blur-md shadow-2xl">
            <h3 className="text-lg font-extrabold mb-4">Two ways to hire with Zomocook</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3.5 p-4 bg-white/10 border border-white/15 rounded-2xl">
                <div className="w-11 h-11 rounded-xl bg-white text-[#104b91] grid place-items-center text-xl shrink-0">
                  📱
                </div>
                <div>
                  <strong className="block text-sm font-bold">Self-Hiring Package</strong>
                  <small className="text-xs text-[#d5e3f6]">
                    Post jobs, shortlist candidates and manage hiring through the app.
                  </small>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-4 bg-white/10 border border-white/15 rounded-2xl">
                <div className="w-11 h-11 rounded-xl bg-white text-[#104b91] grid place-items-center text-xl shrink-0">
                  🤝
                </div>
                <div>
                  <strong className="block text-sm font-bold">Dedicated Service Support</strong>
                  <small className="text-xs text-[#d5e3f6]">
                    Get a dedicated Lead Manager and HR support for recruitment.
                  </small>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-4 bg-white/10 border border-white/15 rounded-2xl">
                <div className="w-11 h-11 rounded-xl bg-white text-[#104b91] grid place-items-center text-xl shrink-0">
                  ⏱️
                </div>
                <div>
                  <strong className="block text-sm font-bold">Dedicated shortlisting target</strong>
                  <small className="text-xs text-[#d5e3f6]">
                    Candidate profiles targeted within 24–48 hours, subject to role and
                    availability.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TWO HIRING MODELS ================= */}
      <section className="py-16 lg:py-20" id="models">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[#ed242b] text-[11px] font-black tracking-[0.15em] uppercase">
              Choose your hiring model
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#102747] mt-2 mb-3 tracking-tight">
              Two Hiring Models. One Trusted Partner.
            </h2>
            <p className="text-[#66758d]">
              Whether you prefer to manage candidate selection yourself or want our team to
              coordinate recruitment, choose the level of support that suits your requirement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <article className="bg-white border border-[#e4eaf2] rounded-3xl p-7 shadow-[0_18px_48px_rgba(17,42,78,0.08)]">
              <span className="inline-block bg-[#eaf2ff] text-[#104b91] rounded-full px-3 py-1.5 text-[10px] font-black tracking-wider uppercase">
                App-led hiring
              </span>
              <h3 className="text-2xl font-black mt-3.5 mb-2">Self-Hiring Package</h3>
              <p className="text-[#66758d] text-sm mb-5">
                Manage your hiring process through the Zomocook app with access to candidate
                profiles and digital hiring tools.
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5 my-6">
                {[
                  "Post job requirements",
                  "Shortlist candidate profiles",
                  "Schedule trials with OTP",
                  "Send job offers",
                  "Sign digital agreements",
                  "Raise replacement requests",
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-2 text-[13px] text-[#40516a]">
                    <Check className="w-4 h-4 text-[#15986a] shrink-0 stroke-[3]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
              <a
                href="#self-hiring"
                className="w-full inline-flex items-center justify-center rounded-full py-3.5 px-6 font-extrabold text-sm bg-[#104b91] text-white hover:brightness-110 transition"
              >
                View Self-Hiring Packages
              </a>
            </article>

            <article className="bg-white border-2 border-[#1b63ad] rounded-3xl p-7 shadow-[0_18px_48px_rgba(17,42,78,0.10)]">
              <span className="inline-block bg-[#eaf2ff] text-[#104b91] rounded-full px-3 py-1.5 text-[10px] font-black tracking-wider uppercase">
                Dedicated recruitment support
              </span>
              <h3 className="text-2xl font-black mt-3.5 mb-2">Dedicated Service Support</h3>
              <p className="text-[#66758d] text-sm mb-5">
                Let Zomocook&apos;s HR and Lead Manager coordinate sourcing, shortlisting,
                interviews, trials and joining support.
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5 my-6">
                {[
                  "Dedicated Lead Manager & HR",
                  "Recruitment & shortlisting",
                  "Candidate verification",
                  "Trial & interview coordination",
                  "Offer and joining management",
                  "Replacement support on call",
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-2 text-[13px] text-[#40516a]">
                    <Check className="w-4 h-4 text-[#15986a] shrink-0 stroke-[3]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
              <a
                href="#dedicated"
                className="w-full inline-flex items-center justify-center rounded-full py-3.5 px-6 font-extrabold text-sm bg-gradient-to-r from-[#ed242b] to-[#ff6735] text-white shadow-lg shadow-[#ed242b]/25 hover:brightness-105 transition"
              >
                View Dedicated Packages
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* ================= MODEL 01: SELF-HIRING PACKAGES ================= */}
      <section className="py-16 lg:py-20 bg-[#f4f7fb]" id="self-hiring">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[#ed242b] text-[11px] font-black tracking-[0.15em] uppercase">
              Model 01 · Self-Hiring
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#102747] mt-2 mb-3 tracking-tight">
              Fixed-Price Self-Hiring Packages
            </h2>
            <p className="text-[#66758d]">
              Choose your service-support validity. Use the app to post requirements, review
              profiles, schedule trials and manage offers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {SELF_PACKAGES.map((item) => (
              <article
                key={item.name}
                className={`relative bg-white rounded-3xl p-6 flex flex-col justify-between ${
                  item.popular
                    ? "border-2 border-[#104b91] shadow-[0_18px_45px_rgba(23,74,134,0.12)]"
                    : "border border-[#e4eaf2] shadow-[0_12px_35px_rgba(18,46,81,0.06)]"
                }`}
              >
                {item.popular && (
                  <span className="absolute top-0 right-5 bg-[#104b91] text-white rounded-b-lg px-3 py-1.5 text-[10px] font-black tracking-wider">
                    POPULAR
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-black mt-1">{item.name}</h3>
                  <div className="text-[#728198] text-[13px] font-bold">{item.duration}</div>
                  <div className="text-4xl font-black text-[#ed242b] tracking-tight mt-4 mb-0.5">
                    {item.price}{" "}
                    <small className="text-xs font-bold text-[#8491a5] tracking-normal">
                      {item.unit}
                    </small>
                  </div>
                  <div className="text-xs text-[#6a7890] mb-5">{item.sub}</div>

                  <ul className="divide-y divide-[#f0f3f7] mb-6">
                    {item.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 py-2 text-[13px] text-[#40516a]"
                      >
                        <Check className="w-4 h-4 text-[#15986a] shrink-0 mt-0.5 stroke-[3]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPackage("Self-Hiring Package", item.packageValue)}
                  className={`w-full rounded-full py-3 px-5 font-extrabold text-sm transition cursor-pointer ${
                    item.popular
                      ? "bg-[#104b91] text-white hover:brightness-110"
                      : "border border-[#cbd8e8] bg-white text-[#104b91] hover:bg-slate-50"
                  }`}
                >
                  Choose {item.name}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MODEL 02: DEDICATED PACKAGES + CALCULATOR ================= */}
      <section className="py-16 lg:py-20" id="dedicated">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[#ed242b] text-[11px] font-black tracking-[0.15em] uppercase">
              Model 02 · Dedicated HR Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#102747] mt-2 mb-3 tracking-tight">
              Salary-Based Dedicated Service Packages
            </h2>
            <p className="text-[#66758d]">
              Our HR team manages recruitment coordination, candidate shortlisting, interviews,
              trials and joining support. The service charge is calculated as a percentage of the
              selected staff member&apos;s one-month salary.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {DEDICATED_PACKAGES.map((item) => (
              <article
                key={item.name}
                className={`relative bg-white rounded-3xl p-6 flex flex-col justify-between ${
                  item.popular
                    ? "border-2 border-[#104b91] shadow-[0_18px_45px_rgba(23,74,134,0.12)]"
                    : "border border-[#e4eaf2] shadow-[0_12px_35px_rgba(18,46,81,0.06)]"
                }`}
              >
                {item.popular && (
                  <span className="absolute top-0 right-5 bg-[#104b91] text-white rounded-b-lg px-3 py-1.5 text-[10px] font-black tracking-wider">
                    POPULAR
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-black mt-1">{item.name}</h3>
                  <div className="text-[#728198] text-[13px] font-bold">{item.duration}</div>
                  <div className="text-4xl font-black text-[#ed242b] tracking-tight mt-4 mb-0.5">
                    {item.price}{" "}
                    <small className="text-xs font-bold text-[#8491a5] tracking-normal">
                      {item.unit}
                    </small>
                  </div>
                  <div className="text-xs text-[#6a7890] mb-5">{item.sub}</div>

                  <ul className="divide-y divide-[#f0f3f7] mb-6">
                    {item.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 py-2 text-[13px] text-[#40516a]"
                      >
                        <Check className="w-4 h-4 text-[#15986a] shrink-0 mt-0.5 stroke-[3]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleSelectPackage("Dedicated Service Support", item.packageValue)
                  }
                  className={`w-full rounded-full py-3 px-5 font-extrabold text-sm transition cursor-pointer ${
                    item.popular
                      ? "bg-[#104b91] text-white hover:brightness-110"
                      : "border border-[#cbd8e8] bg-white text-[#104b91] hover:bg-slate-50"
                  }`}
                >
                  Choose {item.name}
                </button>
              </article>
            ))}
          </div>

          {/* Dedicated Package Calculator */}
          <div className="mt-7 bg-gradient-to-br from-[#0d3d78] to-[#071a32] text-white rounded-3xl p-7 sm:p-8 grid lg:grid-cols-2 gap-7 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1.5 text-[10px] font-black tracking-wider uppercase text-[#e4efff]">
                <span className="w-2 h-2 rounded-full bg-[#ffd65a]" />
                ESTIMATE YOUR SERVICE CHARGE
              </span>
              <h3 className="text-2xl font-black mt-3.5 mb-2">Dedicated Package Calculator</h3>
              <p className="text-sm text-[#d1e0f4]">
                Enter the offered monthly staff salary to estimate the one-time service charge
                before applicable taxes.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="calcSalary"
                  className="block text-[#dce9f9] text-xs font-bold mb-1.5"
                >
                  Monthly staff salary (₹)
                </label>
                <input
                  id="calcSalary"
                  type="number"
                  min={0}
                  step={500}
                  value={calcSalary}
                  onChange={(e) => setCalcSalary(e.target.value)}
                  placeholder="e.g. 20000"
                  style={{ color: "#ffffff" }}
                  className="w-full border border-white/25 bg-white/10 !text-white placeholder:text-white/60 rounded-xl px-3.5 py-3 text-sm font-bold outline-none focus:border-[#ffd65a]"
                />
              </div>

              <div>
                <label
                  htmlFor="calcTier"
                  className="block text-[#dce9f9] text-xs font-bold mb-1.5"
                >
                  Select package
                </label>
                <select
                  id="calcTier"
                  value={calcTier}
                  onChange={(e) => setCalcTier(e.target.value)}
                  style={{ color: "#ffffff" }}
                  className="w-full border border-white/25 bg-white/10 !text-white rounded-xl px-3.5 py-3 text-sm font-bold outline-none focus:border-[#ffd65a]"
                >
                  <option value="0.4" className="text-[#15243b]">
                    Basic · 40%
                  </option>
                  <option value="0.6" className="text-[#15243b]">
                    Standard · 60%
                  </option>
                  <option value="1" className="text-[#15243b]">
                    Premium · 100%
                  </option>
                </select>
              </div>

              <div className="sm:col-span-2 bg-white/10 border border-white/20 rounded-2xl p-4 flex flex-wrap justify-between items-center gap-2">
                <div>
                  <small className="block text-[#d1e0f4] text-[11px]">
                    Estimated one-time service charge
                  </small>
                  <strong className="text-2xl font-black text-[#ffd65a]">
                    ₹{estimatedCharge}
                  </strong>
                </div>
                <small className="text-[#d1e0f4] text-[11px]">GST, if applicable, extra</small>
              </div>

              <p className="sm:col-span-2 text-[11px] text-[#d1e0f4]">
                Illustrative estimate based on the salary and package percentage entered. Final
                charges will be confirmed in the quotation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PACKAGE COMPARISON ================= */}
      <section className="py-16 lg:py-20 bg-[#f4f7fb]">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[#ed242b] text-[11px] font-black tracking-[0.15em] uppercase">
              Compare the plans
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#102747] mt-2 mb-3 tracking-tight">
              Package Comparison
            </h2>
            <p className="text-[#66758d]">
              Compare support duration and key hiring benefits before choosing a model.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#e4eaf2] rounded-2xl bg-white shadow-[0_18px_48px_rgba(17,42,78,0.08)]">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="bg-[#f2f6fb] text-[#17365f] text-[13px] font-black">
                  <th className="py-4 px-4 border-b border-[#edf1f6]">Feature</th>
                  <th className="py-4 px-4 border-b border-[#edf1f6]">Self Basic</th>
                  <th className="py-4 px-4 border-b border-[#edf1f6]">Self Standard</th>
                  <th className="py-4 px-4 border-b border-[#edf1f6]">Self Premium</th>
                  <th className="py-4 px-4 border-b border-[#edf1f6]">Dedicated Basic</th>
                  <th className="py-4 px-4 border-b border-[#edf1f6]">Dedicated Standard</th>
                  <th className="py-4 px-4 border-b border-[#edf1f6]">Dedicated Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf1f6] text-[13px]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row[0]} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-extrabold text-[#253954]">{row[0]}</td>
                    {row.slice(1).map((cell, idx) => (
                      <td key={idx} className="py-3.5 px-4 text-[#40516a]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 bg-[#fff8e7] border border-[#f5dfad] rounded-2xl p-4 text-[#73531a] text-[13px]">
            <strong>Please note:</strong> Package charges are one-time service charges and are
            separate from the staff member&apos;s monthly salary. The customer pays the staff
            salary separately. GST, if applicable, will be charged extra. Package benefits and
            scope will be confirmed in the quotation and invoice.
          </div>
        </div>
      </section>

      {/* ================= APPLICABLE STAFFING ================= */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[#ed242b] text-[11px] font-black tracking-[0.15em] uppercase">
              Applicable staffing
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#102747] mt-2 mb-3 tracking-tight">
              One Hiring Partner for Home &amp; Business
            </h2>
            <p className="text-[#66758d]">
              Permanent staffing support for domestic households and commercial hospitality
              operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#e4eaf2] rounded-3xl p-7 shadow-[0_18px_48px_rgba(17,42,78,0.08)]">
              <span className="inline-block bg-[#eaf2ff] text-[#104b91] rounded-full px-3 py-1.5 text-[10px] font-black tracking-wider uppercase">
                Domestic staffing
              </span>
              <h3 className="text-2xl font-black mt-3.5 mb-2">Domestic Cook &amp; Home Staff</h3>
              <p className="text-[#66758d] text-sm mb-5">
                Hire cooks for households, including 10-hour and 24-hour live-in requirements.
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5 my-6">
                {[
                  "Indian home cooks",
                  "Multi-cuisine cooks",
                  "10-hour shifts",
                  "24-hour live-in cooks",
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-2 text-[13px] text-[#40516a]">
                    <Check className="w-4 h-4 text-[#15986a] shrink-0 stroke-[3]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setHireModalService("homecook");
                  setHireModalOpen(true);
                }}
                className="w-full inline-flex items-center justify-center rounded-full py-3.5 px-6 font-extrabold text-sm border border-[#cbd8e8] bg-white text-[#104b91] hover:bg-slate-50 transition cursor-pointer"
              >
                Explore Domestic Cook Hiring
              </button>
            </div>

            <div className="bg-white border border-[#e4eaf2] rounded-3xl p-7 shadow-[0_18px_48px_rgba(17,42,78,0.08)]">
              <span className="inline-block bg-[#eaf2ff] text-[#104b91] rounded-full px-3 py-1.5 text-[10px] font-black tracking-wider uppercase">
                Commercial staffing
              </span>
              <h3 className="text-2xl font-black mt-3.5 mb-2">
                Hotel, Restaurant &amp; Café Staff
              </h3>
              <p className="text-[#66758d] text-sm mb-5">
                Recruit kitchen and service professionals for hotels, restaurants, cafés and cloud
                kitchens.
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5 my-6">
                {[
                  "Executive & specialist chefs",
                  "CDP, DCDP & Commis",
                  "Waiters & stewards",
                  "Helpers & managers",
                ].map((pt) => (
                  <div key={pt} className="flex items-center gap-2 text-[13px] text-[#40516a]">
                    <Check className="w-4 h-4 text-[#15986a] shrink-0 stroke-[3]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setHireModalService("commercial");
                  setHireModalOpen(true);
                }}
                className="w-full inline-flex items-center justify-center rounded-full py-3.5 px-6 font-extrabold text-sm border border-[#cbd8e8] bg-white text-[#104b91] hover:bg-slate-50 transition cursor-pointer"
              >
                Explore Commercial Staffing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-16 lg:py-20 bg-[#f4f7fb]">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[#ed242b] text-[11px] font-black tracking-[0.15em] uppercase">
              Simple hiring workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#102747] mt-2 mb-3 tracking-tight">
              How Permanent Hiring Works
            </h2>
            <p className="text-[#66758d]">
              Choose your preferred model and follow the relevant process.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((st) => (
              <div
                key={st.num}
                className="bg-white border border-[#e4eaf2] rounded-2xl p-6"
              >
                <span className="inline-grid place-items-center w-10 h-10 rounded-xl bg-[#eaf2ff] text-[#104b91] font-black text-base">
                  {st.num}
                </span>
                <h3 className="text-base font-extrabold mt-4 mb-1.5">{st.title}</h3>
                <p className="text-[13px] text-[#66758d] leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ENQUIRY FORM ================= */}
      <section className="py-16 lg:py-20" id="enquiry">
        <div className="max-w-4xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[#ed242b] text-[11px] font-black tracking-[0.15em] uppercase">
              Talk to our team
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#102747] mt-2 mb-3 tracking-tight">
              Request a Hiring Package
            </h2>
            <p className="text-[#66758d]">
              Share your details. Our team can help identify the suitable package for your domestic
              or commercial staffing requirement.
            </p>
          </div>

          <div className="bg-white border border-[#e4eaf2] rounded-3xl p-6 sm:p-8 shadow-[0_18px_48px_rgba(17,42,78,0.10)]">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block font-extrabold text-xs mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full border border-[#dbe3ee] rounded-xl px-3.5 py-3 text-sm bg-white outline-none focus:border-[#1764b6]"
                  />
                </div>

                <OtpPhoneField
                  phone={phone}
                  onPhoneChange={setPhone}
                  verified={phoneVerified}
                  onVerifiedChange={setPhoneVerified}
                  label="Mobile Number *"
                />

                <div>
                  <label htmlFor="customerType" className="block font-extrabold text-xs mb-1.5">
                    Hiring Type *
                  </label>
                  <select
                    id="customerType"
                    required
                    value={customerType}
                    onChange={(e) => setCustomerType(e.target.value)}
                    className="w-full border border-[#dbe3ee] rounded-xl px-3.5 py-3 text-sm bg-white outline-none focus:border-[#1764b6]"
                  >
                    <option value="">Select type</option>
                    <option>Domestic Cook Hiring</option>
                    <option>Commercial Staff Hiring</option>
                  </select>
                </div>

                {/* Searchable Multi-Select Position / Role */}
                <div className="relative" ref={roleBoxRef}>
                  <label className="block font-extrabold text-xs mb-1.5">
                    Position / Role *
                  </label>
                  <button
                    type="button"
                    onClick={() => setRoleOpen((o) => !o)}
                    aria-expanded={roleOpen}
                    className={`w-full min-h-[46px] flex items-center justify-between gap-2 text-left px-3.5 py-3 border rounded-xl bg-white text-sm transition cursor-pointer ${
                      roleOpen ? "border-[#1764b6] ring-2 ring-[#1764b6]/10" : "border-[#dbe3ee]"
                    }`}
                  >
                    <span className={selectedRoles.length ? "text-[#15243b]" : "text-[#78869a]"}>
                      {selectedRoles.length
                        ? `${selectedRoles.length} position${selectedRoles.length === 1 ? "" : "s"} selected`
                        : "Select one or more positions / roles"}
                    </span>
                    <ChevronDown className="w-4 h-4 text-[#60738b] shrink-0" />
                  </button>

                  {roleOpen && (
                    <div className="absolute z-30 top-[calc(100%+6px)] left-0 right-0 bg-white border border-[#dbe3ee] rounded-2xl shadow-2xl p-2.5">
                      <div className="flex items-center gap-2 pb-2 border-b border-[#edf1f6]">
                        <div className="relative flex-1">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="search"
                            value={roleSearch}
                            onChange={(e) => setRoleSearch(e.target.value)}
                            placeholder="Search position / role..."
                            className="w-full pl-8 pr-2.5 py-2 border border-[#dbe3ee] rounded-lg text-xs outline-none focus:border-[#1764b6]"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedRoles([]);
                            setRoleSearch("");
                          }}
                          className="bg-[#eef4fc] text-[#174a86] rounded-lg px-2.5 py-2 text-[11px] font-extrabold whitespace-nowrap cursor-pointer"
                        >
                          Clear all
                        </button>
                      </div>

                      <div className="max-h-56 overflow-y-auto pt-1.5 grid sm:grid-cols-2 gap-1">
                        {filteredRoles.length === 0 ? (
                          <div className="col-span-2 py-3 text-center text-xs text-[#7b899d]">
                            No matching position found.
                          </div>
                        ) : (
                          filteredRoles.map((role) => {
                            const checked = selectedRoles.includes(role);
                            return (
                              <label
                                key={role}
                                className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold text-[#40516a] hover:bg-[#f2f6fc] cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleRole(role)}
                                  className="w-4 h-4 accent-[#1764b6]"
                                />
                                <span>{role}</span>
                              </label>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}

                  {selectedRoles.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {selectedRoles.map((role) => (
                        <span
                          key={role}
                          className="inline-flex items-center gap-1.5 bg-[#eaf2ff] text-[#174a86] border border-[#d6e5fa] rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                        >
                          {role}
                          <button
                            type="button"
                            onClick={() => toggleRole(role)}
                            aria-label={`Remove ${role}`}
                            className="hover:text-[#ed242b] cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  {roleError ? (
                    <small className="block text-[#ed242b] text-[11px] font-bold mt-1">
                      {roleError}
                    </small>
                  ) : (
                    <small className="block text-[#7b899d] text-[11px] mt-1">
                      Select multiple positions if you need more than one staff role.
                    </small>
                  )}
                </div>

                <div>
                  <label htmlFor="city" className="block font-extrabold text-xs mb-1.5">
                    City *
                  </label>
                  <input
                    id="city"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter city"
                    className="w-full border border-[#dbe3ee] rounded-xl px-3.5 py-3 text-sm bg-white outline-none focus:border-[#1764b6]"
                  />
                </div>

                <div>
                  <label htmlFor="model" className="block font-extrabold text-xs mb-1.5">
                    Preferred Hiring Model *
                  </label>
                  <select
                    id="model"
                    required
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full border border-[#dbe3ee] rounded-xl px-3.5 py-3 text-sm bg-white outline-none focus:border-[#1764b6]"
                  >
                    <option value="">Choose model</option>
                    <option>Self-Hiring Package</option>
                    <option>Dedicated Service Support</option>
                    <option>Need guidance</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="package" className="block font-extrabold text-xs mb-1.5">
                    Preferred Package
                  </label>
                  <select
                    id="package"
                    value={pkg}
                    onChange={(e) => setPkg(e.target.value)}
                    className="w-full border border-[#dbe3ee] rounded-xl px-3.5 py-3 text-sm bg-white outline-none focus:border-[#1764b6]"
                  >
                    <option value="">Select package</option>
                    <option>Basic · 3 Months</option>
                    <option>Standard · 6 Months</option>
                    <option>Premium · 12 Months</option>
                    <option>Not sure yet</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="salaryInput" className="block font-extrabold text-xs mb-1.5">
                    Expected Monthly Staff Salary (₹)
                  </label>
                  <input
                    id="salaryInput"
                    type="number"
                    min={0}
                    value={expectedSalary}
                    onChange={(e) => setExpectedSalary(e.target.value)}
                    placeholder="For dedicated package"
                    className="w-full border border-[#dbe3ee] rounded-xl px-3.5 py-3 text-sm bg-white outline-none focus:border-[#1764b6]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="details" className="block font-extrabold text-xs mb-1.5">
                    Additional Requirement (optional)
                  </label>
                  <textarea
                    id="details"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Number of staff, joining date, shift details or any other requirements"
                    className="w-full min-h-[90px] border border-[#dbe3ee] rounded-xl px-3.5 py-3 text-sm bg-white outline-none focus:border-[#1764b6]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-extrabold text-sm text-white bg-gradient-to-r from-[#ed242b] to-[#ff6735] shadow-lg shadow-[#ed242b]/25 hover:-translate-y-0.5 transition disabled:opacity-60 cursor-pointer"
              >
                {submitting ? "Submitting..." : "Submit Enquiry"} <ArrowRight className="w-4 h-4" />
              </button>

              {submitStatus && (
                <div
                  role="status"
                  className={`rounded-xl p-3.5 text-[13px] font-bold ${
                    submitStatus.type === "success"
                      ? "bg-[#eaf8f1] text-[#13724f]"
                      : "bg-red-50 text-[#d9232e]"
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              <p className="text-[11px] text-[#77869b] text-center pt-1">
                Submitting this form does not create a booking or activate a package. Final pricing
                and benefits will be confirmed in a written quotation.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ================= FAQS ================= */}
      <section className="py-16 lg:py-20 bg-[#f4f7fb]">
        <div className="max-w-4xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[#ed242b] text-[11px] font-black tracking-[0.15em] uppercase">
              Frequently asked questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#102747] mt-2 tracking-tight">
              Pricing &amp; Hiring FAQs
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="border border-[#e4eaf2] rounded-2xl bg-white px-5 py-4"
              >
                <summary className="font-extrabold text-[#1b3559] cursor-pointer">
                  {item.q}
                </summary>
                <p className="text-[#66758d] text-sm mt-3 leading-relaxed">{item.a}</p>
              </details>
            ))}

            <details className="border border-[#e4eaf2] rounded-2xl bg-white px-5 py-4">
              <summary className="font-extrabold text-[#1b3559] cursor-pointer">
                Where can I read the cancellation and refund terms?
              </summary>
              <p className="text-[#66758d] text-sm mt-3 leading-relaxed">
                Please read the separate{" "}
                <Link
                  href="/cancellation-refund-policy"
                  className="text-[#1459a0] font-extrabold underline"
                >
                  Cancellation &amp; Refund Policy
                </Link>{" "}
                before activating a package.
              </p>
            </details>
          </div>
        </div>
      </section>

      <HotelStaffHiringModal
        isOpen={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        initialService={hireModalService}
      />
    </div>
  );
}
