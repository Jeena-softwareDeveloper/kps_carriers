import { motion } from "framer-motion";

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

export const Services = () => {
  const services = [
    { icon: "🚛", title: "Full Truck Load (FTL)", text: "Dedicated vehicles for single-origin to single-destination loads. Maximum security and speed for bulk freight." },
    { icon: "📦", title: "Contract Logistics", text: "Long-term freight partnerships for businesses with regular shipping schedules across South India." },
    { icon: "🏭", title: "Industrial Freight", text: "Specialized transport for heavy machinery, raw materials, and large-scale manufacturing goods." },
    { icon: "🔄", title: "Returns & Reverse", text: "Efficient handling of business returns and equipment repositioning for corporate clients." }
  ];

  return (
    <section id="services" style={{ background: NAVY, padding: "96px clamp(20px,6%,100px)", position: "relative", overflow: "hidden" }}>
      {/* Decorative Layer */}
      <div style={{ position: "absolute", top: 0, right: 0, width: 400, height: 400, background: `${RED}10`, borderRadius: "50%", filter: "blur(100px)", transform: "translate(50%, -50%)" }}></div>
      
      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", 
            gap: 24 
          }}
        >
          {services.map((s, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              whileHover={{ y: -8, backgroundColor: "rgba(255,255,255,0.08)", borderColor: RED }}
              style={{ 
                padding: 40, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", 
                transition: "all 0.3s", borderRadius: 20, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center"
              }}
            >
              <div style={{ fontSize: "2.8rem", marginBottom: 24 }}>{s.icon}</div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#fff", marginBottom: 12 }}>
                {s.title}
              </h3>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", lineHeight: 1.6, margin: 0 }}>
                {s.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
