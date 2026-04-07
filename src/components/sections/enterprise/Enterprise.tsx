import { useState, useEffect, useRef } from "react";

/* ─── tokens ─────────────────────────────────────────── */
const RED   = "#D0292A";
const NAVY  = "#0D1B3E";
const LIGHT = "#F7F6F2";

/* ─── tiny hooks ─────────────────────────────────────── */
function useInView(threshold = 0.15): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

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

/* ─── shared animation styles ─────────────────────────── */
const fadeUp = (visible: boolean, delay = 0): React.CSSProperties => ({
  opacity: visible ? 1 : 0,
  transform: visible ? "translateY(0)" : "translateY(32px)",
  transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
});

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
function StatCard({ end, label, suffix, active }: { end: number, label: string, suffix: string, active: boolean }) {
  const val = useCountUp(end, active);
  return (
    <div style={{ textAlign: "center", padding: "0 8px" }}>
      <div style={{ fontSize: "clamp(1.5rem, 4vw, 2.8rem)", fontWeight: 900, color: "#fff", lineHeight: 1.1 }}>
        {val.toLocaleString()}{suffix}
      </div>
      <div style={{ fontSize: "clamp(10px, 2vw, 13px)", color: "rgba(255,255,255,0.7)", marginTop: 4, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</div>
    </div>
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

/* ─── Main Component ──────────────────────────────────── */
interface FormData {
  name: string;
  company: string;
  phone: string;
  email: string;
}

export const Enterprise = () => {
  const [formData, setFormData] = useState<FormData>({ name:"", company:"", phone:"", email:"" });

  const [heroRef, heroVis] = useInView(0.05);
  const [statsRef, statsVis] = useInView(0.2);
  const [citiesRef, citiesVis] = useInView(0.1);
  const [testRef, testVis] = useInView(0.1);
  const [faqRef, faqVis] = useInView(0.1);

  const handleSubmit = () => {
    alert(`Thanks ${formData.name || "there"}! We'll be in touch shortly.`);
  };

  return (
    <div style={{ background: "#fff", overflowX: "hidden" }}>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        ref={heroRef}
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

        <div style={{
          maxWidth: 1200, margin: "0 auto", width: "100%",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,420px),1fr))", gap: 56, alignItems: "center"
        }}>

          {/* Left */}
          <div>
            <div style={{ ...fadeUp(heroVis, 0) }}>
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
              ...fadeUp(heroVis, 0.15),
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
                  background: "#fff", border: `1.5px solid ${NAVY}18`, borderRadius: 100,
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
            <div style={{ ...fadeUp(heroVis, 0.25), marginTop: 36, display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <a href="tel:9667309777" style={{
                background: RED, color: "#fff", textDecoration: "none",
                padding: "12px 28px", borderRadius: 100, fontWeight: 800, fontSize: 15,
                boxShadow: `0 6px 24px ${RED}40`, transition: "transform 0.2s, box-shadow 0.2s",
                display: "inline-block"
              }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow=`0 10px 32px ${RED}50`; }}
                onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow=`0 6px 24px ${RED}40`; }}
              >
                Call 9667309777 →
              </a>
              <span style={{ fontSize: 13, color:`${NAVY}60`, fontWeight: 600 }}>or fill the form →</span>
            </div>
          </div>

          {/* Form card */}
          <div style={{
            ...fadeUp(heroVis, 0.1),
            background: "#fff", borderRadius: 20, border: `1px solid ${NAVY}12`,
            padding: "clamp(24px,4%,40px)", boxShadow: "0 20px 60px rgba(0,0,0,0.08)"
          }}>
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
                    border: `1.5px solid ${NAVY}18`, outline: "none", fontSize: 14,
                    color: NAVY, background: LIGHT, boxSizing: "border-box",
                    transition: "border-color 0.2s"
                  }}
                  onFocus={e => { e.target.style.borderColor = RED; e.target.style.background = "#fff"; }}
                  onBlur={e => { e.target.style.borderColor = `${NAVY}18`; e.target.style.background = LIGHT; }}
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
          </div>
        </div>
      </section>

      {/* ── CLIENT MARQUEE ───────────────────────────────── */}
      <section style={{ padding: "28px 0", borderTop: `1px solid ${NAVY}0A`, borderBottom: `1px solid ${NAVY}0A`, background: "#fff" }}>
        <p style={{ textAlign:"center", fontSize:11, fontWeight:700, letterSpacing:"0.2em", color:`${NAVY}50`, textTransform:"uppercase", marginBottom:16 }}>
          Trusted by 10,000+ enterprises
        </p>
        <Marquee items={CLIENTS} />
      </section>


      {/* ── STATS ────────────────────────────────────────── */}
      <section ref={statsRef} style={{
        padding:"40px clamp(12px,4%,32px)",
        background:`linear-gradient(135deg, ${NAVY} 0%, #1a3568 50%, ${RED} 120%)`
      }}>
        <div style={{
          maxWidth:1200, margin:"0 auto",
          display:"grid", gridTemplateColumns:"repeat(3, 1fr)",
          gap:12, alignItems:"center", justifyItems:"center"
        }}>
          {STATS.map((s,i) => <StatCard key={i} {...s} active={statsVis} />)}
        </div>
      </section>

      {/* ── CITIES ───────────────────────────────────────── */}
      <section ref={citiesRef} style={{ padding:"96px clamp(20px,6%,100px)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:48, ...fadeUp(citiesVis,0) }}>
            <Label>Our Footprint</Label>
            <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.6rem)", fontWeight:900, color:NAVY, margin:"0 0 12px" }}>
              Our Growing Network
            </h2>
            <p style={{ fontSize:15, color:`${NAVY}70`, maxWidth:520, margin:"0 auto" }}>
              Present in 21+ cities with a fleet of 7.5L+ driver partners — trusted by businesses big and small.
            </p>
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:10, justifyContent:"center", ...fadeUp(citiesVis,0.1) }}>
            {CITIES.map((c,i) => (
              <span
                key={i}
                style={{
                  padding:"8px 18px", borderRadius:100, fontSize:13, fontWeight:600,
                  background:LIGHT, color:`${NAVY}CC`, cursor:"default",
                  border:`1px solid ${NAVY}10`, transition:"background 0.2s, color 0.2s"
                }}
                onMouseEnter={e => { e.currentTarget.style.background=RED; e.currentTarget.style.color="#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background=LIGHT; e.currentTarget.style.color=`${NAVY}CC`; }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section ref={testRef} style={{ padding:"96px clamp(20px,6%,100px)", background:LIGHT }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:52, ...fadeUp(testVis,0) }}>
            <Label>Testimonials</Label>
            <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.6rem)", fontWeight:900, color:NAVY, margin:0 }}>
              Words From Happy Customers
            </h2>
          </div>
          <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fit, minmax(min(100%,280px),1fr))",
            gap:24
          }}>
            {TESTIMONIALS.map((t,i) => (
              <div
                key={i}
                style={{
                  ...fadeUp(testVis, i*0.12),
                  background:"#fff", borderRadius:16, padding:28,
                  border:`1px solid ${NAVY}0E`, boxShadow:"0 4px 20px rgba(0,0,0,0.05)",
                  transition:"transform 0.25s, box-shadow 0.25s"
                }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-5px)"; e.currentTarget.style.boxShadow="0 12px 40px rgba(0,0,0,0.10)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.05)"; }}
              >
                <div style={{ color:"#F5A623", fontSize:18, marginBottom:12, letterSpacing:2 }}>★★★★★</div>
                <p style={{ fontSize:14, color:`${NAVY}80`, lineHeight:1.7, margin:"0 0 20px", fontStyle:"italic" }}>
                  "{t.text}"
                </p>
                <div style={{ borderTop:`1px solid ${NAVY}10`, paddingTop:16 }}>
                  <div style={{ fontWeight:800, fontSize:14, color:NAVY }}>{t.name}</div>
                  <div style={{ fontSize:12, color:`${NAVY}55`, marginTop:2 }}>{t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── CTA BANNER ───────────────────────────────────── */}
      <section style={{
        padding:"64px clamp(20px,6%,100px)",
        background:NAVY, textAlign:"center"
      }}>
        <p style={{ fontSize:11, fontWeight:800, letterSpacing:"0.2em", color:`${RED}`, textTransform:"uppercase", margin:"0 0 14px" }}>
          Get in touch
        </p>
        <h3 style={{ fontSize:"clamp(1.4rem,3vw,2.2rem)", fontWeight:900, color:"#fff", margin:"0 0 16px" }}>
          For Any More Queries
        </h3>
        <p style={{ fontSize:15, color:"rgba(255,255,255,0.7)", margin:"0 0 28px" }}>
          Reach us at{" "}
          <a href="tel:9667309777" style={{ color:RED, fontWeight:800, textDecoration:"none" }}>9667309777</a>
          {" "}to know more and get started.
        </p>
        <a
          href="tel:9667309777"
          style={{
            display:"inline-block", background:RED, color:"#fff",
            padding:"13px 32px", borderRadius:100, fontWeight:800, fontSize:15,
            textDecoration:"none", boxShadow:`0 6px 24px ${RED}50`,
            transition:"transform 0.2s, box-shadow 0.2s"
          }}
          onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform="none"; }}
        >
          Request a Callback →
        </a>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section ref={faqRef} style={{ padding:"96px clamp(20px,6%,100px)", background:LIGHT }}>
        <div style={{ maxWidth:720, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:52, ...fadeUp(faqVis,0) }}>
            <Label>FAQ</Label>
            <h2 style={{ fontSize:"clamp(1.6rem,3vw,2.4rem)", fontWeight:900, color:NAVY, margin:0 }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div style={{ ...fadeUp(faqVis,0.1) }}>
            {FAQS.map((f,i) => <FaqItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer style={{
        padding:"28px clamp(20px,6%,100px)",
        borderTop:`1px solid ${NAVY}10`, textAlign:"center",
        fontSize:12, color:`${NAVY}45`
      }}>
        © 2025 KPS Carriers Enterprise · Reliable Goods Transportation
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