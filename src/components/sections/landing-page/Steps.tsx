import { motion } from "framer-motion";

/* ─── tokens ─────────────────────────────────────────── */
const RED   = "#EE1C25";
const NAVY  = "#000000";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] as const },
  },
};

export const Steps = () => {
  const steps = [
    {
      id: 1,
      title: "Book Your Truck 🚛",
      desc: "Enter pickup & drop location for business-grade FTL logistics across South India.",
      color: `${RED}15`,
      textColor: RED
    },
    {
      id: 2,
      title: "Get Instant Quote 📜",
      desc: "Connect with our team for transparent pricing and vehicle confirmation within minutes.",
      color: "#e8f5e9",
      textColor: "#2e7d32"
    },
    {
      id: 3,
      title: "Experience Hassle-Free Move 📍",
      desc: "Stay updated with real-time communication and live visibility of your freight movement.",
      color: "#e3f2fd",
      textColor: "#1565c0"
    }
  ];

  return (
    <section id="steps" style={{ background: "#fff", padding: "96px clamp(20px,6%,100px)", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <h2 style={{ fontSize: "clamp(1.8rem, 5vw, 2.8rem)", fontWeight: 900, color: NAVY, margin: 0 }}>
            Book Transport Vehicles in <span style={{ color: RED }}>Easy Steps</span>
          </h2>
          <p style={{ color: "rgba(0,0,0,0.4)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.2em", fontSize: 11, marginTop: 12 }}>
            Enjoy fast business delivery experience!
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))", gap: 64, alignItems: "center" }}>
          
          {/* Steps Column */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            style={{ display: "flex", flexDirection: "column", gap: 40 }}
          >
            {steps.map((s) => (
              <motion.div 
                key={s.id}
                variants={itemVariants}
                style={{ display: "flex", gap: 24, alignItems: "flex-start" }}
              >
                <div style={{ 
                  width: 64, height: 64, borderRadius: "50%", background: s.color, color: s.textColor,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: 900,
                  flexShrink: 0, boxShadow: "0 10px 20px rgba(0,0,0,0.05)"
                }}>
                  {s.id}
                </div>
                <div style={{ paddingTop: 8 }}>
                  <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: NAVY, marginBottom: 8, transition: "color 0.3s" }}>
                    {s.title}
                  </h3>
                  <p style={{ color: "rgba(0,0,0,0.6)", fontSize: 16, lineHeight: 1.6, maxWidth: 440 }}>
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Visual Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ display: "flex", justifyContent: "center", position: "relative" }}
          >
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.1, zIndex: -1 }}>
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ width: 400, height: 400, border: `2px solid ${RED}`, borderRadius: "50%" }} 
                />
            </div>
            
            <img 
              src="/mobile-app.png" 
              alt="KPS Carriers App Mockup" 
              style={{ width: "100%", maxWidth: 380, height: "auto", filter: "drop-shadow(0 40px 80px rgba(0,0,0,0.15))" }}
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
