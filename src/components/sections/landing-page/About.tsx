import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

/* ─── tokens ─────────────────────────────────────────── */
const RED   = "#EE1C25";
const NAVY  = "#000000";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] as const },
  },
};

export const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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
      style={{ background: "#fff", padding: "80px clamp(20px,6%,100px)", position: "relative", overflow: "hidden" }}
      ref={sectionRef}
    >
      {/* Animated Truck */}
      <motion.div
        className="fixed z-50 pointer-events-none"
        style={{
          x: smoothX, y: smoothY, rotate: smoothRotate, scale: smoothScale,
          left: 0, top: "35%",
        }}
      >
        <div style={{ position: "relative" }}>
          <svg width="120" height="80" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.2))" }}>
            <rect x="70" y="25" width="40" height="35" rx="5" fill={NAVY} />
            <rect x="75" y="30" width="15" height="15" rx="2" fill="#87CEEB" />
            <rect x="10" y="15" width="60" height="45" rx="4" fill={RED} />
            <circle cx="30" cy="65" r="12" fill="#333" />
            <circle cx="30" cy="65" r="6" fill="#CCC" />
            <circle cx="85" cy="65" r="12" fill="#333" />
            <circle cx="85" cy="65" r="6" fill="#CCC" />
            <motion.circle cx="110" cy="20" r="5" fill="#888" animate={{ x: [0, 5, 10], opacity: [0.6, 0.3, 0] }} transition={{ duration: 0.8, repeat: Infinity }} />
          </svg>
          <motion.div
            style={{ position: "absolute", bottom: -8, left: 0, width: "100%", height: 4, background: "#FDB813", borderRadius: 100 }}
            animate={{ x: [-20, 20], opacity: [0.5, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Decorative Layer */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          style={{ position: "absolute", top: "10%", left: "5%", width: 300, height: 300, background: `${RED}05`, borderRadius: "50%", filter: "blur(100px)" }}
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          style={{ position: "absolute", bottom: "10%", right: "5%", width: 350, height: 350, background: `${NAVY}05`, borderRadius: "50%", filter: "blur(100px)" }}
        />
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 10 }}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <motion.span 
            variants={itemVariants}
            style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.2em", textTransform: "uppercase", color: RED, display: "inline-block", marginBottom: 12 }}
          >
            About Us
          </motion.span>
          <motion.h2 
            variants={itemVariants}
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: NAVY, margin: 0 }}
          >
            Who We Are
          </motion.h2>
        </motion.div>

        {/* Main content grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))", gap: 64, alignItems: "center" }}>
          {/* Quote card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              background: NAVY, padding: "clamp(32px, 8%, 64px)", borderRadius: 32, 
              borderLeft: `8px solid ${RED}`, boxShadow: "0 40px 100px rgba(0,0,0,0.15)",
              position: "relative", overflow: "hidden"
            }}
          >
            <div style={{ position: "absolute", top: -20, right: -20, fontSize: "10rem", fontWeight: 900, color: "#fff", opacity: 0.03, pointerEvents: "none" }}>KPS</div>
            <div style={{ position: "relative", zIndex: 10 }}>
              <div style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)", color: "#fff", lineHeight: 1.2, fontWeight: 600, fontStyle: "italic" }}>
                "Moving goods is our business. <br />
                <span style={{ color: RED, display: "block", marginTop: 16, fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", fontWeight: 900, fontStyle: "normal" }}>
                  Moving your business forward
                </span> is our mission."
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", marginTop: 40, letterSpacing: "0.2em", fontWeight: 800, fontSize: 11, textTransform: "uppercase" }}>
                — KPS Carriers, South India
              </p>
            </div>
          </motion.div>

          {/* Description & features */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            style={{ display: "flex", flexDirection: "column", gap: 24 }}
          >
            <motion.h3 variants={itemVariants} style={{ fontSize: "1.4rem", fontWeight: 800, color: NAVY }}>
              South India's Trusted FTL Partner
            </motion.h3>
            <motion.p variants={itemVariants} style={{ fontSize: 16, color: "rgba(0,0,0,0.7)", lineHeight: 1.7, borderLeft: `4px solid ${RED}`, paddingLeft: 24 }}>
              KPS Carriers is a specialized Full Truck Load (FTL) logistics company. We connect businesses
              with the right vehicle for their bulk freight needs — from Tata Ace to 14-Wheeler Taurus.
            </motion.p>
            <motion.ul variants={containerVariants} style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                "Asset-Based Punctuality",
                "Direct Carrier Transparency",
                "B2B Logistics Focus",
                "South India Deep-Route Expertise",
              ].map((v, i) => (
                <motion.li
                  key={i}
                  variants={itemVariants}
                  whileHover={{ x: 8 }}
                  style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 0", borderBottom: "1px solid rgba(0,0,0,0.05)", fontWeight: 700, fontSize: 15, cursor: "default" }}
                >
                  <span style={{ color: RED }}>▸</span>
                  {v}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 24, marginTop: 80 }}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
              style={{ background: "#fff", borderRadius: 24, padding: 32, textAlign: "center", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: 16 }}>{stat.icon}</div>
              <div style={{ fontSize: "2rem", fontWeight: 900, color: NAVY }}>{stat.value}</div>
              <div style={{ fontSize: 13, color: "rgba(0,0,0,0.5)", fontWeight: 600, marginTop: 4 }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Journey Timeline */}
        <div style={{ marginTop: 96 }}>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 900, color: NAVY, textAlign: "center", marginBottom: 64 }}
          >
            Our Journey 🛣️
          </motion.h3>
          
          <div style={{ position: "relative", maxWidth: 900, margin: "0 auto" }}>
            <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", width: 2, height: "100%", background: `linear-gradient(to bottom, ${RED}, ${NAVY})`, opacity: 0.2 }} className="hidden md:block" />

            <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
              {milestones.map((m, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  style={{ display: "flex", justifyContent: idx % 2 === 0 ? "flex-end" : "flex-start", width: "100%", position: "relative" }}
                >
                  <div style={{ width: "100%", maxWidth: "440px", background: "#fff", padding: 32, borderRadius: 24, boxShadow: "0 10px 30px rgba(0,0,0,0.05)", borderLeft: `6px solid ${RED}` }}>
                    <div style={{ color: RED, fontWeight: 900, fontSize: "1.4rem" }}>{m.year}</div>
                    <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: NAVY, marginTop: 8 }}>{m.title}</h4>
                    <p style={{ fontSize: 14, color: "rgba(0,0,0,0.6)", marginTop: 8, lineHeight: 1.6 }}>{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{ marginTop: 96, textAlign: "center" }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: `0 20px 60px #EE1C2530` }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "18px 48px", borderRadius: 100, border: "none",
              background: `linear-gradient(135deg, ${NAVY}, ${RED})`, color: "#fff",
              fontWeight: 900, fontSize: 16, cursor: "pointer", transition: "all 0.3s"
            }}
          >
            Partner with KPS →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
