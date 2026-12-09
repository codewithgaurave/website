import React from 'react';

export default function Partners() {
  const partners = [
    {
      id: 1,
      name: "Swiggy",
      logo: "/partners/swiggy-wordmark.svg",
      imgClass: "max-h-12 w-auto object-contain",
    },
    {
      id: 2,
      name: "Zomato",
      logo: "/partners/zomato.svg",
      imgClass: "max-h-9 w-auto object-contain",
    },
    {
      id: 3,
      name: "Zorko",
      logo: "/partners/zorko.png",
      imgClass: "max-h-16 w-auto object-contain",
    },
    {
      id: 4,
      name: "Barbeque Nation",
      logo: "/partners/barbeque-nation.svg",
      imgClass: "max-h-14 w-auto object-contain",
    },
    {
      id: 5,
      name: "Chai Sutta Bar",
      logo: "/partners/chai-sutta-bar.png",
      imgClass: "max-h-16 w-auto object-contain brightness-0",
    },
    {
      id: 6,
      name: "Bikanervala",
      logo: "/partners/bikanervala.png",
      imgClass: "max-h-16 w-auto object-contain",
    },
  ];

  return (
    <section className="pt-12 pb-8 bg-white relative overflow-hidden">
      {/* Very faint background accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[200px] bg-slate-100/50 blur-[80px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-slate-900 tracking-tight mb-6">
            Supporting Partners
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium mb-8 max-w-2xl mx-auto">
            Trusted by leading hospitality brands, restaurants and food businesses across India.
          </p>
          <div className="w-24 h-1.5 rounded-full mx-auto bg-gradient-to-r from-[#024a9d] to-[#d62423]"></div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white border border-slate-100 rounded-2xl h-28 sm:h-32 flex items-center justify-center p-4 shadow-[0_4px_15px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_30px_-5px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                className={`${partner.imgClass} transition-transform duration-500 group-hover:scale-105`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
