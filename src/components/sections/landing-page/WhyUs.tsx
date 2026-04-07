import { motion } from "framer-motion";

/* ─── tokens ─────────────────────────────────────────── */
const RED   = "#EE1C25";
const NAVY  = "#000000";
const LIGHT = "#F7F6F2";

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

export const WhyUs = () => {
  const features = [
    { icon: "🛡️", title: "Asset-Based Safety", desc: "Our own fleet ensures every truck meets high safety standards and is handled by verified professionals." },
    { icon: "⚡", title: "Dedicated Support", desc: "Expert operations team available to provide 24/7 assistance and real-time transit visibility." },
    { icon: "📉", title: "Transparent Pricing", desc: "No broker margins. Get direct, competitive FTL rates that help your bottom line." }
  ];

  return (
    <section id="whyus" style={{ background: "#fff", padding: "96px clamp(20px,6%,100px)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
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
            Why KPS Carriers
          </motion.span>
          <motion.h2 
            variants={itemVariants}
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: NAVY, margin: "0 0 24px", lineHeight: 1.1 }}
          >
            Built for Business,<br />Not Parcels
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            style={{ fontSize: 16, color: "rgba(0,0,0,0.7)", lineHeight: 1.7, maxWidth: 600, margin: "0 auto", borderLeft: `none`, paddingLeft: 0 }}
          >
            We serve companies that need reliable, large-scale goods movement. Our entire operation is designed for B2B freight.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: 32
          }}
        >
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.08)", borderColor: RED }}
              style={{ 
                background: LIGHT, padding: 48, borderRadius: 24, borderBottom: `4px solid transparent`,
                transition: "all 0.3s", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center"
              }}
            >
              <div style={{ fontSize: "2.8rem", marginBottom: 24 }}>{f.icon}</div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: NAVY, marginBottom: 16 }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 15, color: "rgba(0,0,0,0.6)", lineHeight: 1.6, margin: 0 }}>
                {f.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
