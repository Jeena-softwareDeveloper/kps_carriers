import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const truckRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Scroll progress for truck movement (left to right)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Truck moves from left edge (-30%) to right edge (130%) of viewport
  const truckX = useTransform(scrollYProgress, [0, 1], ["-30%", "130%"]);
  const truckY = useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "-10%", "-20%"]);
  const truckRotate = useTransform(scrollYProgress, [0, 0.5, 1], [0, 2, 5]);
  const truckScale = useTransform(scrollYProgress, [0, 0.3, 0.8], [0.7, 1.1, 1]);

  // Smooth spring physics
  const smoothX = useSpring(truckX, { stiffness: 100, damping: 30 });
  const smoothY = useSpring(truckY, { stiffness: 100, damping: 30 });
  const smoothRotate = useSpring(truckRotate, { stiffness: 80, damping: 25 });
  const smoothScale = useSpring(truckScale, { stiffness: 120, damping: 30 });

  // Intersection Observer for reveal animations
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

    const revealElements = sectionRef.current?.querySelectorAll(".reveal");
    revealElements?.forEach((el) => observer.observe(el));
    setIsVisible(true);

    return () => observer.disconnect();
  }, []);

  // Stats and milestones data
  const stats = [
    { value: "500+", label: "Owned Fleet", icon: "🚛" },
    { value: "5,000+", label: "Happy Clients", icon: "🏢" },
    { value: "98%", label: "On-Time Delivery", icon: "⏱️" },
    { value: "15+", label: "Years of Trust", icon: "⭐" },
  ];

  const milestones = [
    { year: "2010", title: "Founded in Chennai", desc: "Started with 5 trucks and a vision." },
    { year: "2015", title: "Expanded to South India", desc: "Opened hubs in Bangalore, Hyderabad & Coimbatore." },
    { year: "2020", title: "Digital Transformation", desc: "Launched real-time tracking & paperless billing." },
    { year: "2025", title: "500+ Fleet Milestone", desc: "Now the largest asset-based FTL provider in region." },
  ];

  return (
    <section
      id="about"
      className="relative bg-white py-12 lg:py-16 px-[5%] lg:px-[8%] overflow-hidden"
      ref={sectionRef}
    >
      {/* Animated Truck */}
      <motion.div
        ref={truckRef}
        className="fixed z-50 pointer-events-none"
        style={{
          x: smoothX,
          y: smoothY,
          rotate: smoothRotate,
          scale: smoothScale,
          left: 0,
          top: "35%", // Adjusted from 25% for mobile friendliness
        }}
      >
        <div className="relative">
          {/* Truck SVG (custom design) */}
          <div className="relative">
            <svg
              width="120"
              height="80"
              viewBox="0 0 120 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-2xl"
            >
              {/* Truck cabin */}
              <rect x="70" y="25" width="40" height="35" rx="5" fill="#1A237E" />
              <rect x="75" y="30" width="15" height="15" rx="2" fill="#87CEEB" /> {/* Window */}
              {/* Cargo box */}
              <rect x="10" y="15" width="60" height="45" rx="4" fill="#EF1D26" />
              <rect x="15" y="20" width="50" height="10" rx="2" fill="#FF5252" opacity="0.6" />
              <rect x="15" y="35" width="50" height="10" rx="2" fill="#FF5252" opacity="0.6" />
              {/* Wheels */}
              <circle cx="30" cy="65" r="12" fill="#333" />
              <circle cx="30" cy="65" r="6" fill="#CCC" />
              <circle cx="85" cy="65" r="12" fill="#333" />
              <circle cx="85" cy="65" r="6" fill="#CCC" />
              {/* Exhaust smoke */}
              <motion.circle
                cx="110"
                cy="20"
                r="5"
                fill="#888"
                animate={{ x: [0, 5, 10], opacity: [0.6, 0.3, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </svg>
          </div>
          {/* Road line under truck (optional) */}
          <motion.div
            className="absolute -bottom-2 left-0 w-full h-1 bg-yellow-500 rounded-full"
            animate={{ x: [-20, 20], opacity: [0.5, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Background animated gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-white pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-brand-red/5 rounded-full blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-navy/5 rounded-full blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="section-tag text-center lg:text-left reveal opacity-0 translate-y-8 transition-all duration-700">
          About Us
        </div>
        <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] mb-6 font-extrabold text-navy text-center lg:text-left leading-tight reveal opacity-0 translate-y-8 transition-all duration-700 delay-100">
          Who We Are
        </h2>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-12 lg:mt-16 reveal opacity-0 translate-y-8 transition-all duration-700 delay-200">
          {/* Quote card */}
          <div className="about-visual bg-navy p-8 lg:p-12 rounded-3xl border-t-[6px] border-brand-red shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="text-[5rem] lg:text-[8rem] leading-none font-black text-brand-pink">KPS</span>
            </div>
            <div className="relative z-10">
              <div className="text-[1.4rem] lg:text-[2rem] text-white leading-[1.2] font-medium text-center lg:text-left italic">
                "Moving goods is our business. <br />
                <em className="text-brand-red not-italic block mt-4 px-0 lg:px-4 border-l-0 lg:border-l-4 border-brand-red text-[1.8rem] lg:text-[2.5rem] font-extrabold normal-case">
                  Moving your business forward
                </em> is our mission."
              </div>
              <p className="text-white mt-10 tracking-widest uppercase opacity-60 font-black text-[0.7rem] lg:text-[0.8rem] text-center lg:text-left">
                — KPS Carriers, South India
              </p>
            </div>
          </div>

          {/* Description & features */}
          <div className="about-text space-y-6 lg:space-y-8">
            <h3 className="card-title text-navy font-extrabold text-[1.2rem] lg:text-[1.4rem] text-center lg:text-left">
              South India's Trusted FTL Partner
            </h3>
            <p className="subtext-premium border-l-0 lg:border-l-4 border-brand-red pl-0 lg:pl-6 text-navy/80 text-center lg:text-left">
              KPS Carriers is a specialized Full Truck Load (FTL) logistics company. We connect businesses
              with the right vehicle for their bulk freight needs — from Tata Ace to 14-Wheeler Taurus.
            </p>
            <ul className="list-none space-y-2 lg:space-y-4">
              {[
                "Asset-Based Punctuality",
                "Direct Carrier Transparency",
                "B2B Logistics Focus",
                "South India Deep-Route Expertise",
              ].map((v, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-center lg:justify-start gap-4 py-3 lg:py-4 border-b border-navy/5 group cursor-default"
                >
                  <span className="text-brand-red transition-transform group-hover:translate-x-1 inline-block font-black">
                    ▸
                  </span>
                  <span className="font-bold group-hover:text-brand-red transition-colors text-[0.9rem] lg:text-[1rem]">
                    {v}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 lg:mt-16"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 text-center shadow-lg border border-navy/10"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-2xl lg:text-3xl font-black text-navy">{stat.value}</div>
              <div className="text-sm text-navy/60 font-medium mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Journey Timeline */}
        <div className="mt-12 lg:mt-16">
          <h3 className="text-2xl lg:text-3xl font-bold text-navy text-center mb-12 reveal opacity-0 translate-y-8 transition-all duration-700">
            Our Journey 🛣️
          </h3>
          <div className="relative">
            {/* Timeline line with dashed road effect */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-brand-red to-navy rounded-full hidden lg:block" />

            <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-2 gap-x-12 gap-y-16">
              {milestones.map((milestone, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className={`relative ${idx % 2 === 0 ? "lg:text-right lg:pr-12" : "lg:pl-12"}`}
                >
                  <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-brand-red hover:shadow-xl transition-shadow">
                    <div className="text-brand-red font-black text-xl">{milestone.year}</div>
                    <h4 className="text-navy font-bold text-lg mt-2">{milestone.title}</h4>
                    <p className="text-navy/60 text-sm mt-1">{milestone.desc}</p>
                  </div>
                  {idx % 2 === 0 ? (
                    <div className="hidden lg:block absolute top-1/2 right-0 w-4 h-4 bg-brand-red rounded-full transform translate-x-1/2 -translate-y-1/2" />
                  ) : (
                    <div className="hidden lg:block absolute top-1/2 left-0 w-4 h-4 bg-brand-red rounded-full transform -translate-x-1/2 -translate-y-1/2" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <button className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-navy to-brand-red rounded-full text-white font-bold shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
            <span>Partner with KPS</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </button>
        </motion.div>
      </div>

      {/* CSS for reveal animations */}
      <style>{`
        .reveal {
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal.visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        .section-tag {
          display: inline-block;
          background: linear-gradient(135deg, #EF1D26 0%, #FF8A80 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-size: 0.75rem;
          margin-bottom: 1rem;
        }
      `}</style>
    </section>
  );
};
