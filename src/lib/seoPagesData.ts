export type SeoServiceMode =
  | 'homecook'
  | 'commercial'
  | 'daily'
  | 'party'
  | 'training'
  | 'jobs'
  | 'pricing'
  | 'app'
  | 'selector';

export interface SeoPageEntry {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  city?: string;
  serviceMode: SeoServiceMode;
  ctaLabel: string;
  ctaHref?: string;
  highlights: string[];
  faqs: { q: string; a: string }[];
}

function makeMaidPage(slug: string, city: string): SeoPageEntry {
  return {
    slug,
    title: `Maid & Home Cook Service in ${city} | Zomocook`,
    description: `Hire verified house maids and domestic home cooks in ${city}. Background-checked staff for 10-hour and 24-hour live-in household support with Zomocook.`,
    eyebrow: `DOMESTIC STAFFING · ${city.toUpperCase()}`,
    headline: `Trusted Maid & Home Cook in ${city}`,
    subheadline: `Find background-verified home cooks and domestic helpers in ${city} for daily meals, 10-hour shifts, or 24-hour live-in household care.`,
    city,
    serviceMode: 'homecook',
    ctaLabel: `Book Staff in ${city}`,
    highlights: [
      `Verified domestic cooks & maids available in ${city}`,
      'Flexible 10-hour shift & 24-hour live-in options',
      'Hygienic home-style cooking & kitchen upkeep',
      'OTP-verified trials & replacement support',
    ],
    faqs: [
      {
        q: `How quickly can I hire a maid or home cook in ${city}?`,
        a: `Share your requirement on Zomocook and our team targets shortlisting verified profiles in ${city} within 24–48 hours, subject to availability.`,
      },
      {
        q: 'Are candidates background verified?',
        a: 'Yes, Zomocook conducts ID and basic background checks before shortlisting candidates for household trials.',
      },
    ],
  };
}

function makeCookServicePage(slug: string, city: string): SeoPageEntry {
  return {
    slug,
    title: `Cook Service in ${city} | Hire Verified Home Cook | Zomocook`,
    description: `Book reliable cook service in ${city} with Zomocook. Trained Indian and multi-cuisine home cooks for families, working professionals and senior citizens.`,
    eyebrow: `COOK SERVICE · ${city.toUpperCase()}`,
    headline: `Reliable Cook Service in ${city}`,
    subheadline: `Hire trained, hygienic and verified home cooks in ${city} tailored to your family's taste, dietary preferences and daily schedule.`,
    city,
    serviceMode: 'homecook',
    ctaLabel: `Hire Cook in ${city}`,
    highlights: [
      `Experienced North & South Indian home cooks in ${city}`,
      'Custom meal plans: Veg, Non-Veg, Jain & Diet meals',
      '10-hour daily or 24-hour live-in arrangements',
      'Dedicated HR support & replacement assurance',
    ],
    faqs: [
      {
        q: `Can I schedule a cooking trial in ${city} before hiring?`,
        a: 'Yes, you can schedule an OTP-verified cook trial before confirming permanent hiring.',
      },
      {
        q: 'Is staff salary included in Zomocook service charges?',
        a: 'No, Zomocook charges a one-time service fee. Monthly salary is paid directly by you to the cook.',
      },
    ],
  };
}

function makePrivateChefPage(slug: string, city: string): SeoPageEntry {
  return {
    slug,
    title: `Private Chef in ${city} | Personal & Party Chef | Zomocook`,
    description: `Hire a private chef in ${city} for house parties, family gatherings, VIP dinners and personal home dining. Curated menus and verified chefs by Zomocook.`,
    eyebrow: `PRIVATE CHEF · ${city.toUpperCase()}`,
    headline: `Hire a Private Chef in ${city}`,
    subheadline: `Experience restaurant-quality dining at home in ${city}. Book a verified private chef for intimate dinners, celebrations, or personal meal prep.`,
    city,
    serviceMode: 'party',
    ctaLabel: `Book Private Chef in ${city}`,
    highlights: [
      `Multi-cuisine private chefs in ${city}`,
      'Custom menu planning: Indian, Continental, Asian & BBQ',
      'Fresh ingredient prep & hygienic kitchen handling',
      'Ideal for house parties, anniversaries & VIP hosting',
    ],
    faqs: [
      {
        q: `What occasions can I book a private chef for in ${city}?`,
        a: 'You can book a private chef for house parties, birthdays, anniversaries, kitty parties, corporate dinners and personal home dining.',
      },
      {
        q: 'Do chefs help plan the menu?',
        a: 'Yes, our team helps you customize the menu and guest count before confirming your chef booking.',
      },
    ],
  };
}

function makePartyChefPage(
  slug: string,
  occasion: string,
  desc?: string
): SeoPageEntry {
  return {
    slug,
    title: `${occasion} | Book Chef On Demand | Zomocook`,
    description:
      desc ||
      `Book an experienced ${occasion.toLowerCase()} with Zomocook. Custom menus, live cooking, and verified hospitality chefs for unforgettable home & venue celebrations.`,
    eyebrow: 'CHEF ON DEMAND · EVENTS & PARTIES',
    headline: `${occasion} by Zomocook`,
    subheadline: `Make your celebration effortless with a professional ${occasion.toLowerCase()}. Custom multi-cuisine menus cooked fresh right at your home or venue.`,
    serviceMode: 'party',
    ctaLabel: 'Book Party Chef Now',
    highlights: [
      'Experienced event & private party chefs',
      'Customisable starters, mains & dessert menus',
      'Hygienic on-site preparation & clean kitchen handover',
      'Flexible bookings for 10 to 200+ guests',
    ],
    faqs: [
      {
        q: 'How far in advance should I book a party chef?',
        a: 'We recommend booking at least 24–48 hours in advance so we can assign the best chef for your cuisine and guest count.',
      },
      {
        q: 'Can I add waiters or kitchen helpers too?',
        a: 'Yes, you can add stewards, waiters and helpers along with your party chef booking.',
      },
    ],
  };
}

function makeNepaliCookPage(slug: string, city: string): SeoPageEntry {
  return {
    slug,
    title: `Hire Nepali Cook in ${city} | Verified Home & Kitchen Cooks | Zomocook`,
    description: `Hire trusted and experienced Nepali cooks in ${city} for households, PGs, cafes and restaurants. Background-verified profiles via Zomocook.`,
    eyebrow: `VERIFIED COOKS · ${city.toUpperCase()}`,
    headline: `Hire Nepali Cook in ${city}`,
    subheadline: `Looking for a hardworking, hygienic Nepali cook in ${city}? Zomocook connects you with verified cooks skilled in Indian, Chinese and home-style cooking.`,
    city,
    serviceMode: 'homecook',
    ctaLabel: `Hire Nepali Cook in ${city}`,
    highlights: [
      `Experienced Nepali cooks for homes & kitchens in ${city}`,
      'Skilled in North Indian, Chinese, Momos & daily meals',
      'Full-time 10-hour & 24-hour live-in availability',
      'ID verified candidates with trial & replacement support',
    ],
    faqs: [
      {
        q: `Are Nepali cooks available for 24-hour live-in work in ${city}?`,
        a: `Yes, we have both 10-hour shift and 24-hour live-in Nepali cook profiles in ${city}.`,
      },
    ],
  };
}

const RAW_PAGES: SeoPageEntry[] = [
  // Maid in cities
  makeMaidPage('maid-in-bengaluru', 'Bengaluru'),
  makeMaidPage('maid-in-noida', 'Noida'),
  makeMaidPage('maid-in-hyderabad', 'Hyderabad'),
  makeMaidPage('maid-in-bhopal', 'Bhopal'),
  makeMaidPage('maid-in-ludhiana', 'Ludhiana'),
  makeMaidPage('maid-in-kolkata', 'Kolkata'),
  makeMaidPage('maid-in-ghaziabad', 'Ghaziabad'),
  makeMaidPage('maid-in-mumbai', 'Mumbai'),
  makeMaidPage('maid-in-agra', 'Agra'),
  makeMaidPage('maid-in-delhi', 'Delhi'),
  makeMaidPage('maid-in-prayagraj', 'Prayagraj'),
  makeMaidPage('maid-in-ayodhya', 'Ayodhya'),
  makeMaidPage('maid-in-varanasi', 'Varanasi'),
  makeMaidPage('maid-in-lucknow', 'Lucknow'),
  makeMaidPage('maid-in-kanpur', 'Kanpur'),
  makeMaidPage('maid-in-gorakhpur', 'Gorakhpur'),

  // Cook service in cities
  makeCookServicePage('cook-service-in-delhi', 'Delhi'),
  makeCookServicePage('cook-service-in-mumbai', 'Mumbai'),
  makeCookServicePage('cook-service-in-bangalore', 'Bengaluru'),
  makeCookServicePage('cook-service-in-hyderabad', 'Hyderabad'),
  makeCookServicePage('cook-service-in-kolkata', 'Kolkata'),
  makeCookServicePage('cook-service-in-chennai', 'Chennai'),

  // Nepali cooks
  makeNepaliCookPage('hire-nepali-cook-in-bengaluru', 'Bengaluru'),
  makeNepaliCookPage('hire-nepali-cook-in-delhi', 'Delhi'),
  makeNepaliCookPage('hire-nepali-cook-in-lucknow', 'Lucknow'),

  // Private chefs
  makePrivateChefPage('private-chef-in-ghaziabad', 'Ghaziabad'),
  makePrivateChefPage('private-chef-in-bengaluru', 'Bengaluru'),
  makePrivateChefPage('private-chef-in-hyderabad', 'Hyderabad'),
  makePrivateChefPage('private-chef-in-delhi', 'Delhi'),
  makePrivateChefPage('private-chef-in-lucknow', 'Lucknow'),
  makePrivateChefPage('private-chef-in-noida-2', 'Noida'),
  makePrivateChefPage('chef-in-delhi', 'Delhi'),
  makePrivateChefPage('chef-in-delhi-2', 'Delhi'),

  // Party & Occasion chefs
  makePartyChefPage('chef-for-bachelor-party', 'Chef for Bachelor Party'),
  makePartyChefPage('kitty-party-chef', 'Kitty Party Chef'),
  makePartyChefPage('chef-for-kitty-party', 'Chef for Kitty Party'),
  makePartyChefPage(
    'anniversary-party-chef-hire-a-personal-chef-for-your-special-day',
    'Anniversary Party Chef'
  ),
  makePartyChefPage('chef-for-anniversary-party', 'Chef for Anniversary Party'),
  makePartyChefPage('party-chef', 'Party Chef'),
  makePartyChefPage('birthday-party-chef', 'Birthday Party Chef'),
  makePartyChefPage('chef-for-birthday-party', 'Chef for Birthday Party'),
  makePartyChefPage('chef-for-corporate-event', 'Chef for Corporate Event'),
  makePartyChefPage('chef-for-house-party', 'Chef for House Party'),
  makePartyChefPage('chef-for-kids-party', 'Chef for Kids Party'),
  makePartyChefPage('chef-for-wedding-functions', 'Chef for Wedding Functions'),
  makePartyChefPage(
    'hire-chef-for-house-party-cook-for-occasion-in-lukcnow-cook-near-me',
    'House Party & Occasion Chef in Lucknow'
  ),
  makePartyChefPage('select-menu-for-occasion', 'Select Menu for Occasion'),

  // Commercial / HoReCa / Lucknow commercial
  {
    slug: 'hire-chef-for-restaurant-in-lucknow',
    title: 'Hire Chef for Restaurant in Lucknow | Zomocook',
    description:
      'Recruit verified Executive Chefs, Sous Chefs, Tandoor, Indian, Chinese & Continental chefs for restaurants and hotels in Lucknow.',
    eyebrow: 'COMMERCIAL STAFFING · LUCKNOW',
    headline: 'Hire Chef for Restaurant in Lucknow',
    subheadline:
      'Build a reliable kitchen and service team for your restaurant, hotel or café in Lucknow with Zomocook.',
    city: 'Lucknow',
    serviceMode: 'commercial',
    ctaLabel: 'Hire Restaurant Staff in Lucknow',
    highlights: [
      'Verified CDP, DCDP, Commis, Indian, Chinese & Tandoor Chefs',
      'Waiters, captains, stewards & kitchen helpers in Lucknow',
      'Candidate shortlisting targeted within 24–48 hours',
      'Dedicated HR coordination & replacement support',
    ],
    faqs: [
      {
        q: 'Can I hire an entire restaurant kitchen team in Lucknow?',
        a: 'Yes, Zomocook supports single-role and full-team hiring for restaurants, cafés and hotels in Lucknow.',
      },
    ],
  },
  {
    slug: 'hire-chefs-cooks-lucknow',
    title: 'Hire Chefs & Cooks in Lucknow | Zomocook',
    description:
      'Hire verified home cooks, restaurant chefs, and kitchen staff in Lucknow with Zomocook.',
    eyebrow: 'CHEF & COOK HIRING · LUCKNOW',
    headline: 'Hire Chefs & Cooks in Lucknow',
    subheadline:
      'Whether you need a home cook or a commercial restaurant chef in Lucknow, Zomocook connects you with verified culinary talent.',
    city: 'Lucknow',
    serviceMode: 'selector',
    ctaLabel: 'Choose Hiring Service',
    highlights: [
      'Domestic home cooks & commercial chefs in Lucknow',
      'Daily backup cooks & party chefs on demand',
      'Background-checked profiles with trials',
      'Dedicated support across all Lucknow localities',
    ],
    faqs: [
      {
        q: 'Which areas in Lucknow do you cover?',
        a: 'We cover Gomti Nagar, Hazratganj, Indira Nagar, Aliganj, Mahanagar, Sushant Golf City and all major Lucknow areas.',
      },
    ],
  },
  {
    slug: 'services',
    title: 'Hospitality & Cook Hiring Services | Zomocook',
    description:
      'Explore all Zomocook hospitality services: Domestic Home Cook Hiring, Commercial Hotel & Restaurant Staffing, Daily/Urgent Staff, Chef for Party, and Culinary Training.',
    eyebrow: 'ALL SERVICES · ZOMOCOOK',
    headline: 'Complete Hospitality & Cook Hiring Services',
    subheadline:
      'From daily home cooks and party chefs to permanent hotel & restaurant teams, choose the Zomocook service built for your requirement.',
    serviceMode: 'selector',
    ctaLabel: 'Choose a Service',
    highlights: [
      'Domestic Cook Hiring (10-hr & 24-hr live-in)',
      'Commercial Hotel, Restaurant & Café Staffing',
      'Daily / Urgent Backup Staff',
      'Chef for Party & Events across India',
    ],
    faqs: [
      {
        q: 'Which services does Zomocook offer?',
        a: 'Zomocook offers Domestic Cook Hiring, Commercial HoReCa Staffing, Daily/Urgent Staff, Party Chefs, Culinary Training, and Consultancy.',
      },
    ],
  },
  {
    slug: 'horeca',
    title: 'HoReCa Staffing Solutions | Hotels, Restaurants & Cafés | Zomocook',
    description:
      'Complete HoReCa staffing partner for Hotels, Restaurants, Cafés, Cloud Kitchens and Catering businesses across India.',
    eyebrow: 'HORECA STAFFING SOLUTIONS',
    headline: 'Hospitality Staffing for Hotels, Restaurants & Cafés',
    subheadline:
      'Partner with Zomocook for permanent and urgent HoReCa recruitment—from Executive Chefs and Sous Chefs to Captains, Stewards and Managers.',
    serviceMode: 'commercial',
    ctaLabel: 'Hire HoReCa Staff',
    highlights: [
      '15,500+ HoReCa partners & Pan-India talent pool',
      'Kitchen, service, F&B management & housekeeping staff',
      'Self-Hiring app tools & Dedicated HR models',
      'Replacement assurance as per package terms',
    ],
    faqs: [
      {
        q: 'What roles do you cover under HoReCa staffing?',
        a: 'We cover Executive Chefs, Sous Chefs, CDP, DCDP, Commis, Tandoor/Chinese/Continental/Bakery Chefs, Captains, Waiters, Managers and Housekeeping.',
      },
    ],
  },
  {
    slug: 'food-consultant-services',
    title: 'Food & Kitchen Consultant Services | Zomocook',
    description:
      'Launch or scale your restaurant, café or cloud kitchen with Zomocook food consultancy: kitchen planning, menu design, vendor sourcing and staff training.',
    eyebrow: 'CULINARY & BUSINESS CONSULTANCY',
    headline: 'Food & Kitchen Consultancy Services',
    subheadline:
      'End-to-end hospitality consulting for new and existing food businesses—covering kitchen layout, menu engineering, SOPs and staff training.',
    serviceMode: 'commercial',
    ctaLabel: 'Consult With Our Team',
    highlights: [
      'Commercial kitchen planning & workflow optimization',
      'Menu engineering, costing & recipe standardization',
      'Kitchen & service staff recruitment and onboarding',
      'Food safety, hygiene & SOP implementation',
    ],
    faqs: [
      {
        q: 'Who are food consultant services for?',
        a: 'Ideal for new restaurants, cafés, cloud kitchens, hotels and food courts looking for turnkey kitchen and menu setup.',
      },
    ],
  },
  {
    slug: 'want-to-partner',
    title: 'Partner With Zomocook | B2B & Hospitality Collaborations',
    description:
      'Collaborate with Zomocook as a hospitality partner, training institute, or vendor across India.',
    eyebrow: 'PARTNERSHIPS · ZOMOCOOK',
    headline: 'Partner With Zomocook',
    subheadline:
      'Join our growing hospitality ecosystem across India. Collaborate on staffing, culinary training, kitchen projects and hospitality ventures.',
    serviceMode: 'commercial',
    ctaLabel: 'Explore Partner Program',
    ctaHref: '/partner',
    highlights: [
      'Pan-India hospitality staffing & project network',
      'Dedicated partner onboarding & support team',
      'Co-branded culinary training & placement opportunities',
      'Transparent commercial terms',
    ],
    faqs: [
      {
        q: 'How can I apply to partner with Zomocook?',
        a: 'Click Explore Partner Program or submit your enquiry through our Contact page and our partnerships team will connect with you.',
      },
    ],
  },

  // Domestic / Daily / General
  {
    slug: 'homecooking',
    title: 'Home Cooking Service | Hire Verified Home Cooks | Zomocook',
    description:
      'Hire verified home cooks for everyday Indian and multi-cuisine meals. 10-hour and 24-hour live-in domestic cook services by Zomocook.',
    eyebrow: 'DOMESTIC HOME COOKING',
    headline: 'Fresh, Hygienic Home Cooking Every Day',
    subheadline:
      'Hire trusted home cooks trained for Indian and multi-cuisine household meals—available in 10-hour shifts and 24-hour live-in options.',
    serviceMode: 'homecook',
    ctaLabel: 'Hire Home Cook Now',
    highlights: [
      'Verified home cooks for families & working professionals',
      'Custom meals: North Indian, South Indian, Jain & diet food',
      'OTP-verified trials before permanent hiring',
      'Leave backup & replacement support',
    ],
    faqs: [
      {
        q: 'Can I book a trial before finalizing a home cook?',
        a: 'Yes, Zomocook provides OTP-verified trials so you can evaluate cooking taste and hygiene first.',
      },
    ],
  },
  {
    slug: 'complete-chef-solution',
    title: 'Complete Chef & Kitchen Staffing Solution | Zomocook',
    description:
      'One-stop chef and hospitality staffing platform for homes, hotels, restaurants, events and culinary training.',
    eyebrow: 'COMPLETE CHEF SOLUTION',
    headline: 'Complete Chef & Staffing Solution',
    subheadline:
      'From daily home cooks and party chefs to full commercial restaurant teams, Zomocook delivers verified hospitality talent across India.',
    serviceMode: 'selector',
    ctaLabel: 'Choose Your Service',
    highlights: [
      'Domestic home cook hiring (10-hr & 24-hr)',
      'Commercial hotel, restaurant & café staffing',
      'Daily / urgent backup cooks & helpers',
      'Private chef on demand for parties & events',
    ],
    faqs: [
      {
        q: 'How do I choose the right Zomocook service?',
        a: 'Click Choose Your Service to pick Domestic, Commercial, Daily Staff or Party Chef and share your requirement in under 2 minutes.',
      },
    ],
  },
  {
    slug: 'hire-daily-basis-cook-service',
    title: 'Hire Daily Basis Cook Service | Urgent & Backup Staff | Zomocook',
    description:
      'Need an urgent cook, waiter or kitchen helper for a few days? Book verified daily-basis hospitality staff quickly with Zomocook.',
    eyebrow: 'DAILY & URGENT STAFFING',
    headline: 'Hire Daily Basis Cook & Staff Service',
    subheadline:
      'Instant backup for when your regular cook is on leave or during peak restaurant rush. Book verified cooks, helpers and waiters on a daily basis.',
    serviceMode: 'daily',
    ctaLabel: 'Book Daily Staff Now',
    highlights: [
      'Quick deployment for urgent short-term requirements',
      'Available for both households and restaurants',
      'Trained cooks, kitchen helpers & service staff',
      'Transparent per-day booking process',
    ],
    faqs: [
      {
        q: 'How many days can I book daily-basis staff for?',
        a: 'You can book daily-basis cooks or helpers for a single day, a weekend, or short-term coverage.',
      },
    ],
  },
  {
    slug: 'book-a-chef-cook',
    title: 'Book a Chef or Cook | Zomocook',
    description:
      'Book a verified home cook, restaurant chef, daily backup cook or party chef online with Zomocook.',
    eyebrow: 'BOOK ONLINE · ZOMOCOOK',
    headline: 'Book a Chef or Cook Online',
    subheadline:
      'Select whether you need a domestic cook, commercial hotel/restaurant staff, daily backup staff, or a private party chef.',
    serviceMode: 'selector',
    ctaLabel: 'Book Chef / Cook Now',
    highlights: [
      '4 specialized hiring flows for every need',
      'Verified & background-checked professionals',
      'Pan-India coverage across major cities',
      'Dedicated support from requirement to joining',
    ],
    faqs: [
      {
        q: 'What happens after I submit my requirement?',
        a: 'Our team reviews your requirement and starts shortlisting matching profiles within 24–48 hours.',
      },
    ],
  },

  // Packages & Registration
  {
    slug: 'zomocook-home-cook-packages',
    title: 'Zomocook Home Cook Packages | Pricing & Plans',
    description:
      'Compare Zomocook Self-Hiring and Dedicated HR packages for hiring a permanent domestic home cook.',
    eyebrow: 'HOME COOK PACKAGES',
    headline: 'Zomocook Home Cook Hiring Packages',
    subheadline:
      'Choose between app-led Self-Hiring fixed packages or Dedicated HR Support with replacement assurance for your home cook.',
    serviceMode: 'pricing',
    ctaLabel: 'View All Packages & Pricing',
    ctaHref: '/pricing',
    highlights: [
      'Self-Hiring plans starting from ₹4,999 (3, 6 & 12 months)',
      'Dedicated HR Support with Lead Manager coordination',
      'OTP-verified cook trials & digital agreements',
      'Leave backup & replacement support as per plan',
    ],
    faqs: [
      {
        q: 'Where can I compare all package features?',
        a: 'Visit our Pricing page to compare Basic, Standard and Premium plans and calculate estimated service charges.',
      },
    ],
  },
  {
    slug: 'zomocook-service-packages',
    title: 'Zomocook Service Packages | Domestic & Commercial Staffing',
    description:
      'Explore Zomocook permanent staff hiring packages for households, hotels, restaurants and cafés.',
    eyebrow: 'SERVICE PACKAGES',
    headline: 'Zomocook Staffing Service Packages',
    subheadline:
      'Transparent hiring packages designed for both domestic households and commercial hospitality businesses.',
    serviceMode: 'pricing',
    ctaLabel: 'Compare Service Packages',
    ctaHref: '/pricing',
    highlights: [
      'Fixed-price Self-Hiring & salary-based Dedicated models',
      '3-month, 6-month & 12-month support validity',
      'Candidate verification & trial coordination',
      'Built-in Dedicated Package Calculator',
    ],
    faqs: [
      {
        q: 'Are GST charges included in package prices?',
        a: 'GST, if applicable, is charged extra as shown in your official quotation.',
      },
    ],
  },
  {
    slug: 'pay-registration-charge',
    title: 'Pay Registration Charge | Zomocook',
    description:
      'Complete your Zomocook registration charge payment securely to activate candidate shortlisting and trial scheduling.',
    eyebrow: 'REGISTRATION · ZOMOCOOK',
    headline: 'Pay Registration Charge',
    subheadline:
      'Activate your Zomocook hiring request or registration securely online and get started with candidate shortlisting.',
    serviceMode: 'pricing',
    ctaLabel: 'Proceed to Registration Payment',
    ctaHref: '/packages/pay-registration-charge',
    highlights: [
      'Secure online payment gateway',
      'Instant booking & registration confirmation',
      'Dedicated support team assistance',
      'Transparent refund & cancellation terms',
    ],
    faqs: [
      {
        q: 'Where can I read cancellation and refund terms?',
        a: 'You can review all terms on our Cancellation & Refund Policy page before making a payment.',
      },
    ],
  },

  // Training & Courses
  {
    slug: 'chef-training-lucknow',
    title: 'Chef Training in Lucknow | Culinary Courses | Zomocook',
    description:
      'Join practical chef training programs in Lucknow with Zomocook. Hands-on kitchen training and placement support for aspiring chefs.',
    eyebrow: 'CULINARY TRAINING · LUCKNOW',
    headline: 'Chef Training Programs in Lucknow',
    subheadline:
      'Master Indian, Tandoor, Chinese, Continental and Bakery skills in Lucknow with practical kitchen sessions and placement guidance.',
    city: 'Lucknow',
    serviceMode: 'training',
    ctaLabel: 'Explore Training Programs',
    ctaHref: '/training',
    highlights: [
      'Hands-on practical kitchen training in Lucknow',
      '7 specialized culinary & hospitality courses',
      'Guidance from experienced industry chefs',
      'Placement support across hotels & restaurants',
    ],
    faqs: [
      {
        q: 'Do you provide placement assistance after chef training?',
        a: 'Yes, Zomocook connects trained candidates with our HoReCa partner network across India.',
      },
    ],
  },
  {
    slug: 'fast-food-cooking-course',
    title: 'Fast Food & QSR Cooking Course | Zomocook Training',
    description:
      'Learn fast food, Chinese, café & QSR cooking skills with Zomocook. Practical training for aspiring cooks and café entrepreneurs.',
    eyebrow: 'CULINARY COURSE · FAST FOOD & QSR',
    headline: 'Fast Food & QSR Cooking Course',
    subheadline:
      'Master high-demand café, street food, Chinese and QSR dishes with speed, consistency and kitchen hygiene.',
    serviceMode: 'training',
    ctaLabel: 'Enquire About Course',
    ctaHref: '/training',
    highlights: [
      'Practical fast food, Chinese & café menu training',
      'Speed, portioning & kitchen hygiene standards',
      'Ideal for job seekers & new café owners',
      'Certification & placement guidance',
    ],
    faqs: [
      {
        q: 'Who can join the Fast Food Cooking Course?',
        a: 'Beginners, home cooks looking to upgrade skills, and aspiring QSR/café chefs can join.',
      },
    ],
  },
  {
    slug: 'course-registration',
    title: 'Culinary Course Registration | Zomocook Training',
    description:
      'Register for Zomocook culinary training courses. Choose from Indian, Tandoor, Chinese, Continental, Bakery and Hospitality programs.',
    eyebrow: 'ADMISSIONS & REGISTRATION',
    headline: 'Culinary Course Registration',
    subheadline:
      'Submit your course enquiry and register for upcoming culinary and hospitality training batches at Zomocook.',
    serviceMode: 'training',
    ctaLabel: 'Register for Training',
    ctaHref: '/training',
    highlights: [
      'Quick OTP-verified course enquiry',
      'Multiple batch timings & practical modules',
      'Career counseling & course selection help',
      'Placement network access after completion',
    ],
    faqs: [
      {
        q: 'How do I register for a Zomocook course?',
        a: 'Click Register for Training to view all 7 courses and submit the course enquiry form.',
      },
    ],
  },

  // Jobs & Staff Registration
  {
    slug: 'hotel-jobs-chefs-waiters-helpers',
    title: 'Hotel Jobs for Chefs, Waiters & Helpers | Zomocook',
    description:
      'Apply for verified hotel, restaurant and café jobs across India. Open roles for Chefs, Cooks, Waiters, Captains, Helpers and Managers.',
    eyebrow: 'HOSPITALITY CAREERS',
    headline: 'Hotel Jobs: Chefs, Waiters & Helpers',
    subheadline:
      'Explore verified hotel, restaurant, café and domestic cooking job opportunities across India with Zomocook.',
    serviceMode: 'jobs',
    ctaLabel: 'Apply / Register as Staff',
    ctaHref: '/join-as-chef',
    highlights: [
      'Jobs for Executive Chefs, CDPs, Commis, Waiters & Helpers',
      'Opportunities in top hotels, restaurants & households',
      'Zero hidden fees for staff registration',
      'Pan-India placement network (12,500+ staff placed)',
    ],
    faqs: [
      {
        q: 'How can I apply for hotel or chef jobs?',
        a: 'Click Apply / Register as Staff to submit your profile, experience and preferred city.',
      },
    ],
  },
  {
    slug: 'register-as-chef',
    title: 'Register as Chef or Hospitality Staff | Zomocook',
    description:
      'Create your chef or hospitality staff profile on Zomocook and get hired by verified hotels, restaurants and households.',
    eyebrow: 'JOIN OUR TALENT NETWORK',
    headline: 'Register as Chef or Hospitality Staff',
    subheadline:
      'Join thousands of verified chefs, home cooks, waiters and kitchen helpers finding great workplaces through Zomocook.',
    serviceMode: 'jobs',
    ctaLabel: 'Complete Staff Registration',
    ctaHref: '/join-as-chef',
    highlights: [
      'Fast online profile registration',
      'Direct job opportunities in your preferred city',
      'Support for domestic and commercial roles',
      'Placement guidance from the Zomocook team',
    ],
    faqs: [
      {
        q: 'Which documents are helpful during registration?',
        a: 'Keep your basic ID proof and work experience details handy while registering.',
      },
    ],
  },
  {
    slug: 'top-chefs-list',
    title: 'Top Chefs & Hospitality Staff Directory | Zomocook',
    description:
      'Browse verified chefs, home cooks, waiters and managers on Zomocook. Filter by role, state, city, salary and experience.',
    eyebrow: 'EXPLORE TOP TALENT',
    headline: 'Top Chefs & Hospitality Staff List',
    subheadline:
      'Browse verified chef and hospitality staff profiles, compare salaries and experience, and shortlist the best talent.',
    serviceMode: 'commercial',
    ctaLabel: 'Browse Top Chefs Directory',
    ctaHref: '/top-chefs',
    highlights: [
      'Filter by role, state, city, experience & salary',
      'Shortlist, compare & download profile resumes',
      'Direct enquiry for every listed professional',
      'Verified profiles across India',
    ],
    faqs: [
      {
        q: 'Can I compare multiple chef profiles?',
        a: 'Yes, on our Top Chefs directory you can shortlist, compare up to 3 profiles side-by-side, and download resumes.',
      },
    ],
  },

  // App Download
  {
    slug: 'download-zomocook-app',
    title: 'Download Zomocook App | Hire Cooks & Hospitality Staff',
    description:
      'Download the Zomocook mobile app on Android to post jobs, shortlist verified cooks and chefs, schedule OTP trials and manage hiring on the go.',
    eyebrow: 'ZOMOCOOK MOBILE APP',
    headline: 'Download the Zomocook App',
    subheadline:
      'Post job requirements, browse verified cook & chef profiles, schedule OTP-verified trials and manage hiring directly from your phone.',
    serviceMode: 'app',
    ctaLabel: 'Download on Google Play',
    ctaHref: 'https://play.google.com/store/apps/details?id=com.zomocook.app',
    highlights: [
      'Post domestic or commercial staff requirements in minutes',
      'Browse & shortlist verified candidate profiles',
      'Schedule cook trials with OTP verification',
      'Manage offers, agreements & replacements in one place',
    ],
    faqs: [
      {
        q: 'Is the Zomocook app free to download?',
        a: 'Yes, downloading the Zomocook app from Google Play is completely free.',
      },
    ],
  },
];

export const SEO_PAGES_MAP: Record<string, SeoPageEntry> = Object.fromEntries(
  RAW_PAGES.map((p) => [p.slug.toLowerCase(), p])
);

export function getSeoPageBySlug(slugPath: string): SeoPageEntry | null {
  const normalized = slugPath.replace(/^\/+|\/+$/g, '').toLowerCase();
  return SEO_PAGES_MAP[normalized] || null;
}
