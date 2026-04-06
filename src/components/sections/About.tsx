import { useEffect, useRef } from "react";

export const About = () => {
  const aboutRef = useRef<HTMLDivElement>(null);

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

    const revealElements = aboutRef.current?.querySelectorAll(".reveal");
    revealElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section-white py-16 lg:py-24 px-[5%] lg:px-[8%] bg-white" ref={aboutRef}>
      <div className="section-tag text-center lg:text-left">
        About Us
      </div>
      <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] mb-[1rem] font-extrabold text-navy text-center lg:text-left leading-tight">
        Who We Are
      </h2>
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-12 lg:mt-[3rem] reveal">
        <div className="about-visual bg-navy p-10 lg:p-14 rounded-3xl border-t-[6px] border-brand-red shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
            <span className="text-[6rem] lg:text-[10rem] leading-none font-black text-brand-pink">KPS</span>
          </div>
          <div className="text-[1.6rem] lg:text-[2.2rem] text-white leading-[1.2] relative z-10 font-medium text-center lg:text-left italic">
            "Moving goods is our business. <em className="text-brand-red not-italic block mt-6 px-0 lg:px-6 border-l-0 lg:border-l-4 border-brand-red text-[2.2rem] lg:text-[2.8rem] font-extrabold normal-case">Moving your business forward</em> is our mission."
          </div>
          <p className="text-white mt-12 tracking-widest uppercase opacity-60 font-black text-[0.75rem] lg:text-[0.85rem] text-center lg:text-left">
            — KPS Carriers, South India
          </p>
        </div>
        <div className="about-text space-y-6 lg:space-y-8">
          <h3 className="card-title text-navy font-extrabold text-[1.2rem] lg:text-[1.4rem] text-center lg:text-left">
            South India's Trusted FTL Partner
          </h3>
          <p className="subtext-premium border-l-0 lg:border-l-4 border-brand-red pl-0 lg:pl-6 text-navy/80 text-center lg:text-left mx-auto lg:mx-0">
            KPS Carriers is a specialized Full Truck Load (FTL) logistics company. We connect businesses with the right vehicle for their bulk freight needs — from Tata Ace for small industrial batches to 14-Wheeler Taurus for massive cargo.
          </p>
          <ul className="list-none space-y-2 lg:space-y-4 m-0 p-0 text-navy">
            {[
              "Asset-Based Punctuality",
              "Direct Carrier Transparency",
              "B2B Logistics Focus",
              "South India Deep-Route Expertise"
            ].map((v, i) => (
              <li key={i} className="flex items-center justify-center lg:justify-start gap-4 py-4 lg:py-[1.2rem] border-b border-navy/5 group cursor-default">
                <span className="text-brand-red transition-transform group-hover:translate-x-1 inline-block font-black">▸</span>
                <span className="font-bold group-hover:text-brand-red transition-colors text-[0.95rem] lg:text-[1rem]">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
