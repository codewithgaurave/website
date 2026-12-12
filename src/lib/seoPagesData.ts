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

function makeHomeCookCityPage(slug: string, city: string): SeoPageEntry {
  return {
    slug,
    title: `Home Cook in ${city} | Hire Verified Domestic Cook | Zomocook`,
    description: `Hire a verified home cook in ${city} with Zomocook. Trained domestic cooks for 10-hour daily shifts or 24-hour live-in household cooking.`,
    eyebrow: `HOME COOK HIRING · ${city.toUpperCase()}`,
    headline: `Hire a Verified Home Cook in ${city}`,
    subheadline: `Looking for a reliable home cook in ${city}? Zomocook connects families with background-verified Indian and multi-cuisine cooks.`,
    city,
    serviceMode: 'homecook',
    ctaLabel: `Hire Home Cook in ${city}`,
    highlights: [
      `Verified home cooks available in ${city}`,
      'North Indian, South Indian & multi-cuisine home meals',
      '10-hour daily shift & 24-hour live-in options',
      'OTP-verified trials & replacement support',
    ],
    faqs: [
      {
        q: `How do I hire a home cook in ${city}?`,
        a: `Click Hire Home Cook in ${city} and share your meal timings, family size and shift preference. Our team shortlists matching profiles within 24–48 hours.`,
      },
    ],
  };
}

function makeCookMaidPage(slug: string, city: string): SeoPageEntry {
  return {
    slug,
    title: `Cook Maid in ${city} | Verified Domestic Cook & Helper | Zomocook`,
    description: `Hire a verified cook maid in ${city} for daily home cooking and kitchen upkeep. Flexible 10-hour and 24-hour live-in options via Zomocook.`,
    eyebrow: `COOK MAID SERVICE · ${city.toUpperCase()}`,
    headline: `Verified Cook Maid in ${city}`,
    subheadline: `Find trusted cook maids in ${city} for everyday home-style meals, hygienic kitchen prep and full-time household support.`,
    city,
    serviceMode: 'homecook',
    ctaLabel: `Hire Cook Maid in ${city}`,
    highlights: [
      `Background-checked cook maids in ${city}`,
      'Daily home cooking + kitchen cleanliness',
      '10-hour & 24-hour live-in availability',
      'Dedicated support & replacement assurance',
    ],
    faqs: [
      {
        q: `Are cook maids in ${city} background verified?`,
        a: 'Yes, Zomocook verifies ID and experience before scheduling household trials.',
      },
    ],
  };
}

function makeHireRestaurantChefPage(slug: string, city: string): SeoPageEntry {
  return {
    slug,
    title: `Hire Chef for Restaurant in ${city} | Zomocook`,
    description: `Recruit verified Executive Chefs, Sous Chefs, CDP, Indian, Chinese & Tandoor chefs for restaurants and cafés in ${city}.`,
    eyebrow: `COMMERCIAL STAFFING · ${city.toUpperCase()}`,
    headline: `Hire Chef for Restaurant in ${city}`,
    subheadline: `Build a skilled culinary team for your restaurant, café, hotel or cloud kitchen in ${city} with Zomocook's verified talent pool.`,
    city,
    serviceMode: 'commercial',
    ctaLabel: `Hire Restaurant Chef in ${city}`,
    highlights: [
      `Verified kitchen & chef talent in ${city}`,
      'Indian, Chinese, Tandoor, Continental & Bakery chefs',
      'Shortlisting targeted within 24–48 hours',
      'Self-Hiring & Dedicated HR support models',
    ],
    faqs: [
      {
        q: `Can I hire multiple kitchen staff for a restaurant in ${city}?`,
        a: 'Yes, you can hire individual specialist chefs or a complete kitchen team for your restaurant.',
      },
    ],
  };
}

function makeChefsCooksLocationPage(slug: string, location: string): SeoPageEntry {
  return {
    slug,
    title: `Cook & Chef Services in ${location} | Zomocook`,
    description: `Hire verified home cooks, restaurant chefs, waiters and kitchen staff in ${location} with Zomocook.`,
    eyebrow: `CHEF & COOK SERVICES · ${location.toUpperCase()}`,
    headline: `Cook & Chef Services in ${location}`,
    subheadline: `Trusted staffing for households, hotels, restaurants and events in ${location}. Choose domestic cooks, commercial teams, or party chefs.`,
    city: location,
    serviceMode: 'selector',
    ctaLabel: `Book Staff in ${location}`,
    highlights: [
      `Home cooks & commercial chefs in ${location}`,
      'Daily backup cooks & event chefs on demand',
      'Background-verified profiles with trial options',
      'Dedicated HR coordination across India',
    ],
    faqs: [
      {
        q: `What types of cooks and chefs are available in ${location}?`,
        a: `Zomocook provides domestic home cooks, restaurant chefs, waiters, helpers and party chefs in ${location}.`,
      },
    ],
  };
}

function makeCommercialRolePage(
  slug: string,
  headline: string,
  desc: string,
  eyebrow = 'COMMERCIAL HOSPITALITY STAFFING'
): SeoPageEntry {
  return {
    slug,
    title: `${headline} | Zomocook`,
    description: desc,
    eyebrow,
    headline,
    subheadline: desc,
    serviceMode: 'commercial',
    ctaLabel: 'Hire Staff Now',
    highlights: [
      'Pre-screened & experienced hospitality professionals',
      'Fast shortlisting targeted within 24–48 hours',
      'Pan-India recruitment for hotels, restaurants & canteens',
      'Replacement support as per selected package',
    ],
    faqs: [
      {
        q: 'How does Zomocook verify commercial hospitality staff?',
        a: 'We screen work experience, culinary/service skills and basic ID details before shortlisting candidates for your property.',
      },
    ],
  };
}

function makeDomesticRolePage(
  slug: string,
  headline: string,
  desc: string,
  mode: SeoServiceMode = 'homecook'
): SeoPageEntry {
  return {
    slug,
    title: `${headline} | Zomocook`,
    description: desc,
    eyebrow: mode === 'daily' ? 'DAILY & URGENT COOKING' : 'DOMESTIC COOK HIRING',
    headline,
    subheadline: desc,
    serviceMode: mode,
    ctaLabel: mode === 'daily' ? 'Book Daily Cook' : 'Hire Home Cook',
    highlights: [
      'Verified & background-checked household cooks',
      'Flexible shift timings: part-time, 10-hr & 24-hr live-in',
      'OTP-verified trials before permanent hiring',
      'Leave backup & replacement support',
    ],
    faqs: [
      {
        q: 'Can I choose veg or non-veg cooking preferences?',
        a: 'Yes, you can specify Veg, Non-Veg, Jain or custom dietary requirements while submitting your request.',
      },
    ],
  };
}

const BATCH_2_PAGES: SeoPageEntry[] = [
  makeDomesticRolePage(
    'hire-home-cook-near-me',
    'Hire Home Cook Near Me',
    'Find background-verified home cooks near your location for daily Indian and multi-cuisine household meals.'
  ),
  makeHomeCookCityPage('cook-in-pune', 'Pune'),
  makeHomeCookCityPage('cook-in-ahmedabad', 'Ahmedabad'),
  makeHomeCookCityPage('cook-in-jaipur', 'Jaipur'),
  makeHomeCookCityPage('cook-in-gurgaon', 'Gurgaon'),
  makeHomeCookCityPage('cook-in-chandigarh', 'Chandigarh'),
  makeHomeCookCityPage('cook-in-indore', 'Indore'),
  makeHomeCookCityPage('cook-in-patna', 'Patna'),
  makeHomeCookCityPage('cook-in-bareilly', 'Bareilly'),
  makeHomeCookCityPage('cook-in-meerut', 'Meerut'),
  makeHomeCookCityPage('cook-in-mathura', 'Mathura'),
  makeHomeCookCityPage('cook-in-dehradun', 'Dehradun'),
  makeHomeCookCityPage('cook-in-ranchi', 'Ranchi'),
  makeHomeCookCityPage('cook-in-surat', 'Surat'),
  makeHomeCookCityPage('cook-in-nagpur', 'Nagpur'),
  makeHomeCookCityPage('home-cook-in-pune', 'Pune'),

  makeDomesticRolePage(
    'part-time-cook-in-lucknow',
    'Part-Time Cook in Lucknow',
    'Hire a verified part-time home cook in Lucknow for morning or evening meals tailored to your family schedule.'
  ),
  makeDomesticRolePage(
    'full-time-cook-in-lucknow',
    'Full-Time Cook in Lucknow',
    'Hire a verified full-time 10-hour or 12-hour home cook in Lucknow for complete daily family meal preparation.'
  ),
  makeDomesticRolePage(
    'live-in-cook-in-lucknow',
    'Live-In Cook in Lucknow',
    'Hire a trusted 24-hour live-in domestic cook in Lucknow for round-the-clock household cooking support.'
  ),

  makeCookMaidPage('cook-maid-in-lucknow', 'Lucknow'),
  makeCookMaidPage('cook-maid-in-delhi', 'Delhi'),
  makeCookMaidPage('cook-maid-in-noida', 'Noida'),
  makeCookMaidPage('cook-maid-in-gurgaon', 'Gurgaon'),
  makeCookMaidPage('cook-maid-in-mumbai', 'Mumbai'),
  makeCookMaidPage('cook-maid-in-bengaluru', 'Bengaluru'),

  makePrivateChefPage('private-chef-in-mumbai', 'Mumbai'),
  makePrivateChefPage('private-chef-in-pune', 'Pune'),
  makePrivateChefPage('private-chef-in-noida', 'Noida'),
  makePrivateChefPage('private-chef-in-gurgaon', 'Gurgaon'),
  makePrivateChefPage('private-chef-in-chandigarh', 'Chandigarh'),

  makeHireRestaurantChefPage('hire-chef-for-restaurant-in-delhi', 'Delhi'),
  makeHireRestaurantChefPage('hire-chef-for-restaurant-in-noida', 'Noida'),
  makeHireRestaurantChefPage('hire-chef-for-restaurant-in-gurgaon', 'Gurgaon'),
  makeHireRestaurantChefPage('hire-chef-for-restaurant-in-mumbai', 'Mumbai'),

  makeCommercialRolePage(
    'hotel-staff-hiring-in-lucknow',
    'Hotel Staff Hiring in Lucknow',
    'Hire verified chefs, captains, stewards, waiters, managers and housekeeping staff for hotels in Lucknow.',
    'HOTEL STAFFING · LUCKNOW'
  ),
  makeCommercialRolePage(
    'restaurant-staff-hiring-in-lucknow',
    'Restaurant Staff Hiring in Lucknow',
    'Recruit complete kitchen and dining staff for restaurants and cafés in Lucknow with Zomocook.',
    'RESTAURANT STAFFING · LUCKNOW'
  ),
  makeCommercialRolePage(
    'kitchen-helper-in-lucknow',
    'Kitchen Helper in Lucknow',
    'Hire reliable kitchen helpers, dishwashers and prep assistants for restaurants, hotels and cloud kitchens in Lucknow.',
    'KITCHEN SUPPORT · LUCKNOW'
  ),
  makeCommercialRolePage(
    'waiter-staffing-in-lucknow',
    'Waiter Staffing in Lucknow',
    'Hire trained waiters, stewards and F&B service staff for restaurants, hotels and banquets in Lucknow.',
    'SERVICE STAFFING · LUCKNOW'
  ),
  makeCommercialRolePage(
    'chef-consultancy-in-lucknow',
    'Chef Consultancy in Lucknow',
    'Expert culinary and chef consultancy in Lucknow for menu planning, recipe standardization and kitchen team setup.',
    'CULINARY CONSULTANCY · LUCKNOW'
  ),
  makeCommercialRolePage(
    'restaurant-setup-consultant-lucknow',
    'Restaurant Setup Consultant in Lucknow',
    'Launch your restaurant or café in Lucknow with end-to-end kitchen planning, menu design and staffing support.',
    'RESTAURANT SETUP · LUCKNOW'
  ),
  makeCommercialRolePage(
    'cloud-kitchen-setup-consultant',
    'Cloud Kitchen Setup Consultant',
    'Start and scale a profitable cloud kitchen with Zomocook consulting: kitchen layout, menu engineering and chef hiring.',
    'CLOUD KITCHEN CONSULTANCY'
  ),
  makeCommercialRolePage(
    'restaurant-menu-planning-costing',
    'Menu Planning & Costing Services',
    'Optimize food costs, standardize recipes and design high-margin restaurant menus with Zomocook culinary consultants.',
    'MENU PLANNING & COSTING'
  ),

  makeCommercialRolePage(
    'hire-chinese-chef-in-lucknow',
    'Hire Chinese Chef in Lucknow',
    'Hire experienced Chinese & Indo-Chinese chefs in Lucknow for restaurants, cafés, QSRs and cloud kitchens.',
    'SPECIALIST CHEF · LUCKNOW'
  ),
  makeCommercialRolePage(
    'hire-tandoor-chef-in-lucknow',
    'Hire Tandoor Chef in Lucknow',
    'Recruit skilled Tandoor chefs in Lucknow for North Indian restaurants, hotels and banquet kitchens.',
    'SPECIALIST CHEF · LUCKNOW'
  ),
  makeCommercialRolePage(
    'hire-biryani-chef-in-lucknow',
    'Hire Biryani Chef in Lucknow',
    'Hire authentic Biryani & Mughlai chefs in Lucknow for restaurants, cloud kitchens and catering businesses.',
    'SPECIALIST CHEF · LUCKNOW'
  ),
  makeCommercialRolePage(
    'hire-south-indian-chef-in-lucknow',
    'Hire South Indian Chef in Lucknow',
    'Recruit experienced South Indian & Dosa chefs in Lucknow for restaurants, food courts and hotels.',
    'SPECIALIST CHEF · LUCKNOW'
  ),
  makeCommercialRolePage(
    'hire-continental-chef-in-lucknow',
    'Hire Continental Chef in Lucknow',
    'Hire trained Continental, Italian & café chefs in Lucknow for fine-dining restaurants and boutique hotels.',
    'SPECIALIST CHEF · LUCKNOW'
  ),

  makePartyChefPage('hire-chef-for-wedding-in-lucknow', 'Hire Chef for Wedding in Lucknow'),
  makePartyChefPage('hire-chef-for-party-in-lucknow', 'Hire Chef for Party in Lucknow'),
  makePartyChefPage('one-day-cook-for-party', 'One Day Cook for Party'),
  makePartyChefPage('cook-for-wedding-event', 'Cook for Wedding Event'),

  makeChefsCooksLocationPage('hire-chefs-cooks-delhi', 'Delhi'),
  makeChefsCooksLocationPage('hire-chefs-cooks-noida', 'Noida'),
  makeChefsCooksLocationPage('hire-chefs-cooks-mumbai', 'Mumbai'),
  makeChefsCooksLocationPage('hire-chefs-cooks-kolkata', 'Kolkata'),
  makeChefsCooksLocationPage('hire-chefs-cooks-bengaluru', 'Bengaluru'),
  makeChefsCooksLocationPage('hire-chefs-cooks-chennai', 'Chennai'),
  makeChefsCooksLocationPage('hire-chefs-cooks-odisha', 'Odisha'),
  makeChefsCooksLocationPage('hire-chefs-cooks-bhopal', 'Bhopal'),
  makeChefsCooksLocationPage('hire-chefs-cooks-pune', 'Pune'),
  makeChefsCooksLocationPage('hire-chefs-cooks-rajasthan', 'Rajasthan'),
  makeChefsCooksLocationPage('hire-chefs-cooks-jaipur', 'Jaipur'),
  makeChefsCooksLocationPage('hire-chefs-cooks-varanasi', 'Varanasi'),
  makeChefsCooksLocationPage('hire-chefs-cooks-gurugram', 'Gurugram'),
  makeChefsCooksLocationPage('hire-chefs-cooks-punjab', 'Punjab'),
  makeChefsCooksLocationPage('hire-chefs-cooks-ghaziabad', 'Ghaziabad'),
  makeChefsCooksLocationPage('hire-chefs-cooks-hyderabad', 'Hyderabad'),
  makeChefsCooksLocationPage('hire-chefs-cooks-ahmedabad', 'Ahmedabad'),
  makeChefsCooksLocationPage('hire-chefs-cooks-chandigarh', 'Chandigarh'),
  makeChefsCooksLocationPage('hire-chefs-cooks-indore', 'Indore'),
  makeChefsCooksLocationPage('hire-chefs-cooks-meerut', 'Meerut'),
  makeChefsCooksLocationPage('hire-chefs-cooks-agra', 'Agra'),
  makeChefsCooksLocationPage('hire-chefs-cooks-amritsar', 'Amritsar'),
  makeChefsCooksLocationPage('hire-chefs-cooks-patna', 'Patna'),
  makeChefsCooksLocationPage('hire-chefs-cooks-ludhiana', 'Ludhiana'),
  makeChefsCooksLocationPage('hire-chefs-cooks-kanpur', 'Kanpur'),
  makeChefsCooksLocationPage('hire-chefs-cooks-prayagraj', 'Prayagraj'),
  makeChefsCooksLocationPage('hire-chefs-cooks-nashik', 'Nashik'),
  makeChefsCooksLocationPage('hire-chefs-cooks-ayodhya', 'Ayodhya'),
  makeChefsCooksLocationPage('hire-chefs-cooks-bareilly', 'Bareilly'),
  makeChefsCooksLocationPage('hire-chefs-cooks-tripura', 'Tripura'),
  makeChefsCooksLocationPage('hire-chefs-cooks-gorakhpur', 'Gorakhpur'),
  makeChefsCooksLocationPage('hire-chefs-cooks-bikaner', 'Bikaner'),
  makeChefsCooksLocationPage('hire-chefs-cooks-assam', 'Assam'),
  makeChefsCooksLocationPage('hire-chefs-cooks-himachal-pradesh', 'Himachal Pradesh'),
  makeChefsCooksLocationPage('hire-chefs-cooks-bihar', 'Bihar'),
  makeChefsCooksLocationPage('hire-chefs-cooks-karnataka', 'Karnataka'),

  makeCommercialRolePage(
    'hire-chef-for-new-restaurant-opening',
    'Hire a Chef for a New Restaurant Opening',
    'Launch your new restaurant with an experienced pre-opening chef and complete kitchen team from Zomocook.'
  ),
  makeCommercialRolePage(
    'hire-chef-for-running-restaurant',
    'Hire a Chef for a Running Restaurant',
    'Replace or expand your existing restaurant kitchen staff quickly with verified chefs from Zomocook.'
  ),
  makeCommercialRolePage(
    'hire-executive-chef',
    'Hire an Executive Chef',
    'Recruit seasoned Executive Chefs to lead hotel kitchens, menu innovation, food costing and multi-section culinary teams.'
  ),
  makeCommercialRolePage(
    'hire-cdp-dcdp-chefs',
    'Hire CDP and DCDP Chefs',
    'Hire experienced Chef de Partie (CDP) and Demi Chef de Partie (DCDP) professionals for high-volume kitchens.'
  ),
  makeCommercialRolePage(
    'hire-commis-chefs-hotel-restaurant',
    'Hire Commis Chefs for Hotels and Restaurants',
    'Recruit trained Commis 1, Commis 2 and Commis 3 cooks for hotels, restaurants, cafés and cloud kitchens.'
  ),
  makeCommercialRolePage(
    'hire-waiters-hotel-restaurant',
    'Hire Waiters for Hotels and Restaurants',
    'Hire well-groomed waiters and stewards for dine-in restaurants, cafés, banquets and hotels.'
  ),
  makeCommercialRolePage(
    'hire-restaurant-manager',
    'Hire a Restaurant Manager',
    'Recruit experienced Restaurant Managers to oversee floor operations, guest satisfaction, billing and staff discipline.'
  ),
  makeCommercialRolePage(
    'hire-hotel-housekeeping-staff',
    'Hire Hotel Housekeeping Staff',
    'Hire reliable housekeeping supervisors, room attendants and cleaning staff for hotels and resorts.'
  ),
  makeCommercialRolePage(
    'hire-female-captain-hotel',
    'Hire a Female Captain for Hotels',
    'Recruit professional female F&B captains for fine-dining restaurants, lounges and hotels.'
  ),
  makeCommercialRolePage(
    'hire-female-waiters-hotel',
    'Hire Female Waiters for Hotels',
    'Hire trained female hospitality service staff and stewards for hotels, cafés and events.'
  ),
  makeCommercialRolePage(
    'hire-female-restaurant-manager',
    'Hire a Female Restaurant Manager',
    'Recruit experienced female restaurant managers for cafés, fine-dining outlets and hospitality brands.'
  ),
  makeCommercialRolePage(
    'hire-all-rounder-cook-canteen',
    'Hire an All-Rounder Cook for Canteens',
    'Hire experienced all-rounder cooks for office canteens, factory messes and institutional kitchens.'
  ),
  makeCommercialRolePage(
    'hire-cook-hostel-pg',
    'Hire a Cook for Hostels and PGs',
    'Hire reliable bulk-cooking specialists for student hostels, PGs and co-living spaces across India.'
  ),
  makeCommercialRolePage(
    'hire-professional-chef-canteen',
    'Hire a Professional Chef for Canteens',
    'Recruit professional canteen chefs capable of managing hygienic bulk meals and daily menu rotation.'
  ),
  makeCommercialRolePage(
    'hire-corporate-canteen-staff-team',
    'Hire a Corporate Canteen Staff Team',
    'Build a complete corporate cafeteria team including chefs, assistant cooks, servers and kitchen helpers.'
  ),

  makeDomesticRolePage(
    'hire-male-cook-12-24-hour-service',
    'Hire a Male Cook for 12- or 24-Hour Service',
    'Hire verified male domestic cooks for 12-hour daily shifts or 24-hour live-in household cooking.'
  ),
  makeDomesticRolePage(
    'hire-female-cook-12-24-hour-service',
    'Hire a Female Cook for 12- or 24-Hour Service',
    'Hire verified female domestic cooks for 12-hour daily shifts or 24-hour live-in household cooking.'
  ),
  makeDomesticRolePage(
    'hire-professional-chef-for-home',
    'Hire a Professional Chef for Home',
    'Hire a trained professional personal chef for daily multi-cuisine home dining and family meal prep.'
  ),
  makeDomesticRolePage(
    'hire-daily-basis-cook',
    'Hire a Cook for Daily Basis',
    'Book a verified daily-basis cook for urgent short-term needs when your regular cook is unavailable.',
    'daily'
  ),

  makePartyChefPage('chef-for-cultural-events', 'Book a Chef for Cultural Events'),
  makePartyChefPage('waiters-for-occasions', 'Book Waiters for Occasions'),
  makePartyChefPage('chef-for-family-get-together', 'Book a Chef for a Family Get-Together'),
  makePartyChefPage('chef-for-marriage-anniversary', 'Book a Chef for a Marriage Anniversary'),

  makeCommercialRolePage(
    'hire-north-indian-chef',
    'Hire a North Indian Chef',
    'Hire skilled North Indian curry, gravy and homestyle chefs for restaurants, hotels and catering.'
  ),
  makeCommercialRolePage(
    'hire-chinese-chef',
    'Hire a Chinese Chef',
    'Hire experienced Chinese & Indo-Chinese wok chefs for restaurants, cafés and cloud kitchens.'
  ),
  makeCommercialRolePage(
    'hire-tandoor-chef',
    'Hire a Tandoor Chef',
    'Recruit expert Tandoor chefs for naan, kebabs, tikka and clay-oven specialties.'
  ),
  makeCommercialRolePage(
    'hire-continental-chef',
    'Hire a Continental Chef',
    'Hire trained Continental, Italian and European cuisine chefs for hotels, cafés and bistros.'
  ),
  makeCommercialRolePage(
    'hire-south-indian-chef',
    'Hire a South Indian Chef',
    'Recruit authentic South Indian dosa, idli and regional specialty chefs for commercial kitchens.'
  ),
  makeCommercialRolePage(
    'hire-kitchen-team-for-hotel',
    'Hire a Complete Kitchen Team for a Hotel',
    'Hire a coordinated hotel culinary team—Executive Chef, Sous Chef, CDPs, Commis and Kitchen Helpers.'
  ),
  makeCommercialRolePage(
    'hotel-cafe-restaurant-staff',
    'Hire Verified Hotel, Café & Restaurant Staff',
    'Hire background-verified chefs, cooks, baristas, captains, waiters, stewards, and kitchen helpers for hotels, cafés, and restaurants across India.'
  ),
  makeDomesticRolePage(
    'hire-cook-agreement-basis',
    'Hire a Cook on an Agreement Basis',
    'Hire verified cooks with digital service agreements, clear terms and replacement support.'
  ),
  makeCommercialRolePage(
    'hotel-chef-waiter-staffing',
    'Hotel Chef and Waiter Staffing Provider',
    'Trusted staffing provider for hotel chefs, captains, waiters, stewards and kitchen teams across India.'
  ),
  makeDomesticRolePage(
    'hire-cook-one-year-contract',
    'Hire a Cook on a One-Year Contract',
    'Choose Zomocook 12-month hiring packages with long-term replacement support and dedicated assistance.'
  ),
  makeDomesticRolePage(
    'hire-cook-on-rent-india',
    'Hire a Cook on Rent in India',
    'Flexible short-term and permanent cook hiring services across major Indian cities.'
  ),
  makePartyChefPage('hire-catering-event-staff', 'Hire Staff for Catering and Events'),
  makeCommercialRolePage(
    'restaurant-cook-recruitment-service',
    'Restaurant Cook Recruitment Service',
    'Fast, reliable recruitment of trained restaurant cooks, commis and specialist chefs across India.'
  ),
  makeCommercialRolePage(
    'chinese-cook-recruitment-service',
    'Chinese Cook Recruitment Service',
    'Dedicated recruitment for Chinese and Pan-Asian kitchen cooks for restaurants and QSRs.'
  ),
  makeCommercialRolePage(
    'nepali-chinese-chef-hiring',
    'Nepali Chinese Chef Hiring',
    'Hire experienced Nepali Chinese chefs skilled in momos, noodles, starters and wok cooking.'
  ),
  makeCommercialRolePage(
    'fast-food-cook-recruitment-service',
    'Fast Food Cook Recruitment Service',
    'Recruit fast food, burger, pizza, sandwich and QSR cooks for cafés and food courts.'
  ),
  // Core 16 Cook-in-City pages (upgraded to unified SeoLandingView editorial design)
  makeHomeCookCityPage('cook-in-lucknow', 'Lucknow'),
  makeHomeCookCityPage('cook-in-delhi', 'Delhi'),
  makeHomeCookCityPage('cook-in-noida', 'Noida'),
  makeHomeCookCityPage('cook-in-ghaziabad', 'Ghaziabad'),
  makeHomeCookCityPage('cook-in-mumbai', 'Mumbai'),
  makeHomeCookCityPage('cook-in-hyderabad', 'Hyderabad'),
  makeHomeCookCityPage('cook-in-kolkata', 'Kolkata'),
  makeHomeCookCityPage('cook-in-kanpur', 'Kanpur'),
  makeHomeCookCityPage('cook-in-agra', 'Agra'),
  makeHomeCookCityPage('cook-in-ayodhya', 'Ayodhya'),
  makeHomeCookCityPage('cook-in-bengaluru', 'Bengaluru'),
  makeHomeCookCityPage('cook-in-ludhiana', 'Ludhiana'),
  makeHomeCookCityPage('cook-in-bhopal', 'Bhopal'),
  makeHomeCookCityPage('cook-in-gorakhpur', 'Gorakhpur'),
  makeHomeCookCityPage('cook-in-prayagraj', 'Prayagraj'),
  makeHomeCookCityPage('cook-in-varanasi', 'Varanasi'),
  // Navbar Services pages (53 routes upgraded to unified SeoLandingView)
  makeNavbarServicePage("apply-for-fssai", "Hassle-Free FSSAI Registration & Licensing", "commercial"),
  makeNavbarServicePage("book-chef-on-birthday-party", "Private Chef for Birthday & Family Parties", "party"),
  makeNavbarServicePage("book-chef-on-cultural-events", "Private Chef for Your Cultural Events", "party"),
  makeNavbarServicePage("book-chef-on-family-get-together", "Private Chef for Your Family Get-Together", "party"),
  makeNavbarServicePage("book-chef-on-kitty-party", "Private Chef for Your Kitty Party", "party"),
  makeNavbarServicePage("book-chef-on-marriage-anniversary", "Private Chef for Your Anniversary", "party"),
  makeNavbarServicePage("book-waiter-on-occasion", "Professional Waiters for Your Special Occasion", "party"),
  makeNavbarServicePage("chef-for-anniversary-party", "Find A Perfect Chef for Anniversary Party", "party"),
  makeNavbarServicePage("chef-for-bachelor-party", "Find A Perfect Chef for Bachelor Party", "party"),
  makeNavbarServicePage("chef-for-birthday-party", "Find A Perfect Chef for Birthday Party", "party"),
  makeNavbarServicePage("chef-for-corporate-event", "Find A Perfect Chef for Corporate Event", "party"),
  makeNavbarServicePage("chef-for-house-party", "Find A Perfect Chef for House Party", "party"),
  makeNavbarServicePage("chef-for-kids-party", "Find A Perfect Chef for Kids Party", "party"),
  makeNavbarServicePage("chef-for-kitty-party", "Find A Perfect Chef for Kitty Party", "party"),
  makeNavbarServicePage("chef-for-wedding-functions", "Find A Perfect Chef for Wedding Functions", "party"),
  makeNavbarServicePage("chinese-cook-service", "Professional Chinese Cook Placement Services", "commercial"),
  makeNavbarServicePage("cook-for-1-years-contract", "Hire Professional Cooks on a 1-Year Contract", "commercial"),
  makeNavbarServicePage("digital-support", "Comprehensive Digital Support for Hospitality", "commercial"),
  makeNavbarServicePage("fast-food-cook-service", "Hire Expert Fast Food Cooks for Your Outlet", "commercial"),
  makeNavbarServicePage("hire-all-rounder-cook-for-canteen", "Hire All Rounder cook for canteen", "commercial"),
  makeNavbarServicePage("hire-cdp-dcdp", "Hire CDP/DCDP", "commercial"),
  makeNavbarServicePage("hire-chef-for-new-opening", "Hire Verified Hospitality Staff Across India", "commercial"),
  makeNavbarServicePage("hire-chef-for-running-outlet", "Hire Chef For Running Outlet", "commercial"),
  makeNavbarServicePage("hire-chinese-chef", "Hire Verified Chinese Chefs Across India", "commercial"),
  makeNavbarServicePage("hire-commi's-staff-for-hotel-restaurant", "Hire Commi's Staff for Hotel/Restaurant", "commercial"),
  makeNavbarServicePage("hire-continental-chef", "Hire Verified Continental Chefs Across India", "commercial"),
  makeNavbarServicePage("hire-cook-for-catering-events-service", "Hire Expert Cooks for Catering & Events", "daily"),
  makeNavbarServicePage("hire-cook-for-daily-basis", "Hire Cook & Chef for Daily Basis / Events", "daily"),
  makeNavbarServicePage("hire-cook-on-agreement-basis", "Hire Professional Cooks on Agreement Basis", "commercial"),
  makeNavbarServicePage("hire-executive-chef", "Hire Executive Chef", "commercial"),
  makeNavbarServicePage("hire-female-captain-for-hotel", "Hire Female Captain For Hotel", "commercial"),
  makeNavbarServicePage("hire-female-cook-for-12-24-hours", "Hire Female Cook For 12/24 Hours", "homecook"),
  makeNavbarServicePage("hire-female-cook-for-hostel-pg", "Hire Female Cook For Hostel/PG", "commercial"),
  makeNavbarServicePage("hire-female-restaurant-manager", "Hire Female Restaurant Manager", "commercial"),
  makeNavbarServicePage("hire-female-waiter-for-hotel", "Hire Female Waiter For Hotel", "commercial"),
  makeNavbarServicePage("hire-housekeeping-for-hotel", "Hire Housekeeping For Hotel", "commercial"),
  makeNavbarServicePage("hire-kitchen-team-for-hotel", "Hire an Expert Kitchen Team For Your Hotel", "commercial"),
  makeNavbarServicePage("hire-male-cook-for-12-24-hours", "Hire a Trusted Home Cook for Your Family", "homecook"),
  makeNavbarServicePage("hire-north-indian-chef", "Hire Verified Hospitality Staff Across India", "commercial"),
  makeNavbarServicePage("hire-professional-chef-for-canteen", "Hire Professional Chef For Canteen", "commercial"),
  makeNavbarServicePage("hire-professional-chef-for-home", "Hire Verified Professional Chef For Home", "homecook"),
  makeNavbarServicePage("hire-restaurant-manager", "Hire Restaurant Manager", "commercial"),
  makeNavbarServicePage("hire-south-indian-chef", "Hire Verified South Indian Chefs Across India", "commercial"),
  makeNavbarServicePage("hire-tandoor-chef", "Hire Verified Tandoor Chefs Across India", "commercial"),
  makeNavbarServicePage("hire-team-for-corporate-canteen", "Hire Team For Corporate Canteen", "commercial"),
  makeNavbarServicePage("hire-waiter-for-hotel-restaurant", "Hire Waiter For Hotel/Restaurant", "commercial"),
  makeNavbarServicePage("hotel-chefs-waiter-provider", "Hire Verified Commercial Hotel & Restaurant Staff", "commercial"),
  makeNavbarServicePage("kitchen-setup", "End-to-End Commercial Kitchen Setup Services", "commercial"),
  makeNavbarServicePage("menu-designing", "Professional Menu Designing for Restaurants", "commercial"),
  makeNavbarServicePage("nepali-chinese-chef", "Hire Authentic Nepali & Chinese Chefs", "commercial"),
  makeNavbarServicePage("restaurant-cook-service", "Expert Restaurant Cook Placement Services", "commercial"),
  makeNavbarServicePage("swiggy-zomato-registration", "Swiggy & Zomato Onboarding for Restaurants", "commercial"),
  makeNavbarServicePage("top-cook-on-rent-in-india", "Hire Top Cooks on Rent Across India", "commercial"),
];

function makeNavbarServicePage(
  slug: string,
  headline: string,
  serviceMode: SeoServiceMode = 'commercial'
): SeoPageEntry {
  const eyebrowMap: Record<string, string> = {
    party: 'PRIVATE & EVENT CHEF SERVICE',
    daily: 'DAILY BASIS & EVENT STAFFING',
    homecook: 'VERIFIED DOMESTIC COOKING SERVICE',
    commercial: 'HOSPITALITY & COMMERCIAL STAFFING',
  };
  return {
    slug: `services/${slug}`,
    title: `${headline} | Zomocook`,
    description: `${headline} across India with Zomocook. Background-verified chefs, cooks and hospitality staff with fast 36-72 hour hiring and replacement support.`,
    eyebrow: eyebrowMap[serviceMode] || 'ZOMOCOOK HOSPITALITY SERVICE',
    headline,
    subheadline: `${headline} — Zomocook connects you with pre-screened, verified culinary professionals tailored to your exact kitchen, shift and budget requirements.`,
    serviceMode,
    ctaLabel: 'Hire Now',
    highlights: [
      '12,500+ verified chefs, cooks and hospitality staff placed',
      'PAN India hiring with 36–72 hour shortlisting',
      'Trade-tested candidates & OTP-verified trials',
      'Dedicated relationship manager & replacement guarantee',
    ],
    faqs: [
      {
        q: `How quickly can I book via Zomocook for ${headline}?`,
        a: 'Submit your requirement using Hire Now and our staffing team shares verified profiles within 24–72 hours across major Indian cities.',
      },
      {
        q: 'Are all cooks and chefs background-verified?',
        a: 'Yes, Zomocook verifies ID, address, and culinary experience before shortlisting any staff member.',
      },
    ],
  };
}


export const SEO_PAGES_MAP: Record<string, SeoPageEntry> = Object.fromEntries(
  [...RAW_PAGES, ...BATCH_2_PAGES].map((p) => [p.slug.toLowerCase(), p])
);

export function getSeoPageBySlug(slugPath: string): SeoPageEntry | null {
  const normalized = decodeURIComponent(slugPath).replace(/^\/+|\/+$/g, '').toLowerCase();
  return SEO_PAGES_MAP[normalized] || null;
}
