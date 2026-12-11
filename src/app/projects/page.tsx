"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Swal from "sweetalert2";
import {
  ArrowRight,
  Check,
  ChevronDown,
  MapPin,
  RotateCcw,
  Share2,
  X,
} from "lucide-react";
import OtpPhoneField from "@/components/forms/OtpPhoneField";
import { getApiBaseUrl } from "@/lib/apiConfig";

type ProjectStatus = "Upcoming" | "Running" | "Closed";

type ProjectItem = {
  id: string;
  name: string;
  type: string;
  city: string;
  state: string;
  address: string;
  covers: number;
  opening: string;
  status: ProjectStatus;
  positions: string[];
  photo: string;
};

const PROJECTS: ProjectItem[] = [
  {
    id: "p01",
    name: "The Royal Kitchen",
    type: "Multi-cuisine Restaurant",
    city: "Lucknow",
    state: "Uttar Pradesh",
    address: "Gomti Nagar Extension, Lucknow, Uttar Pradesh",
    covers: 120,
    opening: "2027-01-20",
    status: "Upcoming",
    positions: ["Executive Chef", "Sous Chef", "CDP", "Commis 1", "Waiter", "Kitchen Helper"],
    photo:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p02",
    name: "Brew & Bites Café",
    type: "Café / QSR",
    city: "Lucknow",
    state: "Uttar Pradesh",
    address: "Hazratganj, Lucknow, Uttar Pradesh",
    covers: 55,
    opening: "2027-02-10",
    status: "Upcoming",
    positions: ["QSR Chef", "Barista", "Counter Staff", "Kitchen Helper"],
    photo:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p03",
    name: "Saffron Courtyard",
    type: "Hotel Restaurant",
    city: "Kanpur",
    state: "Uttar Pradesh",
    address: "Civil Lines, Kanpur, Uttar Pradesh",
    covers: 90,
    opening: "2027-03-05",
    status: "Upcoming",
    positions: ["Head Chef", "Indian Chef", "Tandoor Chef", "Captain", "Steward"],
    photo:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p04",
    name: "Urban Tadka",
    type: "Family Restaurant",
    city: "Noida",
    state: "Uttar Pradesh",
    address: "Sector 18, Noida, Uttar Pradesh",
    covers: 140,
    opening: "2027-01-12",
    status: "Upcoming",
    positions: ["Chinese Chef", "Indian Chef", "Waiter", "Restaurant Manager"],
    photo:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p05",
    name: "Spice Route Dining",
    type: "Fine Dining Restaurant",
    city: "Jaipur",
    state: "Rajasthan",
    address: "C-Scheme, Jaipur, Rajasthan",
    covers: 100,
    opening: "2026-11-15",
    status: "Running",
    positions: ["Executive Chef", "Continental CDP", "Steward", "Restaurant Captain"],
    photo:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p06",
    name: "Coastal Curry House",
    type: "South Indian Restaurant",
    city: "Mumbai",
    state: "Maharashtra",
    address: "Andheri West, Mumbai, Maharashtra",
    covers: 85,
    opening: "2026-09-10",
    status: "Running",
    positions: ["South Indian Chef", "Dosa Cook", "Kitchen Helper", "Cashier"],
    photo:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p07",
    name: "The Grand Orchid",
    type: "Boutique Hotel",
    city: "Chandigarh",
    state: "Punjab",
    address: "Sector 35, Chandigarh",
    covers: 160,
    opening: "2026-08-01",
    status: "Running",
    positions: [
      "Executive Chef",
      "Sous Chef",
      "Front Office Executive",
      "Housekeeping Supervisor",
    ],
    photo:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p08",
    name: "Biryani Brothers",
    type: "Cloud Kitchen",
    city: "Lucknow",
    state: "Uttar Pradesh",
    address: "Indira Nagar, Lucknow, Uttar Pradesh",
    covers: 0,
    opening: "2026-07-12",
    status: "Running",
    positions: ["Biryani Chef", "Commis 1", "Packing Staff", "Kitchen Helper"],
    photo:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p09",
    name: "Olive Garden Café",
    type: "Café",
    city: "Pune",
    state: "Maharashtra",
    address: "Koregaon Park, Pune, Maharashtra",
    covers: 65,
    opening: "2026-06-18",
    status: "Running",
    positions: ["Continental Cook", "Barista", "Service Staff"],
    photo:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p10",
    name: "Royal Treat Banquets",
    type: "Banquet & Events",
    city: "Gurugram",
    state: "Haryana",
    address: "Sector 29, Gurugram, Haryana",
    covers: 300,
    opening: "2026-05-25",
    status: "Running",
    positions: ["Banquet Chef", "Tandoor Chef", "Captain", "Steward"],
    photo:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p11",
    name: "Metro Food Court",
    type: "Food Court",
    city: "Bhopal",
    state: "Madhya Pradesh",
    address: "MP Nagar, Bhopal, Madhya Pradesh",
    covers: 110,
    opening: "2026-03-14",
    status: "Closed",
    positions: ["Multi-cuisine Cook", "Fast Food Chef", "Cashier", "Helper"],
    photo:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p12",
    name: "The Tandoor Table",
    type: "North Indian Restaurant",
    city: "Hyderabad",
    state: "Telangana",
    address: "Jubilee Hills, Hyderabad, Telangana",
    covers: 75,
    opening: "2025-12-02",
    status: "Closed",
    positions: ["Tandoor Chef", "Indian Chef", "Waiter", "Kitchen Helper"],
    photo:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
  },
];

const MONTHS = [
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

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Chandigarh",
  "Puducherry",
  "Andaman and Nicobar Islands",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Lakshadweep",
];

const PROJECT_REQUIREMENTS = [
  "Kitchen Planning",
  "Staffing",
  "Menu Design & Planning",
  "Staff Training",
  "Vendor Resources",
];

const PROJECT_CUISINES = [
  "Multi-cuisine",
  "Indian",
  "Chinese",
  "South Indian",
  "Continental",
  "Italian",
  "Mughlai",
  "Bakery & Desserts",
  "Fast Food / QSR",
  "Other",
];

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function ProjectsPage() {
  // Directory filter state
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [toastMsg, setToastMsg] = useState("");
  const [projectsList, setProjectsList] = useState<ProjectItem[]>(PROJECTS);
  const [isLiveLoaded, setIsLiveLoaded] = useState(false);

  const loadLiveProjects = async () => {
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/projects`);
      const data = await res.json();
      if (data?.success && Array.isArray(data.projects) && data.projects.length > 0) {
        const mapped: ProjectItem[] = data.projects.map((p: any) => ({
          id: String(p._id || p.id),
          name: p.name || "Hospitality Project",
          type: p.type || "Restaurant",
          city: p.city || "",
          state: p.state || "",
          address: `${p.city || ""}${p.state ? `, ${p.state}` : ""}`,
          covers: parseInt(String(p.capacity || "50").replace(/[^\d]/g, ""), 10) || 50,
          opening: p.opening || new Date().toISOString().split("T")[0],
          status: (["Upcoming", "Running", "Closed"].includes(p.status) ? p.status : "Upcoming") as ProjectStatus,
          positions: Array.isArray(p.req) && p.req.length > 0 ? p.req : ["Kitchen Staffing"],
          photo:
            p.bannerPhoto ||
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        }));
        setProjectsList(mapped);
        setIsLiveLoaded(true);
      }
    } catch {
      // Fallback to initial directory list if API is unreachable
    }
  };

  useEffect(() => {
    loadLiveProjects();
  }, []);

  // List Your Project 2-step wizard modal state
  const [listingOpen, setListingOpen] = useState(false);
  const [listingStep, setListingStep] = useState<1 | 2>(1);
  const [listingContactName, setListingContactName] = useState("");
  const [listingMobile, setListingMobile] = useState("");
  const [listingMobileVerified, setListingMobileVerified] = useState(false);
  const [listingState, setListingState] = useState("");
  const [listingCity, setListingCity] = useState("");
  const [listingBusinessName, setListingBusinessName] = useState("");
  const [listingPropertyType, setListingPropertyType] = useState("");
  const [listingSeating, setListingSeating] = useState("");
  const [listingReqs, setListingReqs] = useState<string[]>([]);
  const [listingCuisines, setListingCuisines] = useState<string[]>([]);
  const [listingOpeningDate, setListingOpeningDate] = useState("");
  const [listingAdditional, setListingAdditional] = useState("");
  const [listingSubmitting, setListingSubmitting] = useState(false);
  const [listingSuccess, setListingSuccess] = useState(false);
  const [reqMenuOpen, setReqMenuOpen] = useState(false);
  const [cuisineMenuOpen, setCuisineMenuOpen] = useState(false);
  const reqBoxRef = useRef<HTMLDivElement>(null);
  const cuisineBoxRef = useRef<HTMLDivElement>(null);

  // Project Staffing Enquiry modal state
  const [enquiryProject, setEnquiryProject] = useState<ProjectItem | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryMobile, setEnquiryMobile] = useState("");
  const [enquiryMobileVerified, setEnquiryMobileVerified] = useState(false);
  const [enquiryRole, setEnquiryRole] = useState("");
  const [enquirySubmitting, setEnquirySubmitting] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2600);
  };

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (reqBoxRef.current && !reqBoxRef.current.contains(e.target as Node)) {
        setReqMenuOpen(false);
      }
      if (cuisineBoxRef.current && !cuisineBoxRef.current.contains(e.target as Node)) {
        setCuisineMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const availableYears = useMemo(
    () =>
      [...new Set(projectsList.map((p) => new Date(`${p.opening}T00:00:00`).getFullYear()).filter((y) => !isNaN(y)))].sort(
        (a, b) => b - a
      ),
    [projectsList]
  );

  const availableStates = useMemo(
    () => [...new Set(projectsList.map((p) => p.state).filter(Boolean))].sort(),
    [projectsList]
  );

  const availableRoles = useMemo(
    () => [...new Set(projectsList.flatMap((p) => p.positions))].sort((a, b) => a.localeCompare(b)),
    [projectsList]
  );

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projectsList.filter((p) => {
      const date = new Date(`${p.opening}T00:00:00`);
      const text = [p.name, p.type, p.city, p.state, p.address, ...p.positions]
        .join(" ")
        .toLowerCase();
      return (
        (!q || text.includes(q)) &&
        (!year || String(date.getFullYear()) === year) &&
        (!month || String(date.getMonth() + 1).padStart(2, "0") === month) &&
        (!stateFilter || p.state === stateFilter) &&
        (!role || p.positions.includes(role)) &&
        (!status || p.status === status)
      );
    });
  }, [projectsList, search, year, month, stateFilter, role, status]);

  const upcomingCount = useMemo(
    () => filteredProjects.filter((p) => p.status === "Upcoming").length,
    [filteredProjects]
  );
  const runningCount = useMemo(
    () => filteredProjects.filter((p) => p.status === "Running").length,
    [filteredProjects]
  );
  const closedCount = useMemo(
    () => filteredProjects.filter((p) => p.status === "Closed").length,
    [filteredProjects]
  );

  const hasFilters = Boolean(search || year || month || stateFilter || role || status);

  const resetFilters = () => {
    setSearch("");
    setYear("");
    setMonth("");
    setStateFilter("");
    setRole("");
    setStatus("");
  };

  const shareProject = async (p: ProjectItem) => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname}#${p.id}`
        : "";
    const text = `${p.name} – ${p.type}\n${p.address}\nExpected opening: ${formatDate(
      p.opening
    )}\nSeating capacity: ${p.covers ? `${p.covers} covers` : "Not specified"}\nRequired positions: ${p.positions.join(
      ", "
    )}\nProject status: ${p.status}\n${url}`;

    try {
      if (navigator.share) {
        await navigator.share({ title: p.name, text, url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        showToast("Project details copied to clipboard");
      } else {
        showToast("Sharing is not supported in this browser.");
      }
    } catch {
      // User cancelled share sheet
    }
  };

  const openProjectListing = () => {
    setListingStep(1);
    setListingSuccess(false);
    setListingOpen(true);
  };

  const toggleSelection = (list: string[], setList: (v: string[]) => void, val: string) => {
    setList(list.includes(val) ? list.filter((x) => x !== val) : [...list, val]);
  };

  const handleListingNext = () => {
    if (
      !listingContactName.trim() ||
      !listingState ||
      !listingCity.trim() ||
      !listingBusinessName.trim()
    ) {
      showToast("Please complete all business details.");
      return;
    }
    if (!listingMobileVerified) {
      showToast("Please verify your mobile number to continue.");
      return;
    }
    setListingStep(2);
  };

  const handleListingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!listingPropertyType || !listingSeating || !listingOpeningDate) {
      showToast("Please complete the required project details.");
      return;
    }
    if (listingReqs.length === 0 || listingCuisines.length === 0) {
      showToast("Please select at least one requirement and cuisine.");
      return;
    }

    setListingSubmitting(true);
    try {
      const [projectResult, contactResult] = await Promise.allSettled([
        fetch(`${getApiBaseUrl()}/api/projects`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: listingBusinessName.trim(),
            type: listingPropertyType,
            contactName: listingContactName.trim(),
            contactNo: listingMobile.trim(),
            state: listingState,
            city: listingCity.trim(),
            req: listingReqs,
            opening: listingOpeningDate,
            capacity: listingSeating,
            cuisine: listingCuisines,
            status: "Upcoming",
            description: listingAdditional.trim(),
            source: "website",
          }),
        }),
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: listingContactName.trim(),
            phone: listingMobile.trim(),
            sourceType: "List Project Form",
            sourceUrl: "/projects",
            city: `${listingCity.trim()}, ${listingState}`,
            queryCategory: "Project Listing",
            message: [
              `Business / Project: ${listingBusinessName.trim()}`,
              `Property Type: ${listingPropertyType}`,
              `Seating Capacity: ${listingSeating}`,
              `Requirements: ${listingReqs.join(", ")}`,
              `Cuisines: ${listingCuisines.join(", ")}`,
              `Expected Opening: ${listingOpeningDate}`,
              listingAdditional.trim() ? `Additional Details: ${listingAdditional.trim()}` : null,
            ]
              .filter(Boolean)
              .join("\n"),
          }),
        }),
      ]);

      const projectOk =
        projectResult.status === "fulfilled" && projectResult.value.ok;
      const contactOk =
        contactResult.status === "fulfilled" && contactResult.value.ok;

      if (!projectOk && !contactOk) {
        throw new Error("Failed to submit project");
      }

      if (projectOk) {
        loadLiveProjects().catch(() => {});
      }
      const submittedBusiness = listingBusinessName.trim();
      setListingSuccess(true);
      setListingOpen(false);
      Swal.fire({
        icon: "success",
        title: "Project Listing Received!",
        text: `Thank you! Your project "${submittedBusiness}" has been submitted. Our team will contact you shortly.`,
        confirmButtonColor: "#2563eb",
      });
      setListingContactName("");
      setListingState("");
      setListingCity("");
      setListingBusinessName("");
      setListingPropertyType("");
      setListingSeating("");
      setListingReqs([]);
      setListingCuisines([]);
      setListingOpeningDate("");
      setListingAdditional("");
    } catch {
      showToast("Unable to submit project right now. Please try again.");
    } finally {
      setListingSubmitting(false);
    }
  };

  const openStaffEnquiry = (p: ProjectItem) => {
    setEnquiryProject(p);
    setEnquirySuccess(false);
    setEnquiryName("");
    setEnquiryRole("");
    setEnquiryOpen(true);
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enquiryName.trim() || !enquiryMobileVerified || !enquiryRole) {
      showToast("Please complete all fields and verify your mobile number.");
      return;
    }

    setEnquirySubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: enquiryName.trim(),
          phone: enquiryMobile.trim(),
          city: enquiryProject?.city || "",
          subject: `Project Staffing Enquiry - ${enquiryProject?.name || "General"}`,
          message: [
            `Project: ${enquiryProject?.name || "General"} (${enquiryProject?.city || ""})`,
            `Applicant Role: ${enquiryRole}`,
          ].join("\n"),
        }),
      });
      if (!res.ok) throw new Error("Failed to submit enquiry");
      const submittedName = enquiryName.trim();
      setEnquirySuccess(true);
      setEnquiryOpen(false);
      Swal.fire({
        icon: "success",
        title: "Staff Enquiry Received!",
        text: `Thank you ${submittedName}. Our recruitment team will contact you shortly.`,
        confirmButtonColor: "#2563eb",
      });
    } catch {
      showToast("Unable to submit enquiry right now. Please try again.");
    } finally {
      setEnquirySubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f8fc] text-[#172b49]">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0c3772] to-[#061c3b] text-white pt-32 sm:pt-36 pb-14 lg:pt-40 lg:pb-16">
        <div
          className="absolute inset-0 opacity-50 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="absolute -top-12 right-[6%] w-72 h-72 rounded-full bg-[#24558c]/50 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/25 bg-white/10 text-[#dceaff] text-[11px] font-extrabold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-[#ffcb50]" />
              ZOMOCOOK · HOSPITALITY PROJECT NETWORK
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight mt-4 mb-3.5 max-w-2xl">
              Discover Hospitality <span className="text-[#ffd35c]">Projects</span> &amp; Hiring
              Opportunities
            </h1>

            <p className="text-[#d4e1f2] text-base leading-relaxed max-w-2xl mb-6">
              Explore upcoming, running and completed hotel, restaurant, café and food-business
              projects. See project locations, expected opening dates, seating capacity and
              required staff positions.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#project-list"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-gradient-to-r from-[#ef292b] to-[#ff6738] text-white font-extrabold text-sm shadow-lg shadow-[#f34a3a]/25 hover:-translate-y-0.5 transition"
              >
                Explore Projects <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={openProjectListing}
                className="inline-flex items-center justify-center rounded-full px-6 py-3.5 bg-white/10 border border-white/35 text-white font-extrabold text-sm hover:bg-white/20 transition cursor-pointer"
              >
                List Your Project
              </button>
            </div>

            <div className="flex flex-wrap gap-5 mt-6 text-[#e2ebf8] text-xs font-bold">
              <span>✓ Project details in one place</span>
              <span>✓ Staffing requirement highlights</span>
              <span>✓ Share project opportunities</span>
            </div>
          </div>

          <div className="relative min-h-[260px] mx-4 lg:mx-0">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85"
              alt="Restaurant dining space representing hospitality projects"
              className="w-full h-[280px] object-cover rounded-[26px] rounded-br-[80px] border-4 border-white/15 shadow-2xl"
            />
            <div className="absolute -left-5 top-6 bg-white text-[#172b49] rounded-2xl px-4 py-3 shadow-xl text-xs font-extrabold">
              <strong className="block text-[#ef292b] text-lg font-extrabold">Projects</strong>
              Hotels · Restaurants · Cafés
            </div>
            <div className="absolute -right-3 bottom-5 bg-white text-[#172b49] rounded-2xl px-4 py-3 shadow-xl text-xs font-extrabold">
              <strong className="block text-[#ef292b] text-lg font-extrabold">Staffing</strong>
              Chefs &amp; hospitality teams
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-10 pb-5">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-white border border-[#e4ebf4] rounded-2xl p-4 text-center shadow-sm">
            <strong className="block text-2xl font-extrabold text-[#16477d]">
              {filteredProjects.length}
            </strong>
            <span className="text-xs text-[#70809a] font-bold">Projects in this directory</span>
          </div>
          <div className="bg-white border border-[#e4ebf4] rounded-2xl p-4 text-center shadow-sm">
            <strong className="block text-2xl font-extrabold text-[#16477d]">
              {upcomingCount}
            </strong>
            <span className="text-xs text-[#70809a] font-bold">Upcoming projects</span>
          </div>
          <div className="bg-white border border-[#e4ebf4] rounded-2xl p-4 text-center shadow-sm">
            <strong className="block text-2xl font-extrabold text-[#16477d]">
              {runningCount}
            </strong>
            <span className="text-xs text-[#70809a] font-bold">Running projects</span>
          </div>
          <div className="bg-white border border-[#e4ebf4] rounded-2xl p-4 text-center shadow-sm">
            <strong className="block text-2xl font-extrabold text-[#16477d]">
              {closedCount}
            </strong>
            <span className="text-xs text-[#70809a] font-bold">Closed projects</span>
          </div>
        </div>
      </section>

      {/* ================= DIRECTORY ================= */}
      <section className="py-10" id="project-list">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[11px] tracking-[0.12em] uppercase text-[#e34a34] font-extrabold">
              PROJECT DIRECTORY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#132d50] mt-2 mb-2 tracking-tight">
              Find Projects by Month, State or Status
            </h2>
            <p className="text-[#70809a] text-sm leading-relaxed">
              Search hospitality projects and explore their staffing requirements. Select a project
              to review its details or share it with your network.
            </p>
          </div>

          <div className="grid lg:grid-cols-[265px_minmax(0,1fr)] gap-6 items-start">
            {/* Left Sidebar Filters */}
            <aside className="bg-white border border-[#e4ebf4] rounded-2xl p-5 shadow-[0_16px_45px_rgba(20,47,83,0.08)] lg:sticky lg:top-24">
              <div className="mb-4">
                <h3 className="text-lg font-extrabold text-[#153252]">Filter Projects</h3>
                <small className="text-xs text-[#70809a]">
                  {hasFilters
                    ? `Filters applied · ${filteredProjects.length} matches`
                    : "Showing all live projects"}
                </small>
              </div>

              <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-3">
                <div>
                  <label
                    htmlFor="searchInput"
                    className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5"
                  >
                    Search projects
                  </label>
                  <input
                    id="searchInput"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Project, city or position"
                    className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl bg-white text-sm text-[#263c59] outline-none focus:border-[#397ac1]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="yearFilter"
                    className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5"
                  >
                    Year
                  </label>
                  <select
                    id="yearFilter"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl bg-white text-sm text-[#263c59] outline-none focus:border-[#397ac1]"
                  >
                    <option value="">All years</option>
                    {availableYears.map((y) => (
                      <option key={y} value={String(y)}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="monthFilter"
                    className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5"
                  >
                    Month
                  </label>
                  <select
                    id="monthFilter"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl bg-white text-sm text-[#263c59] outline-none focus:border-[#397ac1]"
                  >
                    <option value="">All months</option>
                    {MONTHS.map((m, idx) => (
                      <option key={m} value={String(idx + 1).padStart(2, "0")}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="stateFilter"
                    className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5"
                  >
                    State
                  </label>
                  <select
                    id="stateFilter"
                    value={stateFilter}
                    onChange={(e) => setStateFilter(e.target.value)}
                    className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl bg-white text-sm text-[#263c59] outline-none focus:border-[#397ac1]"
                  >
                    <option value="">All states</option>
                    {availableStates.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="roleFilter"
                    className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5"
                  >
                    Position / Role
                  </label>
                  <select
                    id="roleFilter"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl bg-white text-sm text-[#263c59] outline-none focus:border-[#397ac1]"
                  >
                    <option value="">All positions</option>
                    {availableRoles.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="statusFilter"
                    className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5"
                  >
                    Project Status
                  </label>
                  <select
                    id="statusFilter"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl bg-white text-sm text-[#263c59] outline-none focus:border-[#397ac1]"
                  >
                    <option value="">All statuses</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Running">Running</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>

                <div className="sm:col-span-3 lg:col-span-1 pt-2 border-t border-[#edf1f6]">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="w-full h-11 inline-flex items-center justify-center gap-2 border border-[#dce5f0] bg-[#f5f8fc] hover:bg-[#ebf1f8] text-[#294663] rounded-xl text-sm font-extrabold cursor-pointer transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Clear All Filters
                  </button>
                  <p className="text-[11px] text-[#7a8ba1] mt-2 leading-relaxed">
                    Choose one or more filters to find hospitality projects and their staffing
                    requirements.
                  </p>
                </div>
              </div>
            </aside>

            {/* Right Results Panel */}
            <div className="min-w-0">
              <div className="mb-3">
                <h3 className="text-lg font-extrabold text-[#153252]">Available Projects</h3>
                <p className="text-xs text-[#70809a]">
                  Explore project details, opening dates and required staff positions.
                </p>
              </div>

              <div className="flex flex-wrap justify-between items-center gap-2 mb-4 text-[13px] text-[#73839a]">
                <span>
                  <strong className="text-[#193957]">{filteredProjects.length}</strong> project
                  records found
                </span>
                <span>{isLiveLoaded ? "Live hospitality projects synced with Admin" : "Hospitality project directory"}</span>
              </div>

              {filteredProjects.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {filteredProjects.map((p) => (
                    <article
                      key={p.id}
                      id={p.id}
                      className="bg-white border border-[#e4ebf4] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(18,54,94,0.055)] hover:-translate-y-1 hover:shadow-[0_16px_45px_rgba(20,47,83,0.09)] transition"
                    >
                      <div className="relative h-48 bg-[#dce7f3] overflow-hidden">
                        <img
                          src={p.photo}
                          alt={`${p.type} project at ${p.city}`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute left-3.5 top-3.5 px-3 py-1 rounded-full text-[10px] font-extrabold shadow-sm ${
                            p.status === "Upcoming"
                              ? "bg-[#fff5df] text-[#b66a00]"
                              : p.status === "Running"
                              ? "bg-[#e6f8f0] text-[#0e8b60]"
                              : "bg-[#edf1f5] text-[#6e7b8c]"
                          }`}
                        >
                          {p.status}
                        </span>
                      </div>

                      <div className="p-5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-lg font-extrabold text-[#172f50]">{p.name}</h3>
                            <div className="text-xs text-[#70809a] font-bold">{p.type}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => shareProject(p)}
                            aria-label={`Share ${p.name}`}
                            className="w-9 h-9 rounded-xl border border-[#e1eaf4] bg-[#f7faff] text-[#234d7c] grid place-items-center shrink-0 cursor-pointer hover:bg-[#eaf2ff]"
                          >
                            <Share2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-start gap-1.5 text-xs text-[#61758f] my-3">
                          <MapPin className="w-3.5 h-3.5 text-[#e34a34] shrink-0 mt-0.5" />
                          <span>{p.address}</span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 my-3">
                          <span className="bg-[#f1f6fc] border border-[#e5edf7] text-[#355372] rounded-full px-2.5 py-1 text-[10px] font-extrabold">
                            {p.city}
                          </span>
                          <span className="bg-[#f1f6fc] border border-[#e5edf7] text-[#355372] rounded-full px-2.5 py-1 text-[10px] font-extrabold">
                            {p.state}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 border-t border-[#edf1f6] pt-3.5 mt-3">
                          <div>
                            <small className="block text-[#8290a3] text-[10px] font-bold mb-1">
                              Expected opening date
                            </small>
                            <strong className="text-[#213d60] text-xs">
                              {formatDate(p.opening)}
                            </strong>
                          </div>
                          <div>
                            <small className="block text-[#8290a3] text-[10px] font-bold mb-1">
                              Seating capacity
                            </small>
                            <strong className="text-[#213d60] text-xs">
                              {p.covers ? `${p.covers} covers` : "Not specified"}
                            </strong>
                          </div>
                        </div>

                        <div className="mt-3.5">
                          <small className="block text-[#8290a3] text-[10px] font-extrabold mb-1.5">
                            Required positions
                          </small>
                          <div className="flex flex-wrap gap-1.5">
                            {p.positions.slice(0, 5).map((pos) => (
                              <span
                                key={pos}
                                className="bg-[#f1f6fc] border border-[#e5edf7] text-[#355372] rounded-full px-2.5 py-1 text-[10px] font-extrabold"
                              >
                                {pos}
                              </span>
                            ))}
                            {p.positions.length > 5 && (
                              <span className="bg-[#f1f6fc] border border-[#e5edf7] text-[#355372] rounded-full px-2.5 py-1 text-[10px] font-extrabold">
                                +{p.positions.length - 5} more
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex justify-between items-center gap-2 mt-4 pt-2">
                          <button
                            type="button"
                            onClick={() => openStaffEnquiry(p)}
                            className="text-xs text-[#1c5c9e] font-extrabold hover:underline cursor-pointer"
                          >
                            Enquire about staffing →
                          </button>
                          <button
                            type="button"
                            onClick={() => shareProject(p)}
                            className="inline-flex items-center gap-1 rounded-xl px-3.5 py-2 bg-[#edf4ff] text-[#1d5791] text-[11px] font-extrabold hover:bg-[#dceafb] cursor-pointer"
                          >
                            <Share2 className="w-3 h-3" /> Share Project
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-dashed border-[#cbd8e7] rounded-2xl text-center py-12 px-5 text-[#70809a]">
                  <strong className="block text-[#203e60] mb-1">
                    No projects match your filters.
                  </strong>
                  Try another year, month, state, position, status or search term.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="py-12 pb-16" id="share-project">
        <div className="max-w-6xl mx-auto px-5">
          <div className="bg-gradient-to-r from-[#102f5e] to-[#071c38] rounded-3xl p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-extrabold mb-1.5">
                Have a New Hotel, Restaurant, Café or Food Business Project?
              </h2>
              <p className="text-[#cfdded] text-[13px] leading-relaxed max-w-2xl">
                List your project with Zomocook. Share the property type, location, opening
                timeline, seating capacity, cuisines and support you need.
              </p>
            </div>
            <button
              type="button"
              onClick={openProjectListing}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 bg-gradient-to-r from-[#ef292b] to-[#ff6738] text-white font-extrabold text-sm shadow-lg whitespace-nowrap hover:-translate-y-0.5 transition cursor-pointer"
            >
              List Your Project <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= MODAL 1: LIST YOUR PROJECT (2-STEP WIZARD) ================= */}
      {listingOpen && (
        <div
          className="fixed inset-0 bg-[#031225]/70 backdrop-blur-sm z-[9999] flex items-end sm:items-center justify-center p-2 sm:p-5 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setListingOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            className="w-full max-w-[820px] max-h-[94vh] overflow-y-auto bg-white border border-[#e2eaf4] rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-20 bg-gradient-to-r from-[#0c3772] to-[#061c3b] text-white px-6 py-5 rounded-t-3xl">
              <button
                type="button"
                onClick={() => setListingOpen(false)}
                aria-label="Close project form"
                className="absolute right-4 top-4 w-9 h-9 rounded-full border border-white/35 bg-white/10 text-white grid place-items-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/25 bg-white/10 text-[10px] font-extrabold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ffcb50]" />
                LIST YOUR HOSPITALITY PROJECT
              </span>
              <h2 className="text-2xl font-extrabold mt-2.5 mb-1 pr-10">
                Tell Us About Your Project
              </h2>
              <p className="text-xs text-[#d6e4f5]">
                Share your business and project requirements. Our team will review the details and
                contact you to discuss the next steps.
              </p>
            </div>

            <div className="p-6">
              {listingSuccess ? (
                <div className="text-center py-8 px-4">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#e7f8f0] text-[#129365] grid place-items-center">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#173957] mb-2">
                    Project Submitted Successfully!
                  </h3>
                  <p className="text-sm text-[#70819a] max-w-md mx-auto leading-relaxed">
                    Thank you for sharing your project with Zomocook. Our team will review your
                    details and contact you to understand the requirements and discuss the next
                    steps.
                  </p>
                  <button
                    type="button"
                    onClick={() => setListingOpen(false)}
                    className="mt-5 bg-[#113f78] text-white rounded-xl px-7 py-3 font-extrabold text-sm cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleListingSubmit} className="space-y-5">
                  {/* Wizard Progress */}
                  <div className="bg-[#f7faff] border border-[#e5edf7] rounded-2xl p-4">
                    <div className="flex justify-between items-center text-xs text-[#183858] mb-2">
                      <strong>
                        {listingStep === 1
                          ? "Step 1 of 2 · Business Details"
                          : "Step 2 of 2 · Project Details"}
                      </strong>
                      <span className="text-[#7a8aa0] font-bold">
                        {listingStep === 1 ? "50% complete" : "100% complete"}
                      </span>
                    </div>
                    <div className="h-1.5 bg-[#e2eaf4] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#1760a4] to-[#4d91d5] transition-all duration-300"
                        style={{ width: listingStep === 1 ? "50%" : "100%" }}
                      />
                    </div>
                    <div className="flex justify-between mt-3 text-[11px] font-extrabold">
                      <span className="flex items-center gap-1.5 text-[#174d83]">
                        <b className="w-6 h-6 rounded-full bg-[#1760a4] text-white grid place-items-center text-[10px]">
                          1
                        </b>
                        Business Details
                      </span>
                      <span
                        className={`flex items-center gap-1.5 ${
                          listingStep === 2 ? "text-[#174d83]" : "text-[#8a98aa]"
                        }`}
                      >
                        <b
                          className={`w-6 h-6 rounded-full grid place-items-center text-[10px] ${
                            listingStep === 2
                              ? "bg-[#1760a4] text-white"
                              : "bg-[#e7edf5] text-[#718198]"
                          }`}
                        >
                          2
                        </b>
                        Project Details
                      </span>
                    </div>
                  </div>

                  {listingStep === 1 ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#edf1f6]">
                        <span className="w-7 h-7 rounded-lg bg-[#edf4ff] text-[#1d5791] grid place-items-center font-black text-xs">
                          01
                        </span>
                        <h3 className="text-base font-extrabold text-[#173657]">
                          Business Details
                        </h3>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={listingContactName}
                            onChange={(e) => setListingContactName(e.target.value)}
                            placeholder="Enter your full name"
                            className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl text-sm outline-none focus:border-[#397ac1]"
                          />
                        </div>

                        <OtpPhoneField
                          phone={listingMobile}
                          onPhoneChange={setListingMobile}
                          verified={listingMobileVerified}
                          onVerifiedChange={setListingMobileVerified}
                          label="Mobile Number *"
                        />

                        <div>
                          <label className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5">
                            State *
                          </label>
                          <select
                            required
                            value={listingState}
                            onChange={(e) => setListingState(e.target.value)}
                            className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl text-sm bg-white outline-none focus:border-[#397ac1]"
                          >
                            <option value="">Select state</option>
                            {INDIAN_STATES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5">
                            City *
                          </label>
                          <input
                            type="text"
                            required
                            value={listingCity}
                            onChange={(e) => setListingCity(e.target.value)}
                            placeholder="Enter city"
                            className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl text-sm outline-none focus:border-[#397ac1]"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5">
                            Business / Project Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={listingBusinessName}
                            onChange={(e) => setListingBusinessName(e.target.value)}
                            placeholder="Hotel, restaurant, café or project name"
                            className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl text-sm outline-none focus:border-[#397ac1]"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-2">
                        <span className="text-[11px] text-[#8291a4]">
                          Verify your mobile number to continue.
                        </span>
                        <button
                          type="button"
                          onClick={handleListingNext}
                          disabled={!listingMobileVerified}
                          className="w-full sm:w-auto px-5 h-11 rounded-xl bg-gradient-to-r from-[#ed242b] to-[#ff6738] text-white text-xs font-black disabled:opacity-45 cursor-pointer"
                        >
                          Continue to Project Details →
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#edf1f6]">
                        <span className="w-7 h-7 rounded-lg bg-[#edf4ff] text-[#1d5791] grid place-items-center font-black text-xs">
                          02
                        </span>
                        <h3 className="text-base font-extrabold text-[#173657]">Project Details</h3>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5">
                            Property Type *
                          </label>
                          <select
                            required
                            value={listingPropertyType}
                            onChange={(e) => setListingPropertyType(e.target.value)}
                            className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl text-sm bg-white outline-none focus:border-[#397ac1]"
                          >
                            <option value="">Select property type</option>
                            <option>Café</option>
                            <option>Restaurant</option>
                            <option>Hotel</option>
                            <option>Food Court</option>
                            <option>Canteen</option>
                            <option>Cloud Kitchen</option>
                            <option>Banquet / Catering</option>
                            <option>Other</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5">
                            Seating Capacity *
                          </label>
                          <select
                            required
                            value={listingSeating}
                            onChange={(e) => setListingSeating(e.target.value)}
                            className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl text-sm bg-white outline-none focus:border-[#397ac1]"
                          >
                            <option value="">Select table capacity</option>
                            <option>1–5 Tables</option>
                            <option>6–15 Tables</option>
                            <option>16–30 Tables</option>
                            <option>31–50 Tables</option>
                            <option>51–100 Tables</option>
                            <option>More than 100 Tables</option>
                            <option>Not Applicable / Takeaway Only</option>
                          </select>
                        </div>

                        {/* Multi-select Requirements */}
                        <div className="sm:col-span-2 relative" ref={reqBoxRef}>
                          <label className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5">
                            Select Requirements *{" "}
                            <span className="font-medium text-[#8190a3]">(Select multiple)</span>
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setReqMenuOpen((o) => !o);
                              setCuisineMenuOpen(false);
                            }}
                            className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl bg-white text-[#263c59] flex items-center justify-between text-xs font-semibold cursor-pointer"
                          >
                            <span className="truncate">
                              {listingReqs.length > 0
                                ? `${listingReqs.length} selected · ${listingReqs.join(", ")}`
                                : "Choose project requirements"}
                            </span>
                            <ChevronDown className="w-4 h-4 text-[#71849d]" />
                          </button>

                          {reqMenuOpen && (
                            <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 bg-white border border-[#dce5f0] rounded-xl shadow-xl p-3 grid sm:grid-cols-2 gap-2">
                              {PROJECT_REQUIREMENTS.map((req) => (
                                <label
                                  key={req}
                                  className="flex items-center gap-2 p-2 rounded-lg border border-[#e1e9f3] bg-[#f8fafd] text-xs font-bold text-[#425873] cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={listingReqs.includes(req)}
                                    onChange={() =>
                                      toggleSelection(listingReqs, setListingReqs, req)
                                    }
                                    className="accent-[#1760a4]"
                                  />
                                  <span>{req}</span>
                                </label>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Multi-select Cuisines */}
                        <div className="sm:col-span-2 relative" ref={cuisineBoxRef}>
                          <label className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5">
                            Select Cuisines *{" "}
                            <span className="font-medium text-[#8190a3]">(Select multiple)</span>
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setCuisineMenuOpen((o) => !o);
                              setReqMenuOpen(false);
                            }}
                            className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl bg-white text-[#263c59] flex items-center justify-between text-xs font-semibold cursor-pointer"
                          >
                            <span className="truncate">
                              {listingCuisines.length > 0
                                ? `${listingCuisines.length} selected · ${listingCuisines.join(", ")}`
                                : "Choose cuisines"}
                            </span>
                            <ChevronDown className="w-4 h-4 text-[#71849d]" />
                          </button>

                          {cuisineMenuOpen && (
                            <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-56 overflow-y-auto bg-white border border-[#dce5f0] rounded-xl shadow-xl p-3 grid sm:grid-cols-2 gap-2">
                              {PROJECT_CUISINES.map((c) => (
                                <label
                                  key={c}
                                  className="flex items-center gap-2 p-2 rounded-lg border border-[#e1e9f3] bg-[#f8fafd] text-xs font-bold text-[#425873] cursor-pointer"
                                >
                                  <input
                                    type="checkbox"
                                    checked={listingCuisines.includes(c)}
                                    onChange={() =>
                                      toggleSelection(listingCuisines, setListingCuisines, c)
                                    }
                                    className="accent-[#1760a4]"
                                  />
                                  <span>{c}</span>
                                </label>
                              ))}
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5">
                            Expected Opening Timeline *
                          </label>
                          <select
                            required
                            value={listingOpeningDate}
                            onChange={(e) => setListingOpeningDate(e.target.value)}
                            className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl text-sm bg-white outline-none focus:border-[#397ac1]"
                          >
                            <option value="">Select expected opening timeline</option>
                            <option value="This week">This week</option>
                            <option value="Next 15 days">Next 15 days</option>
                            <option value="Next month">Next month</option>
                            <option value="Coming next 3 months">Coming next 3 months</option>
                            <option value="Not sure">Not sure</option>
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-extrabold text-[#3b506d] mb-1.5">
                            Additional Project Details
                          </label>
                          <textarea
                            maxLength={1200}
                            value={listingAdditional}
                            onChange={(e) => setListingAdditional(e.target.value)}
                            placeholder="Tell us about your project, current stage, expected staff strength, kitchen size, timeline or any other requirements..."
                            className="w-full h-24 p-3 border border-[#dce5f0] rounded-xl text-sm outline-none focus:border-[#397ac1]"
                          />
                          <p className="text-[10px] text-[#8391a4] mt-1">
                            {listingAdditional.length}/1200 characters
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setListingStep(1)}
                          className="px-5 h-12 rounded-xl bg-[#eef3f9] text-[#31506f] border border-[#dce6f1] text-xs font-black cursor-pointer"
                        >
                          ← Back
                        </button>
                        <button
                          type="submit"
                          disabled={listingSubmitting}
                          className="flex-1 h-12 rounded-xl bg-gradient-to-r from-[#ed242b] to-[#ff6738] text-white text-sm font-black cursor-pointer disabled:opacity-50"
                        >
                          {listingSubmitting ? "Submitting..." : "Submit Project →"}
                        </button>
                      </div>
                    </div>
                  )}

                  <p className="text-center text-[10px] text-[#8693a5]">
                    By submitting, you agree that Zomocook may contact you about this project
                    enquiry. Your details will be handled according to our Privacy Policy.
                  </p>
                </form>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ================= MODAL 2: PROJECT STAFFING ENQUIRY ================= */}
      {enquiryOpen && (
        <div
          className="fixed inset-0 bg-[#041224]/70 backdrop-blur-sm z-[9999] flex items-end sm:items-center justify-center p-2.5 sm:p-5 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEnquiryOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            className="w-full max-w-[570px] max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-gradient-to-r from-[#103c76] to-[#071d3c] text-white px-6 py-5 rounded-t-3xl">
              <button
                type="button"
                onClick={() => setEnquiryOpen(false)}
                aria-label="Close enquiry form"
                className="absolute right-4 top-4 w-9 h-9 rounded-full border border-white/35 bg-white/10 text-white grid place-items-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/25 bg-white/10 text-[9px] font-extrabold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ffcb50]" />
                PROJECT STAFFING ENQUIRY
              </span>
              <h2 className="text-2xl font-extrabold mt-2.5 mb-1 pr-10">
                Enquire About Staffing
              </h2>
              <p className="text-xs text-[#d5e2f4]">
                Share your details and our team can help you with the staffing requirement for this
                project.
              </p>
            </div>

            <div className="p-6">
              <div className="border border-[#dce8f7] bg-[#f4f8fd] rounded-xl px-3.5 py-2.5 mb-4 text-xs text-[#61758e]">
                Project:{" "}
                <strong className="text-[#173a61]">
                  {enquiryProject
                    ? `${enquiryProject.name} · ${enquiryProject.city}`
                    : "General staffing enquiry"}
                </strong>
              </div>

              {enquirySuccess ? (
                <div className="text-center py-7 px-3">
                  <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-[#e7f8f0] text-[#129365] grid place-items-center">
                    <Check className="w-7 h-7 stroke-[3]" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#173957] mb-2">
                    Enquiry Submitted!
                  </h3>
                  <p className="text-sm text-[#70819a] max-w-sm mx-auto leading-relaxed">
                    Thank you. The Zomocook team will contact you regarding your project staffing
                    requirement.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEnquiryOpen(false)}
                    className="mt-5 bg-[#113f78] text-white rounded-xl px-6 py-3 font-extrabold text-sm cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-extrabold text-[#354e6b] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={enquiryName}
                      onChange={(e) => setEnquiryName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl text-sm outline-none focus:border-[#3476bd]"
                    />
                  </div>

                  <OtpPhoneField
                    phone={enquiryMobile}
                    onPhoneChange={setEnquiryMobile}
                    verified={enquiryMobileVerified}
                    onVerifiedChange={setEnquiryMobileVerified}
                    label="Mobile Number *"
                  />

                  <div>
                    <label className="block text-[11px] font-extrabold text-[#354e6b] mb-1.5">
                      Your Role *
                    </label>
                    <select
                      required
                      value={enquiryRole}
                      onChange={(e) => setEnquiryRole(e.target.value)}
                      className="w-full h-11 px-3 border border-[#dce5f0] rounded-xl text-sm bg-white outline-none focus:border-[#3476bd]"
                    >
                      <option value="">Select your role</option>
                      <option>Executive Chef</option>
                      <option>Kitchen Chef</option>
                      <option>Kitchen Helper</option>
                      <option>Waiter</option>
                      <option>Captain</option>
                      <option>Manager</option>
                      <option>Housekeeping</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={!enquiryMobileVerified || enquirySubmitting}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-[#ed242b] to-[#ff6738] text-white font-extrabold text-sm disabled:opacity-45 cursor-pointer"
                  >
                    {enquirySubmitting ? "Submitting..." : "Submit Now"}
                  </button>

                  <p className="text-center text-[10px] text-[#8290a3]">
                    Your information will be used by Zomocook to contact you about this staffing
                    enquiry.
                  </p>
                </form>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ================= TOAST ================= */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#102c4d] text-white px-5 py-3 rounded-xl shadow-xl text-xs font-bold z-[10000]"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
