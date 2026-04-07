import { motion } from "framer-motion";
import { Shield, Clock, MapPin, ChevronRight, Weight, Layers, Phone } from "lucide-react";
import tataAceImg from "../../../assets/fleet/tata_ace.png";
import eicherImg from "../../../assets/fleet/eicher_14ft.png";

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
      delayChildren: 0.1,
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

interface Vehicle {
  id: string;
  name: string;
  capacity: string;
  body: string;
  dimensions: string;
  useCase: string;
  image: string;
  tag?: string;
  priceHint: string;
}

const FLEET: Vehicle[] = [
  {
    id: "tata-ace",
    name: "Tata Ace (Chota Hathi)",
    capacity: "0.75 - 1 Ton",
    body: "Open / Container",
    dimensions: "7ft x 4.8ft x 4.8ft",
    useCase: "Ideal for narrow streets, residential deliveries, and quick intra-city shifts.",
    image: tataAceImg,
    tag: "Most Popular",
    priceHint: "Starts from ₹450"
  },
  {
    id: "bolero-pickup",
    name: "Mahindra Bolero Pickup",
    capacity: "1.5 Ton",
    body: "Open High-Deck",
    dimensions: "8.2ft x 5.5ft x 5.5ft",
    useCase: "Perfect for regional distribution, agricultural goods, and small business loads.",
    image: tataAceImg, // Reusing high quality asset for now
    tag: "Heavy Payload",
    priceHint: "Starts from ₹750"
  },
  {
    id: "eicher-14",
    name: "Eicher 14ft Container",
    capacity: "3.5 - 4 Ton",
    body: "Fully Closed Body",
    dimensions: "14ft x 6ft x 7ft",
    useCase: "Secure transportation for fragile goods, electronics, and branded merchandise.",
    image: eicherImg,
    tag: "High Security",
    priceHint: "Starts from ₹1800"
  },
  {
    id: "eicher-19",
    name: "Eicher 19ft Open Shell",
    capacity: "7 - 9 Ton",
    body: "Open / Half-Body",
    dimensions: "19ft x 7.5ft x 7.5ft",
    useCase: "Designed for construction materials, heavy machinery, and bulk industrial raw goods.",
    image: eicherImg, // Reusing high quality asset
    tag: "Bulk Specialist",
    priceHint: "Starts from ₹3500"
  },
  {
    id: "6-wheeler",
    name: "6-Wheeler Heavy Duty",
    capacity: "12 - 15 Ton",
    body: "Container / Open",
    dimensions: "20ft x 8ft x 8ft",
    useCase: "Primary choice for FTL (Full Truck Load) interstate and long-distance cargo.",
    image: eicherImg,
    tag: "Long Haul",
    priceHint: "Custom Quote"
  },
  {
    id: "taurus-10",
    name: "10-Wheeler Taurus",
    capacity: "20 - 25 Ton",
    body: "Tri-Axle Open",
    dimensions: "24ft x 8ft x 8ft",
    useCase: "Max capacity for heavy industrial freight, large-scale infra projects, and mines.",
    image: eicherImg,
    tag: "Premium Load",
    priceHint: "Custom Quote"
  }
];

const SERVICES = [
  { icon: <Clock size={20} />, title: "Live Tracking", desc: "Real-time updates on your freight location." },
  { icon: <Shield size={20} />, title: "Insured Cargo", desc: "Fully protected transit for peace of mind." },
  { icon: <MapPin size={20} />, title: "Pan-India Reach", desc: "Network spanning 21+ major cities." },
];

/* ─── Components ─────────────────────────────────────── */
const VehicleCard = ({ vehicle }: { vehicle: Vehicle }) => {
  return (
    <motion.div 
      variants={itemVariants}
      whileHover={{ y: -8 }}
      style={{
        background: "#fff",
        borderRadius: 20,
        overflow: "hidden",
        border: `1px solid #00000010`,
        boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column",
        height: "100%"
      }}
    >
      <div style={{ position: "relative", height: 200, background: LIGHT, display: "flex", alignItems: "center", justifyItems: "center", padding: 20 }}>
        {vehicle.tag && (
          <span style={{
            position: "absolute", top: 16, right: 16,
            background: RED, color: "#fff", padding: "4px 10px",
            borderRadius: 100, fontSize: 10, fontWeight: 800, textTransform: "uppercase",
            letterSpacing: "0.1em", zIndex: 1
          }}>{vehicle.tag}</span>
        )}
        <img 
          src={vehicle.image} 
          alt={vehicle.name}
          style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: "multiply" }} 
        />
      </div>

      <div style={{ padding: 24, flex: 1, display: "flex", flexDirection: "column" }}>
        <h3 style={{ fontSize: 18, fontWeight: 900, color: NAVY, marginBottom: 16 }}>{vehicle.name}</h3>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ color: RED }}><Weight size={14} /></div>
            <div>
              <div style={{ fontSize: 10, color: `#00000060`, fontWeight: 700, textTransform: "uppercase" }}>Payload</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: NAVY }}>{vehicle.capacity}</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ color: RED }}><Layers size={14} /></div>
            <div>
              <div style={{ fontSize: 10, color: `#00000060`, fontWeight: 700, textTransform: "uppercase" }}>Body Type</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: NAVY }}>{vehicle.body}</div>
            </div>
          </div>
        </div>

        <p style={{ fontSize: 13, color: `#00000070`, lineHeight: 1.6, marginBottom: 24, flex: 1 }}>
          {vehicle.useCase}
        </p>

        <div style={{ 
          borderTop: `1px solid #00000008`, 
          paddingTop: 16, 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between" 
        }}>
          <div>
            <div style={{ fontSize: 10, color: `#00000040`, fontWeight: 700, textTransform: "uppercase" }}>Indicative Rate</div>
            <div style={{ fontSize: 15, fontWeight: 900, color: RED }}>{vehicle.priceHint}</div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: NAVY, color: "#fff", border: "none",
              padding: "10px 18px", borderRadius: 12, fontSize: 13,
              fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", gap: 6
            }}
          >
            Book <ChevronRight size={14} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export const WhatWeProvide = () => {
  return (
    <div style={{ background: "#fff", minHeight: "100vh", paddingTop: 80 }}>
      
      {/* ── HERO ─────────────────────────────────────────── */}
      <section style={{ 
        padding: "80px clamp(20px, 6%, 100px)", 
        background: `linear-gradient(135deg, ${NAVY} 0%, #1a3568 100%)`,
        color: "#fff",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Decorative elements */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.03)" }} 
        />
        <motion.div 
          animate={{ x: [-20, 20, -20] }}
          transition={{ duration: 10, repeat: Infinity }}
          style={{ position: "absolute", bottom: -150, left: -100, width: 500, height: 500, borderRadius: "50%", background: "rgba(238,28,37,0.05)" }} 
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}
        >
          <motion.span 
            variants={itemVariants}
            style={{ 
              display: "inline-block", background: RED, padding: "6px 16px", 
              borderRadius: 100, fontSize: 11, fontWeight: 900, textTransform: "uppercase", 
              letterSpacing: "0.2em", marginBottom: 24
            }}
          >
            Our Fleet & Services
          </motion.span>
          <motion.h1 
            variants={itemVariants}
            style={{ fontSize: "clamp(2.2rem, 6vw, 4rem)", fontWeight: 950, lineHeight: 1.1, marginBottom: 24, letterSpacing: "-0.04em" }}
          >
            Diverse Solutions for <br />
            <span style={{ color: RED }}>Every Load Requirement.</span>
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)", opacity: 0.8, lineHeight: 1.6, maxWidth: 640, margin: "0 auto 40px" }}
          >
            Whether it's a small parcel moving intra-city or 25 tons of raw materials crossing state lines, we have the specialized assets to handle it.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 32 }}
          >
            {SERVICES.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ color: RED }}>{s.icon}</div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: 13, fontWeight: 800 }}>{s.title}</div>
                  <div style={{ fontSize: 11, opacity: 0.6 }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── FLEET GRID ───────────────────────────────────── */}
      <section style={{ padding: "96px clamp(20px, 6%, 100px)", background: LIGHT }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, gap: 24, flexWrap: "wrap" }}
          >
            <motion.div variants={itemVariants}>
              <div style={{ fontSize: 12, fontWeight: 900, color: RED, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 12 }}>Vehicle Catalog</div>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 900, color: NAVY, margin: 0 }}>Available On-Demand</h2>
            </motion.div>
            <motion.div variants={itemVariants} style={{ color: `#00000060`, fontSize: 14, fontWeight: 600, maxWidth: 320 }}>
              Proprietary asset-based model ensures specialized vehicles are always ready for your booking.
            </motion.div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
              gap: 32
            }}
          >
            {FLEET.map(v => <VehicleCard key={v.id} vehicle={v} />)}
          </motion.div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────── */}
      <section style={{ padding: "80px clamp(20px, 6%, 100px)", textAlign: "center" }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{ 
            maxWidth: 900, margin: "0 auto", padding: "64px 40px", 
            background: NAVY, borderRadius: 32, color: "#fff",
            position: "relative", overflow: "hidden",
            boxShadow: "0 40px 100px rgba(0,0,0,0.15)"
          }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            style={{ position: "absolute", top: -100, right: -100, width: 300, height: 300, border: "1px solid rgba(255,255,255,0.05)", borderRadius: "50%" }}
          />
          
          <h2 style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)", fontWeight: 900, marginBottom: 20 }}>Ready to move your freight?</h2>
          <p style={{ fontSize: 16, opacity: 0.7, marginBottom: 40, maxWidth: 500, margin: "0 auto 40px" }}>
            Connect with our logistics experts to get a tailored solution for your recurring or one-time business needs.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:9667309777" 
              style={{
                background: RED, color: "#fff", textDecoration: "none",
                padding: "16px 32px", borderRadius: 100, fontWeight: 900, fontSize: 16,
                boxShadow: `0 6px 20px #EE1C2550`, display: "flex", alignItems: "center", gap: 10
              }}
            >
              <Phone size={18} /> Call 9667309777
            </motion.a>
            <motion.button 
              whileHover={{ scale: 1.05, borderColor: "#fff" }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.2)",
                padding: "16px 32px", borderRadius: 100, fontWeight: 800, fontSize: 16,
                cursor: "pointer", transition: "border-color 0.2s"
              }}
            >
              Request a Callback
            </motion.button>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default WhatWeProvide;
