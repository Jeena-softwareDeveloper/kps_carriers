import { useEffect, useRef } from "react";

export const Coverage = () => {
  const coverageRef = useRef<HTMLDivElement>(null);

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

    const revealElements = coverageRef.current?.querySelectorAll(".reveal");
    revealElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const states = ["Tamil Nadu", "Karnataka", "Andhra Pradesh", "Telangana", "Kerala", "Puducherry"];
  const routes = [
    { from: "Chennai", to: "Bangalore" },
    { from: "Chennai", to: "Hyderabad" },
    { from: "Bangalore", to: "Hyderabad" },
    { from: "Chennai", to: "Kochi" },
    { from: "Coimbatore", to: "Bangalore" },
    { from: "Chennai", to: "Vijayawada" },
    { from: "Madurai", to: "Chennai" },
    { from: "All Intrastate Routes", to: "Available" }
  ];

  return (
    <section id="coverage" className="section-white py-16 lg:py-24 px-[5%] lg:px-[8%] bg-white" ref={coverageRef}>
      <div className="section-tag text-center lg:text-left">
        Service Area
      </div>
      <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] mb-[1rem] font-extrabold text-navy text-center lg:text-left leading-tight">
        South India.<br />Our Strategic Home.
      </h2>
      <p className="subtext-premium border-l-0 lg:border-l-4 border-brand-red pl-0 lg:pl-6 text-center lg:text-left mx-auto lg:mx-0">
        Operating across all major South Indian states with high-density route knowledge and an asset-based driver network.
      </p>

      <div className="coverage-layout grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-12 lg:mt-[3rem] reveal">
        {/* States Grid */}
        <div className="order-2 lg:order-1">
          <div className="states-list grid grid-cols-2 gap-4 lg:gap-[1rem]">
            {states.map((s) => (
              <div key={s} className="state-item flex items-center gap-3 lg:gap-[0.75rem] bg-light p-4 lg:p-[1.5rem] border-l-[4px] border-brand-red rounded-r-xl transition-all hover:scale-105 active:scale-95 shadow-sm">
                <div className="state-dot w-[8px] h-[8px] bg-brand-red rounded-full flex-shrink-0 animate-pulse"></div>
                <span className="font-bold text-navy text-[0.9rem] lg:text-[1rem]">{s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Routes Box */}
        <div className="routes-box bg-navy p-8 lg:p-[3rem] rounded-2xl shadow-2xl relative overflow-hidden group order-1 lg:order-2">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
          
          <h3 className="card-title text-brand-red font-black tracking-widest uppercase text-[0.75rem] lg:text-[0.85rem] mb-6 lg:mb-8 pb-4 border-b border-white/10">
            Key Transport Routes
          </h3>
          <div className="space-y-4">
            {routes.map((r, i) => (
              <div key={i} className="route-item flex items-center justify-between py-2 text-white/70 group-hover:text-white transition-colors text-[0.9rem] lg:text-[1rem]">
                <span className="font-bold">{r.from}</span>
                <span className="route-arrow text-brand-red/60 font-black px-2 animate-pulse">→</span>
                <span className="font-bold">{r.to}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
