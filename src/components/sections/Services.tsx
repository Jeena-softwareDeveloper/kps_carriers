import { useEffect, useRef } from "react";

export const Services = () => {
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const revealElements = servicesRef.current?.querySelectorAll(".reveal");
    revealElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const services = [
    { icon: "🚛", title: "Full Truck Load (FTL)", text: "Dedicated vehicles for single-origin to single-destination loads. Maximum security and speed for bulk freight." },
    { icon: "📦", title: "Contract Logistics", text: "Long-term freight partnerships for businesses with regular shipping schedules across South India." },
    { icon: "🏭", title: "Industrial Freight", text: "Specialized transport for heavy machinery, raw materials, and large-scale manufacturing goods." },
    { icon: "🔄", title: "Returns & Reverse", text: "Efficient handling of business returns and equipment repositioning for corporate clients." }
  ];

  return (
    <section id="services" ref={servicesRef} className="section-navy py-16 lg:py-24 px-[8%] md:px-[5%] relative overflow-hidden bg-navy">
      {/* Decorative Layer */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-red/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      
      {/* <div className="section-tag text-center lg:text-left text-white/50">
        Our Solutions
      </div> */}
      {/* <h2 className="text-[clamp(1.8rem,5vw,2.5rem)] mb-[1rem] font-extrabold text-white text-center lg:text-left leading-tight">
        B2B Freight<br />Done Right.
      </h2>
      <p className="subtext-premium border-l-0 lg:border-l-4 border-brand-red pl-0 lg:pl-6 text-white/90 text-center lg:text-left mx-auto lg:mx-0">
        Dedicated South India operations for businesses that value reliability over everything else.
      </p> */}

      <div className="services-container relative mt-[3.5rem] -mx-[5%] px-[5%] overflow-hidden">
        <div className="services-grid flex flex-nowrap lg:grid lg:grid-cols-4 gap-[1.5rem] lg:gap-[2rem] overflow-x-auto no-scrollbar pb-8 reveal">
          {services.map((s, i) => (
            <div key={i} className="service-card min-w-[280px] lg:min-w-0 p-[2.5rem] bg-white/5 border border-white/10 hover:border-brand-red hover:bg-white/10 transition-all rounded-xl group flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="text-[2.5rem] lg:text-[2.8rem] mb-[1.5rem] transition-transform group-hover:scale-110">{s.icon}</div>
              <h3 className="card-title text-white font-bold opacity-100">
                {s.title}
              </h3>
              <p className="text-white/70 text-[0.95rem] leading-relaxed">
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* <div className="mt-[4rem] text-center border-t border-white/10 pt-10">
          <p className="text-[0.65rem] lg:text-[0.75rem] uppercase tracking-widest text-brand-red font-black">
              Full Truck Load Experts &nbsp;|&nbsp; South India Coverage
          </p>
      </div> */}
    </section>
  );
};
