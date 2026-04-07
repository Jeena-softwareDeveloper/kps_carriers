import { useEffect, useRef } from "react";

export const WhyUs = () => {
  const whyUsRef = useRef<HTMLDivElement>(null);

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

    const revealElements = whyUsRef.current?.querySelectorAll(".reveal");
    revealElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: "🛡️", title: "Asset-Based Safety", desc: "Our own fleet ensures every truck meets high safety standards and is handled by verified professionals." },
    { icon: "⚡", title: "Dedicated Support", desc: "Expert operations team available to provide 24/7 assistance and real-time transit visibility." },
    { icon: "📉", title: "Transparent Pricing", desc: "No broker margins. Get direct, competitive FTL rates that help your bottom line." }
  ];

  return (
    <section id="whyus" className="section-white py-16 lg:py-24 px-[8%] md:px-[5%]" ref={whyUsRef}>
      <div className="section-tag text-center lg:text-left">
        Why KPS Carriers
      </div>
      <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] mb-[1rem] font-extrabold text-navy text-center lg:text-left">
        Built for Business,<br />Not Parcels
      </h2>
      <p className="subtext-premium border-l-0 lg:border-l-4 border-brand-red pl-0 lg:pl-6 text-center lg:text-left mx-auto lg:mx-0">
        We serve companies that need reliable, large-scale goods movement. Our entire operation is designed for B2B freight.
      </p>

      <div className="features-container relative mt-[3rem] -mx-[5%] px-[5%] overflow-hidden">
        <div className="features-grid flex flex-nowrap lg:grid lg:grid-cols-3 gap-[1.5rem] lg:gap-[2.5rem] overflow-x-auto no-scrollbar pb-8 reveal">
          {features.map((f, i) => (
            <div key={i} className="feature-card min-w-[280px] lg:min-w-0 bg-light p-[2.5rem] border-b-[4px] border-transparent transition-all hover:border-brand-red hover:shadow-[0_12px_40px_rgba(0,0,0,0.05)] group rounded-xl flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="text-[2.2rem] mb-[1.2rem] transition-transform group-hover:scale-110">{f.icon}</div>
              <h3 className="card-title text-navy font-bold">
                {f.title}
              </h3>
              <p className="text-navy/70 leading-relaxed text-[0.95rem]">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
