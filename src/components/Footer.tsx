"use client";
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Play, ChevronRight, Download, Headset, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SEO_PAGES_MAP } from '@/lib/seoPagesData';

const HELP_SERVICE_QUERIES = [
  {
    id: 'homecook',
    label: 'Home Cook / Maid',
    message: 'Hi Zomocook Team, I want to enquire about hiring a Home Cook / Domestic Cook.',
  },
  {
    id: 'commercial',
    label: 'Hotel & Restaurant Staff',
    message: 'Hi Zomocook Team, I want to enquire about Hotel & Restaurant Staff hiring.',
  },
  {
    id: 'party',
    label: 'Chef for Party',
    message: 'Hi Zomocook Team, I want to enquire about booking a Chef for Party / Event.',
  },
  {
    id: 'daily',
    label: 'Daily / Urgent Staff',
    message: 'Hi Zomocook Team, I want to enquire about Daily Basis / Urgent Staff.',
  },
  {
    id: 'quick',
    label: 'Quick Hiring Package',
    message: 'Hi Zomocook Team, I want to know more about Quick Hiring Service Packages.',
  },
  {
    id: 'other',
    label: 'Booking / Other Query',
    message: 'Hi Zomocook Team, I need help regarding my booking / general query.',
  },
];

export default function Footer() {
  const pathname = usePathname();
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  if (pathname?.startsWith('/dashboard') || pathname?.startsWith('/zomo-admin')) {
    return null;
  }
  const [selectedHelpId, setSelectedHelpId] = useState<string>(HELP_SERVICE_QUERIES[0].id);
  const activeHelpQuery =
    HELP_SERVICE_QUERIES.find((q) => q.id === selectedHelpId) || HELP_SERVICE_QUERIES[0];
  const whatsappHelpUrl = `https://wa.me/919519808734?text=${encodeURIComponent(activeHelpQuery.message)}`;

  const presenceLinks = [
    "Cook in Lucknow", "Cook in Delhi", "Cook in Noida", "Cook in Ghaziabad", "Cook in Mumbai",
    "Cook in Hyderabad", "Cook in Kolkata", "Cook in Kanpur", "Cook in Agra", "Cook in Ayodhya",
    "Cook in Bengaluru", "Cook in Ludhiana", "Cook in Bhopal", "Cook in Gorakhpur", "Cook in Prayagraj", "Cook in Varanasi",
    "Cook in Pune", "Cook in Ahmedabad", "Cook in Jaipur", "Cook in Gurgaon", "Cook in Chandigarh",
    "Cook in Indore", "Cook in Patna", "Cook in Bareilly", "Cook in Meerut", "Cook in Mathura",
    "Cook in Dehradun", "Cook in Ranchi", "Cook in Surat", "Cook in Nagpur"
  ];

  const occasionLinks = [
    { name: "Chef for Birthday Party", href: "/chef-for-birthday-party" },
    { name: "Chef for House Party", href: "/chef-for-house-party" },
    { name: "Chef for Wedding Functions", href: "/chef-for-wedding-functions" },
    { name: "Chef for Corporate Event", href: "/chef-for-corporate-event" },
    { name: "Chef for Anniversary Party", href: "/chef-for-anniversary-party" },
    { name: "Chef for Kids Party", href: "/chef-for-kids-party" },
    { name: "Chef for Kitty Party", href: "/chef-for-kitty-party" },
    { name: "Chef for Bachelor Party", href: "/chef-for-bachelor-party" },
    { name: "Chef for Cultural Events", href: "/chef-for-cultural-events" },
    { name: "Chef for Family Get-Together", href: "/chef-for-family-get-together" },
    { name: "Chef for Marriage Anniversary", href: "/chef-for-marriage-anniversary" },
    { name: "One Day Cook for Party", href: "/one-day-cook-for-party" },
    { name: "Cook for Wedding Event", href: "/cook-for-wedding-event" },
    { name: "Waiters for Occasions", href: "/waiters-for-occasions" }
  ];

  const allSeoPages = Object.values(SEO_PAGES_MAP);

  const maidAndDomesticPages = allSeoPages.filter(
    (p) =>
      p.slug.startsWith('maid-in-') ||
      p.slug.startsWith('cook-maid-in-') ||
      p.slug.startsWith('cook-service-in-') ||
      p.slug.startsWith('hire-nepali-cook-in-') ||
      p.slug === 'home-cook-in-pune' ||
      p.slug === 'hire-home-cook-near-me' ||
      p.slug === 'part-time-cook-in-lucknow' ||
      p.slug === 'full-time-cook-in-lucknow' ||
      p.slug === 'live-in-cook-in-lucknow' ||
      p.slug === 'homecooking' ||
      p.slug === 'complete-chef-solution' ||
      p.slug === 'book-a-chef-cook' ||
      p.slug === 'hire-daily-basis-cook-service' ||
      p.slug === 'hire-daily-basis-cook' ||
      p.slug.startsWith('hire-male-cook-') ||
      p.slug.startsWith('hire-female-cook-') ||
      p.slug === 'hire-professional-chef-for-home' ||
      p.slug === 'hire-cook-agreement-basis' ||
      p.slug === 'hire-cook-one-year-contract' ||
      p.slug === 'hire-cook-on-rent-india'
  );

  const privateAndOccasionPages = allSeoPages.filter(
    (p) =>
      p.slug.startsWith('private-chef-in-') ||
      p.slug === 'chef-in-delhi' ||
      p.slug === 'chef-in-delhi-2' ||
      p.slug.startsWith('chef-for-') ||
      p.slug === 'party-chef' ||
      p.slug === 'kitty-party-chef' ||
      p.slug === 'birthday-party-chef' ||
      p.slug.startsWith('anniversary-party-chef') ||
      p.slug === 'select-menu-for-occasion' ||
      p.slug === 'one-day-cook-for-party' ||
      p.slug === 'cook-for-wedding-event' ||
      p.slug === 'waiters-for-occasions' ||
      p.slug === 'hire-catering-event-staff' ||
      p.slug === 'hire-chef-for-wedding-in-lucknow' ||
      p.slug === 'hire-chef-for-party-in-lucknow' ||
      p.slug.startsWith('hire-chef-for-house-party')
  );

  const chefsCooksCityPages = allSeoPages.filter((p) =>
    p.slug.startsWith('hire-chefs-cooks-')
  );

  const commercialAndOtherPages = allSeoPages.filter(
    (p) =>
      !p.slug.startsWith('cook-in-') &&
      !maidAndDomesticPages.some((m) => m.slug === p.slug) &&
      !privateAndOccasionPages.some((o) => o.slug === p.slug) &&
      !chefsCooksCityPages.some((c) => c.slug === p.slug)
  );

  const popularHiringLinks = [
    { name: "Projects", href: "/projects" },
    { name: "Placements", href: "/placements" },
    { name: "Pricing", href: "/pricing" },
    ...commercialAndOtherPages.map((p) => ({
      name: p.headline,
      href: `/${p.slug}`,
    })),
  ];

  const aboutLinks = [
    { name: "What We Do", href: "/what-we-do" },
    { name: "Blogs", href: "/" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Cancellation & Refunds", href: "/cancellation-refund-policy" },
    { name: "Complaints", href: "/contact" },
    { name: "Terms & Conditions", href: "/terms-and-conditions" },
    { name: "Contact us", href: "/contact" },
    { name: "How it works ?", href: "/what-we-do#zc-how-it-works" },
    { name: "Delete My Account", href: "/delete-account" }
  ];

  const chefLinks = [
    { name: "Join As Chef", href: "/join-as-chef" },
    { name: "Top Chefs", href: "/top-chefs" },
    { name: "Code of Conduct", href: "/about" },
    { name: "Training Program", href: "/training" },
    { name: "Train Your Staff", href: "/training/train-your-staff" },
    { name: "Chef's Gallery", href: "/experts" },
    { name: "Find SRN (Staff Regi. Number)", href: "/experts" },
    { name: "Order Chef Kit", href: "/chef-kit" }
  ];

  const serviceLinks = [
    { name: "Home Cook", href: "/domestic-cook" },
    { name: "Book for Occasion/Party", href: "/chef-on-demand" },
    { name: "Book a Chef for Hotel/Restaurant", href: "/commercial-staffing" },
    { name: "Daily Basis / Urgent Staff", href: "/daily-staff" },
    { name: "List of Services", href: "/what-we-do" },
    { name: "Packages", href: "/packages/pay-registration-charge" },
    { name: "Package Terms & Conditions", href: "/packages/pay-registration-charge" },
    { name: "Raise Replacement Request", href: "/contact" }
  ];

  const pathname = usePathname();
  if (pathname?.startsWith('/zomo-admin')) {
    return null;
  }

  return (
    <footer className="relative bg-[#020b18] text-slate-300 font-sans mt-auto overflow-hidden">
      
      {/* Top Banner (Locations & Occasions) */}
      <div className="border-b border-slate-800/80 bg-[#041225]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          
          <div className="mb-6 animate-fade-in-up">
            <h3 className="text-white font-bold text-[15px] mb-4 flex items-center gap-2">
               <span className="w-1 h-5 bg-[#1877f2] rounded-full"></span> Our Presence
            </h3>
            <div className="flex flex-wrap gap-2">
              {presenceLinks.map((cityString, i) => {
                const cityTarget = cityString.replace('Cook in ', '').toLowerCase();
                return (
                  <Link key={i} href={`/cook-in-${cityTarget.replace(/\s+/g, '-')}`} className="text-[13px] font-medium text-slate-400 bg-slate-800/40 border border-slate-700/50 hover:bg-[#1877f2] hover:text-white hover:border-[#1877f2] transition-colors rounded-full px-4 py-1.5">
                    {cityString}
                  </Link>
                );
              })}
            </div>
          </div>
          
          <div className="mb-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <h3 className="text-white font-bold text-[15px] mb-4 flex items-center gap-2">
               <span className="w-1 h-5 bg-[#ef4444] rounded-full"></span> For Occasions &amp; Private Chefs
            </h3>
            <div className="flex flex-wrap gap-2">
              {privateAndOccasionPages.map((p) => (
                <Link key={p.slug} href={`/${p.slug}`} className="text-[12.5px] font-medium text-slate-400 bg-slate-800/40 border border-slate-700/50 hover:bg-[#ef4444] hover:text-white hover:border-[#ef4444] transition-colors rounded-full px-3.5 py-1">
                  {p.headline}
                </Link>
              ))}
            </div>
          </div>

          <div className="mb-6 animate-fade-in-up" style={{ animationDelay: '125ms' }}>
            <h3 className="text-white font-bold text-[15px] mb-4 flex items-center gap-2">
               <span className="w-1 h-5 bg-[#f59e0b] rounded-full"></span> Maid, Cook Service &amp; Home Cooks
            </h3>
            <div className="flex flex-wrap gap-2">
              {maidAndDomesticPages.map((p) => (
                <Link key={p.slug} href={`/${p.slug}`} className="text-[12.5px] font-medium text-slate-400 bg-slate-800/40 border border-slate-700/50 hover:bg-[#f59e0b] hover:text-white hover:border-[#f59e0b] transition-colors rounded-full px-3.5 py-1">
                  {p.headline}
                </Link>
              ))}
            </div>
          </div>

          <div className="mb-6 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <h3 className="text-white font-bold text-[15px] mb-4 flex items-center gap-2">
               <span className="w-1 h-5 bg-[#15986a] rounded-full"></span> Commercial Staffing, Packages &amp; Training
            </h3>
            <div className="flex flex-wrap gap-2">
              {popularHiringLinks.map((link, i) => (
                <Link key={i} href={link.href} className="text-[12.5px] font-medium text-slate-400 bg-slate-800/40 border border-slate-700/50 hover:bg-[#15986a] hover:text-white hover:border-[#15986a] transition-colors rounded-full px-3.5 py-1">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '175ms' }}>
            <h3 className="text-white font-bold text-[15px] mb-4 flex items-center gap-2">
               <span className="w-1 h-5 bg-[#8b5cf6] rounded-full"></span> Cook &amp; Chef Services Across India
            </h3>
            <div className="flex flex-wrap gap-2">
              {chefsCooksCityPages.map((p) => (
                <Link key={p.slug} href={`/${p.slug}`} className="text-[12.5px] font-medium text-slate-400 bg-slate-800/40 border border-slate-700/50 hover:bg-[#8b5cf6] hover:text-white hover:border-[#8b5cf6] transition-colors rounded-full px-3.5 py-1">
                  {p.headline}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
          
          {/* Column 1: Brand & Contact (takes wider space on LG) */}
          <div className="lg:col-span-4 max-w-sm">
            <Link href="/" className="inline-block mb-4">
              <img 
                src="/logo.jpeg" 
                alt="Zomocook Logo" 
                className="h-[56px] w-auto object-contain rounded-xl shadow-lg border border-slate-800"
              />
            </Link>
            <p className="text-[14px] leading-relaxed text-slate-400 mb-8 font-medium">
              India's leading hospitality staffing and recruitment partner. Finding professional chefs, cooks, and specialized kitchen staff made easy and reliable.
            </p>
            
            <div className="space-y-4">
              <h4 className="text-white font-bold text-[15px] uppercase tracking-wider mb-2">Connect With Us</h4>
              <li className="flex items-start gap-4 text-[14px] group">
                <div className="w-8 h-8 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-[#1877f2] group-hover:border-[#1877f2] transition-colors text-white">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span className="mt-1.5 font-medium">+91 951 980 8734</span>
              </li>
              <li className="flex items-start gap-4 text-[14px] group">
                <div className="w-8 h-8 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-[#1877f2] group-hover:border-[#1877f2] transition-colors text-white">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="mt-1.5 font-medium hover:text-white transition-colors cursor-pointer">zomocookhelp@gmail.com</span>
              </li>
              <li className="flex items-start gap-4 text-[14px] group">
                <div className="w-8 h-8 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-[#1877f2] group-hover:border-[#1877f2] transition-colors text-white">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span className="mt-1 font-medium leading-relaxed">Jankipuram, Lucknow,<br/>Uttar Pradesh, India</span>
              </li>
            </div>
          </div>

          {/* Column 2: About Us */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-[15px] mb-4 pb-2 border-b border-slate-800/80 inline-block">Company</h3>
            <ul className="space-y-2">
              {aboutLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="group flex items-center text-[14px] font-medium hover:text-white transition-colors">
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 text-[#1877f2] transition-all duration-300 mr-1.5" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Chef & Services */}
          <div className="lg:col-span-3 grid grid-cols-1 gap-8">
            <div>
              <h3 className="text-white font-bold text-[15px] mb-4 pb-2 border-b border-slate-800/80 inline-block">For Chef & Cook</h3>
              <ul className="space-y-2">
                {chefLinks.map((link, i) => (
                  <li key={i}>
                    <Link href={link.href} className="group flex items-center text-[13px] font-medium hover:text-white transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 text-[#1877f2] transition-all duration-300 mr-1.5" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: App Download & Services */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-[15px] mb-4 pb-2 border-b border-slate-800/80 inline-block">Our Services</h3>
            <ul className="space-y-2 mb-6">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="group flex items-center text-[13px] font-medium hover:text-white transition-colors">
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 text-[#1877f2] transition-all duration-300 mr-1.5" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Premium Glassmorphic App Box */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 rounded-2xl p-4 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-full blur-2xl group-hover:bg-red-500/20 transition-colors"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-red-500 flex items-center justify-center text-white shadow-lg shadow-red-500/20">
                    <Download className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">For Quick Hiring</span>
                    <strong className="text-white font-black text-xs">Download App</strong>
                  </div>
                </div>
                
                <a 
                  href="https://play.google.com/store/apps/details?id=digi.coders.zomocook&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white text-slate-900 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full hover:scale-[1.02] hover:bg-slate-50 transition-all font-bold text-xs shadow-md"
                >
                  <Play className="w-4 h-4 fill-current text-slate-900" />
                  Google Play
                </a>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* Final Copyright Bar */}
      <div className="bg-white/5 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-[13px] font-medium text-slate-500">
            Copyright &copy; {new Date().getFullYear()} <span className="text-slate-300 font-bold">Zomocook</span>. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2.5">
            {/* WhatsApp */}
            <a 
              href="https://wa.me/919519808734" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700/60 flex items-center justify-center text-slate-300 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all transform hover:scale-110"
              aria-label="WhatsApp"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.077-2.073-.497-1.745-.726-2.859-2.5-2.946-2.616-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.173.086.275.073.376-.043.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a 
              href="https://www.instagram.com/zomocook?stkn=MTdmZzhma3ZqNzM4dg==" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700/60 flex items-center justify-center text-slate-300 hover:bg-[#E1306C] hover:border-[#E1306C] hover:text-white transition-all transform hover:scale-110"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>

            {/* Facebook */}
            <a 
              href="https://www.facebook.com/share/1DJWk3itdn/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700/60 flex items-center justify-center text-slate-300 hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white transition-all transform hover:scale-110"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.593 0 9 1.582 9 4.615V8z"/>
              </svg>
            </a>

            {/* YouTube */}
            <a 
              href="https://youtube.com/@zomocook?si=QbchUxuuFXYxTXAo" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700/60 flex items-center justify-center text-slate-300 hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white transition-all transform hover:scale-110"
              aria-label="YouTube"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Floating Help Button (Universal for Mobile & Desktop) */}
        <button
          type="button"
          onClick={() => setIsHelpOpen((prev) => !prev)}
          className="fixed z-[10000] bg-[#0066ff] text-white rounded-full flex items-center justify-center shadow-[0_6px_25px_rgba(0,102,255,0.45)] active:scale-95 hover:scale-105 transition-all cursor-pointer right-4 bottom-20 w-11 h-11 md:right-8 md:bottom-8 md:w-14 md:h-14 group"
          aria-label="Need Help?"
        >
          <Headset className="w-5 h-5 md:w-7 md:h-7 text-white" />
        </button>

        {/* Desktop Popover Card (On Click) */}
        {isHelpOpen && (
          <>
            {/* Click-outside listener on Desktop */}
            <div 
              className="hidden md:block fixed inset-0 z-[9999]" 
              onClick={() => setIsHelpOpen(false)} 
            />
            
            <div 
              className="hidden md:block fixed right-8 bottom-25 z-[10000] w-[330px] bg-white rounded-3xl p-5 shadow-[0_12px_45px_rgba(0,0,0,0.16)] border border-slate-100 animate-in fade-in slide-in-from-bottom-2 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3.5">
                <div>
                  <h3 className="text-[18px] font-extrabold text-slate-900 tracking-tight">Need Help?</h3>
                  <p className="text-[12px] text-slate-500 mt-0.5 leading-snug font-medium">Our team is here to assist you with your requirements.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsHelpOpen(false)}
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer shrink-0 ml-2"
                  aria-label="Close"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Contact Options Cards */}
              <div className="space-y-2.5">
                {/* Call Zomocook Option */}
                <a
                  href="tel:+919519808734"
                  className="flex items-center justify-between p-3 rounded-2xl border border-slate-200/90 hover:border-[#0066ff] hover:bg-blue-50/20 active:scale-[0.99] transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#0066ff] flex items-center justify-center shrink-0 shadow-sm">
                      <Phone className="w-4 h-4 text-white fill-white" />
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-slate-900 group-hover:text-[#0066ff] transition-colors">Call Zomocook</div>
                      <div className="text-[11.5px] text-slate-500 font-medium">Speak with our team</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0066ff] transition-colors shrink-0" />
                </a>

                {/* Service Topic Selector for WhatsApp */}
                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="text-[11px] font-bold text-slate-600 mb-2">
                    Select Service / Query Topic:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {HELP_SERVICE_QUERIES.map((item) => {
                      const active = item.id === selectedHelpId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedHelpId(item.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer border ${
                            active
                              ? 'bg-[#25D366] text-white border-[#25D366] shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-[#25D366]/60'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* WhatsApp Zomocook Option */}
                <a
                  href={whatsappHelpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl border border-slate-200/90 hover:border-[#25D366] hover:bg-emerald-50/20 active:scale-[0.99] transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center shrink-0 shadow-sm">
                      <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.571c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-slate-900 group-hover:text-[#25D366] transition-colors">WhatsApp Zomocook</div>
                      <div className="text-[11px] text-emerald-700 font-semibold">Query: {activeHelpQuery.label}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#25D366] transition-colors shrink-0" />
                </a>
              </div>

              {/* Triangle pointer pointing down towards the headset button */}
              <div className="absolute -bottom-2 right-7 w-4 h-4 bg-white transform rotate-45 border-r border-b border-slate-200" />
            </div>
          </>
        )}

        {/* Mobile Contact Options Bottom Sheet (On Click) */}
        {isHelpOpen && (
          <div 
            className="md:hidden fixed inset-0 z-[10001] bg-black/60 backdrop-blur-xs flex items-end justify-center animate-in fade-in duration-200"
            onClick={() => setIsHelpOpen(false)}
          >
            <div 
              className="w-full bg-white rounded-t-[28px] p-5 pb-8 shadow-2xl animate-in slide-in-from-bottom duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Drag/Indicator Handle */}
              <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-4" />

              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-[20px] font-extrabold text-slate-900 tracking-tight">Need Help?</h3>
                  <p className="text-[13px] text-slate-500 mt-0.5 font-medium">Our team is available to help you with your booking.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsHelpOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer shrink-0 ml-2"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Contact Options Cards */}
              <div className="space-y-3 mb-5">
                {/* Call Zomocook Option */}
                <a
                  href="tel:+919519808734"
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-[#0066ff] hover:bg-blue-50/20 active:scale-[0.99] transition-all group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full bg-[#0066ff] flex items-center justify-center shrink-0 shadow-sm">
                      <Phone className="w-5 h-5 text-white fill-white" />
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-slate-900 group-hover:text-[#0066ff] transition-colors">Call Zomocook</div>
                      <div className="text-[12.5px] text-slate-500 font-medium">Speak with our team</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#0066ff] transition-colors shrink-0" />
                </a>

                {/* Service Topic Selector for WhatsApp */}
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="text-[12px] font-bold text-slate-700 mb-2">
                    Select Service / Query Topic:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {HELP_SERVICE_QUERIES.map((item) => {
                      const active = item.id === selectedHelpId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedHelpId(item.id)}
                          className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-all cursor-pointer border ${
                            active
                              ? 'bg-[#25D366] text-white border-[#25D366] shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-[#25D366]/60'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* WhatsApp Zomocook Option */}
                <a
                  href={whatsappHelpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 hover:border-[#25D366] hover:bg-emerald-50/20 active:scale-[0.99] transition-all group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shrink-0 shadow-sm">
                      <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.571c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-slate-900 group-hover:text-[#25D366] transition-colors">WhatsApp Zomocook</div>
                      <div className="text-[12px] text-emerald-700 font-semibold">Query: {activeHelpQuery.label}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#25D366] transition-colors shrink-0" />
                </a>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsHelpOpen(false)}
                className="w-full py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-[0.99] text-slate-700 font-bold text-[14px] transition-colors text-center cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
