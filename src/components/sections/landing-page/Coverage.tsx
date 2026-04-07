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

export const Coverage = () => {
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
    <section id="coverage" style={{ background: "#fff", padding: "96px clamp(20px,6%,100px)", position: "relative", overflow: "hidden" }}>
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
            Service Area
          </motion.span>
          <motion.h2 
            variants={itemVariants}
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: NAVY, margin: "0 0 24px", lineHeight: 1.1 }}
          >
            South India.<br />Our Strategic Home.
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            style={{ fontSize: 16, color: "rgba(0,0,0,0.7)", lineHeight: 1.7, maxWidth: 640, margin: "0 auto", borderLeft: `none`, paddingLeft: 0 }}
          >
            Operating across all major South Indian states with high-density route knowledge and an asset-based driver network.
          </motion.p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))", gap: 64, alignItems: "center" }}>
          {/* States Grid */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}
          >
            {states.map((s) => (
              <motion.div 
                key={s} 
                variants={itemVariants}
                whileHover={{ scale: 1.05, backgroundColor: `${RED}10` }}
                whileTap={{ scale: 0.95 }}
                style={{ 
                  background: LIGHT, padding: 32, borderRadius: 24, borderLeft: `6px solid ${RED}`,
                  display: "flex", alignItems: "center", gap: 16, transition: "background 0.3s", cursor: "default",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.03)"
                }}
              >
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }} 
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ width: 8, height: 8, background: RED, borderRadius: "50%", flexShrink: 0 }} 
                />
                <span style={{ fontSize: 16, fontWeight: 800, color: NAVY }}>{s}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Routes Box */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ 
              background: NAVY, padding: 64, borderRadius: 32, boxShadow: "0 40px 100px rgba(0,0,0,0.15)",
              position: "relative", overflow: "hidden"
            }}
          >
            <div style={{ position: "absolute", top: 0, right: 0, width: 150, height: 150, background: `${RED}10`, borderRadius: "50%", filter: "blur(40px)" }} />
            
            <h3 style={{ fontSize: 12, fontWeight: 900, color: RED, textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 32, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
              Key Transport Routes
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {routes.map((r, i) => (
                <motion.div 
                   key={i} 
                   whileHover={{ x: 10, color: "#fff" }}
                   style={{ display: "flex", alignItems: "center", justifyContent: "space-between", color: "rgba(255,255,255,0.6)", fontSize: 16, transition: "all 0.2s" }}
                >
                  <span style={{ fontWeight: 800 }}>{r.from}</span>
                  <motion.span animate={{ x: [-5, 5, -5] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ color: RED, fontWeight: 900 }}>→</motion.span>
                  <span style={{ fontWeight: 800 }}>{r.to}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
