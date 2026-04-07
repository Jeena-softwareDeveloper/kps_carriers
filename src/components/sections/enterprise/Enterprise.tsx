import { useState, useEffect } from "react";
import { motion } from "framer-motion";

/* ─── tokens ─────────────────────────────────────────── */
const RED   = "#EE1C25";
const NAVY  = "#000000";
const LIGHT = "#F7F6F2";

/* ─── animation variants ────────────────────────────── */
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

/* ─── tiny hooks ─────────────────────────────────────── */
function useCountUp(end: number, active: boolean, duration = 1800) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let t0: number | null = null;
    const step = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      setVal(Math.floor(p * end));
      if (p < 1) requestAnimationFrame(step);
      else setVal(end);
    };
    requestAnimationFrame(step);
  }, [active, end, duration]);
  return val;
}

/* ─── data ───────────────────────────────────────────── */

const STATS = [
  { end: 21, label: "Cities", suffix: "+" },
  { end: 750, label: "Driver Partners", suffix: "K+" },
  { end: 10000, label: "Enterprise Clients", suffix: "+" },
];

const CLIENTS = [
  "abCoffee","Bakingo","Cars24","Furlenco","Nandhana Palace",
  "New Me","Olio Pizza","Tata Cha","DP World","Neeman's","Infra.Market"
];

const CITIES = [
  "Bangalore","Chennai","Coimbatore","Hyderabad","Erode","Madurai",
  "Kochi","Mysore","Pondicherry","Salem","Tirupur","Trichy",
  "Vijayawada","Visakhapatnam","Hosur","Nellore","Vellore","Kozhikode"
];

const TESTIMONIALS = [
  { name: "Logistics Manager", company: "Leading FMCG MNC", text: "KPS Carriers has emerged as a highly reliable agency, offering us excellent options to scale with improved SLAs." },
  { name: "CEO", company: "E-commerce Company", text: "Ground-level expertise in goods transport, reliable driver-partner allocation, and a seamless partner experience." },
  { name: "Logistics Head", company: "Leading FMCG MNC", text: "KPS Enterprise sets the standard. Their region-wide reach and dedicated account managers ensure care and efficiency." },
];


const FAQS = [
  { q: "What is KPS Enterprise?", a: "KPS Enterprise is a managed logistics solution with dedicated account management, centralized billing, and real-time tracking across 21+ cities." },
  { q: "How does KPS help businesses with logistics?", a: "We provide a fleet of driver-partners, a control dashboard, prepaid wallet, and 24/7 support to streamline your goods movement." },
  { q: "How long to activate an Enterprise account?", a: "Typically 24–48 hours after verification of your business documents." },
  { q: "Can I get additional support while booking?", a: "Yes. Dedicated account managers assist with bookings, optimisations, and issue resolution at every step." },
  { q: "Is there a dashboard for account activity?", a: "Absolutely — trip history, wallet usage, user permissions, and analytics are all inside your enterprise dashboard." },
];

const TAGS = ["Asset-Based","98% On-Time","Real-Time Tracking","Prepaid Wallet","24/7 Support"];

/* ─── SectionLabel ───────────────────────────────────── */
const Label = ({ children }: { children: React.ReactNode }) => (
  <span style={{
    fontSize: 11, fontWeight: 800, letterSpacing: "0.18em",
    textTransform: "uppercase", color: RED, display: "inline-block", marginBottom: 10
  }}>{children}</span>
);

/* ─── Stat counter ───────────────────────────────────── */
function StatCard({ end, label, suffix }: { end: number, label: string, suffix: string }) {
  const [active, setActive] = useState(false);
  const val = useCountUp(end, active);
  return (
    <motion.div 
      onViewportEnter={() => setActive(true)}
      style={{ textAlign: "center", padding: "0 8px" }}
    >
      <div style={{ fontSize: "clamp(1.5rem, 4vw, 2.8rem)", fontWeight: 900, color: "#fff", lineHeight: 1.1 }}>
        {val.toLocaleString()}{suffix}
      </div>
      <div style={{ fontSize: "clamp(10px, 2vw, 13px)", color: "rgba(255,255,255,0.7)", marginTop: 4, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</div>
    </motion.div>
  );
}

/* ─── FAQ ────────────────────────────────────────────── */
function FaqItem({ q, a }: { q: string, a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid rgba(13,27,62,0.1)` }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: "100%", background: "none", border: "none", cursor: "pointer",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "18px 0", textAlign: "left", gap: 12
        }}
      >
        <span style={{ fontWeight: 700, color: NAVY, fontSize: 15 }}>{q}</span>
        <span style={{
          fontSize: 20, color: RED, transition: "transform 0.3s",
          transform: open ? "rotate(45deg)" : "rotate(0deg)", flexShrink: 0
        }}>+</span>
      </button>
      <div style={{
        maxHeight: open ? 200 : 0, overflow: "hidden",
        transition: "max-height 0.4s ease, opacity 0.4s ease",
        opacity: open ? 1 : 0
      }}>
        <p style={{ paddingBottom: 18, color: `${NAVY}99`, lineHeight: 1.7, margin: 0, fontSize: 14 }}>{a}</p>
      </div>
    </div>
  );
}

/* ─── Marquee (clients strip) ─────────────────────────── */
function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div style={{ overflow: "hidden", position: "relative" }}>
      <div style={{
        display: "flex", gap: 48, alignItems: "center",
        animation: "marquee 28s linear infinite", whiteSpace: "nowrap"
      }}>
        {doubled.map((c, i) => (
          <span key={i} style={{ fontWeight: 700, fontSize: 15, color: `${NAVY}80`, flexShrink: 0 }}>{c}</span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform:translateX(0) } to { transform:translateX(-50%) } }`}</style>
    </div>
  );
}

interface FormData {
  name: string;
  company: string;
  phone: string;
  email: string;
}

export const Enterprise = () => {
  const [formData, setFormData] = useState<FormData>({ name:"", company:"", phone:"", email:"" });

  const handleSubmit = () => {
    alert(`Thanks ${formData.name || "there"}! We'll be in touch shortly.`);
  };

  return (
    <div style={{ background: "#fff", overflowX: "hidden" }}>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        style={{
          minHeight: "100vh", display: "flex", alignItems: "center",
          padding: "80px clamp(20px,6%,100px)",
          background: `linear-gradient(135deg, #fff 55%, ${LIGHT} 100%)`,
          position: "relative", overflow: "hidden"
        }}
      >
        {/* decorative blobs */}
        <div style={{ position:"absolute", top:-80, right:-80, width:400, height:400, borderRadius:"50%", background:`${RED}08`, pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:-60, left:-60, width:300, height:300, borderRadius:"50%", background:`${NAVY}05`, pointerEvents:"none" }} />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            maxWidth: 1200, margin: "0 auto", width: "100%",
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,420px),1fr))", gap: 56, alignItems: "center"
          }}
        >

          {/* Left */}
          <motion.div variants={itemVariants}>
            <div>
              <Label>Enterprise Logistics</Label>
              <h1 style={{
                fontSize: "clamp(2rem,4.5vw,3.4rem)", fontWeight: 900, color: NAVY,
                lineHeight: 1.12, margin: "0 0 20px"
              }}>
                Reliable Goods Transport,{" "}
                <span style={{ color: RED }}>Truly Controlled by You</span>
              </h1>
              <p style={{ color:`${NAVY}99`, fontSize: 16, lineHeight: 1.7, maxWidth: 460, margin: "0 0 32px" }}>
                Hassle-free enterprise logistics · Centralised management · Transparent operations and full control.
              </p>
            </div>

            {/* Tags - Scrollable on mobile */}
            <div style={{
              display: "flex",
              overflowX: "auto",
              overflowY: "hidden",
              gap: 12,
              padding: "4px 0 16px",
              maxWidth: "100%",
              width: "100%",
              flexWrap: "nowrap",
              msOverflowStyle: "none",
              scrollbarWidth: "none",
              WebkitOverflowScrolling: "touch",
              position: "relative"
            }} className="hide-scrollbar">
              {TAGS.map((t, i) => (
                <span key={i} style={{
                  background: "#fff", border: `1.5px solid #00000018`, borderRadius: 100,
                  padding: "10px 22px", fontSize: 13, fontWeight: 700, color: NAVY,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: 10,
                  flexShrink: 0, whiteSpace: "nowrap"
                }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: RED, display: "inline-block", flexShrink: 0 }} />
                  {t}
                </span>
              ))}
            </div>

            {/* Phone CTA */}
            <div style={{ marginTop: 36, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <a href="tel:9667309777" style={{
                background: RED, color: "#fff", textDecoration: "none",
                padding: "12px 28px", borderRadius: 100, fontWeight: 800, fontSize: 15,
                boxShadow: `0 6px 24px #EE1C2540`, transition: "transform 0.2s, box-shadow 0.2s",
                display: "inline-block"
              }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow=`0 10px 32px #EE1C2550`; }}
                onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow=`0 6px 24px #EE1C2540`; }}
              >
                Call 9667309777 →
              </a>
              <span style={{ fontSize: 13, color:`${NAVY}60`, fontWeight: 600 }}>or fill the form →</span>
            </div>
          </motion.div>

          {/* Form card */}
          <motion.div 
            variants={itemVariants}
            style={{
              background: "#fff", borderRadius: 20, border: `1px solid #00000012`,
              padding: "clamp(24px,4%,40px)", boxShadow: "0 20px 60px rgba(0,0,0,0.08)"
            }}
          >
            <h3 style={{ fontSize: 22, fontWeight: 800, color: NAVY, margin: "0 0 4px" }}>Get a Custom Quote</h3>
            <p style={{ fontSize: 13, color: `${NAVY}60`, margin: "0 0 28px" }}>Our team responds within 2 hours.</p>

            {( [
              { placeholder: "Your Name", field: "name", type: "text" },
              { placeholder: "Company Name", field: "company", type: "text" },
              { placeholder: "Phone Number", field: "phone", type: "tel" },
              { placeholder: "Email Address", field: "email", type: "email" },
            ] as const).map(f => (
              <div key={f.field} style={{ marginBottom: 16 }}>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={formData[f.field]}
                  onChange={e => setFormData(p => ({ ...p, [f.field]: e.target.value }))}
                  style={{
                    width: "100%", padding: "13px 16px", borderRadius: 10,
                    border: `1.5px solid #00000018`, outline: "none", fontSize: 14,
                    color: NAVY, background: LIGHT, boxSizing: "border-box",
                    transition: "border-color 0.2s"
                  }}
                  onFocus={e => { e.target.style.borderColor = RED; e.target.style.background = "#fff"; }}
                  onBlur={e => { e.target.style.borderColor = `#00000018`; e.target.style.background = LIGHT; }}
                />
              </div>
            ))}

            <button
              onClick={handleSubmit}
              style={{
                width: "100%", padding: "14px", borderRadius: 100, border: "none",
                background: `linear-gradient(135deg, ${NAVY}, ${RED})`, color: "#fff",
                fontWeight: 800, fontSize: 15, cursor: "pointer", marginTop: 6,
                boxShadow: "0 6px 24px rgba(0,0,0,0.18)", transition: "transform 0.2s, box-shadow 0.2s"
              }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 10px 32px rgba(0,0,0,0.22)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 6px 24px rgba(0,0,0,0.18)"; }}
            >
              Get in Touch →
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── CLIENT MARQUEE ───────────────────────────────── */}
      <section style={{ padding: "28px 0", borderTop: `1px solid ${NAVY}0A`, borderBottom: `1px solid ${NAVY}0A`, background: "#fff" }}>
        <p style={{ textAlign:"center", fontSize:11, fontWeight:700, letterSpacing:"0.2em", color:`${NAVY}50`, textTransform:"uppercase", marginBottom:16 }}>
          Trusted by 10,000+ enterprises
        </p>
        <Marquee items={CLIENTS} />
      </section>


      {/* ── STATS ────────────────────────────────────────── */}
      <section style={{
        padding:"40px clamp(12px,4%,32px)",
        background:`linear-gradient(135deg, ${NAVY} 0%, #1a3568 50%, #EE1C25 120%)`
      }}>
        <div style={{
          maxWidth:1200, margin:"0 auto",
          display:"grid", gridTemplateColumns:"repeat(3, 1fr)",
          gap:12, alignItems:"center", justifyItems:"center"
        }}>
          {STATS.map((s,i) => <StatCard key={i} {...s} />)}
        </div>
      </section>

      {/* ── CITIES ───────────────────────────────────────── */}
      <section style={{ padding:"96px clamp(20px,6%,100px)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            style={{ textAlign:"center", marginBottom:48 }}
          >
            <motion.div variants={itemVariants}><Label>Our Footprint</Label></motion.div>
            <motion.h2 variants={itemVariants} style={{ fontSize:"clamp(1.6rem,3vw,2.6rem)", fontWeight:900, color:NAVY, margin:"0 0 12px" }}>
              Our Growing Network
            </motion.h2>
            <motion.p variants={itemVariants} style={{ fontSize:15, color:`#00000070`, maxWidth:520, margin:"0 auto" }}>
              Present in 21+ cities with a fleet of 7.5L+ driver partners — trusted by businesses big and small.
            </motion.p>
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            style={{ display:"flex", flexWrap:"wrap", gap:10, justifyContent:"center" }}
          >
            {CITIES.map((c,i) => (
              <motion.span
                key={i}
                variants={itemVariants}
                style={{
                  padding:"8px 18px", borderRadius:100, fontSize:13, fontWeight:600,
                  background:LIGHT, color:`#000000CC`, cursor:"default",
                  border:`1px solid #00000010`, transition:"background 0.2s, color 0.2s"
                }}
                onMouseEnter={e => { e.currentTarget.style.background="#EE1C25"; e.currentTarget.style.color="#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background=LIGHT; e.currentTarget.style.color=`#000000CC`; }}
              >
                {c}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section style={{ padding:"96px clamp(20px,6%,100px)", background:LIGHT }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            style={{ textAlign:"center", marginBottom:52 }}
          >
            <motion.div variants={itemVariants}><Label>Testimonials</Label></motion.div>
            <motion.h2 variants={itemVariants} style={{ fontSize:"clamp(1.6rem,3vw,2.6rem)", fontWeight:900, color:NAVY, margin:0 }}>
              Words From Happy Customers
            </motion.h2>
          </motion.div>
          <motion.div 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
             variants={containerVariants}
             style={{
               display:"grid",
               gridTemplateColumns:"repeat(auto-fit, minmax(min(100%,280px),1fr))",
               gap:24
             }}
          >
            {TESTIMONIALS.map((t,i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                style={{
                  background:"#fff", borderRadius:16, padding:28,
                  border:`1px solid #0000000E`, boxShadow:"0 4px 20px rgba(0,0,0,0.05)",
                  transition:"transform 0.25s, box-shadow 0.25s"
                }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-5px)"; e.currentTarget.style.boxShadow="0 12px 40px rgba(0,0,0,0.10)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.05)"; }}
              >
                <div style={{ color:"#F5A623", fontSize:18, marginBottom:12, letterSpacing:2 }}>★★★★★</div>
                <p style={{ fontSize:14, color:`#00000080`, lineHeight:1.7, margin:"0 0 20px", fontStyle:"italic" }}>
                  "{t.text}"
                </p>
                <div style={{ borderTop:`1px solid #00000010`, paddingTop:16 }}>
                  <div style={{ fontWeight:800, fontSize:14, color:NAVY }}>{t.name}</div>
                  <div style={{ fontSize:12, color:`#00000055`, marginTop:2 }}>{t.company}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* ── CTA BANNER ───────────────────────────────────── */}
      <section style={{
        padding:"64px clamp(20px,6%,100px)",
        background:NAVY, textAlign:"center"
      }}>
        <motion.div
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           variants={containerVariants}
        >
          <motion.p variants={itemVariants} style={{ fontSize:11, fontWeight:800, letterSpacing:"0.2em", color:`${RED}`, textTransform:"uppercase", margin:"0 0 14px" }}>
            Get in touch
          </motion.p>
          <motion.h3 variants={itemVariants} style={{ fontSize:"clamp(1.4rem,3vw,2.2rem)", fontWeight:900, color:"#fff", margin:"0 0 16px" }}>
            For Any More Queries
          </motion.h3>
          <motion.p variants={itemVariants} style={{ fontSize:15, color:"rgba(255,255,255,0.7)", margin:"0 0 28px" }}>
            Reach us at{" "}
            <a href="tel:9667309777" style={{ color:RED, fontWeight:800, textDecoration:"none" }}>9667309777</a>
            {" "}to know more and get started.
          </motion.p>
          <motion.div variants={itemVariants}>
            <a
              href="tel:9667309777"
              style={{
                display:"inline-block", background:RED, color:"#fff",
                padding:"13px 32px", borderRadius:100, fontWeight:800, fontSize:15,
                textDecoration:"none", boxShadow:`0 6px 24px #EE1C2550`,
                transition:"transform 0.2s, box-shadow 0.2s"
              }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform="none"; }}
            >
              Request a Callback →
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section style={{ padding:"96px clamp(20px,6%,100px)", background:LIGHT }}>
        <div style={{ maxWidth:720, margin:"0 auto" }}>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            style={{ textAlign:"center", marginBottom:52 }}
          >
            <motion.div variants={itemVariants}><Label>FAQ</Label></motion.div>
            <motion.h2 variants={itemVariants} style={{ fontSize:"clamp(1.6rem,3vw,2.4rem)", fontWeight:900, color:NAVY, margin:0 }}>
              Frequently Asked Questions
            </motion.h2>
          </motion.div>
          <motion.div 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
             variants={containerVariants}
          >
            {FAQS.map((f,i) => (
              <motion.div key={i} variants={itemVariants}>
                <FaqItem q={f.q} a={f.a} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer style={{
        padding:"28px clamp(20px,6%,100px)",
        borderTop:`1px solid ${NAVY}10`, textAlign:"center",
        fontSize:12, color:`${NAVY}45`
      }}>
        © 2026 KPS Carrier Enterprise · Reliable Goods Transportation
      </footer>

      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default Enterprise;