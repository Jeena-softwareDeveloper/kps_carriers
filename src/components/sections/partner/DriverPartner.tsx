import { motion } from "framer-motion";
import { UserPlus, Wallet, Shield, CalendarCheck, MapPinned, Award } from "lucide-react";

export const DriverPartner = () => {
  const benefits = [
    {
      title: "Guaranteed Load Volume",
      desc: "Our high-density route network in South India ensures you never wait for a load. Get consistent FTL trips directly from our enterprise channel.",
      icon: <Wallet className="text-brand-red" size={32} />
    },
    {
      title: "Fair & Fast Payments",
      desc: "Experience 100% transparent settlement systems. Receive payments within 48 hours of POD submission. No broker cuts, no hidden deductions.",
      icon: <CalendarCheck className="text-navy" size={32} />
    },
    {
      title: "Safety & Compliance",
      desc: "Join a community that values safety. Benefit from vehicle maintenance support, driver welfare programs, and transit insurance options.",
      icon: <Shield className="text-brand-red" size={32} />
    },
    {
      title: "Smart Network Access",
      desc: "Access our ecosystem through a simple digital interface. Manage trips, submit PODs, and track payments effortlessly.",
      icon: <MapPinned className="text-navy" size={32} />
    }
  ];

  return (
    <div className="pt-[80px] bg-white">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 px-[5%] overflow-hidden bg-gray-50">
        <div className="absolute inset-0 opacity-5">
           <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <pattern id="grid-dots" width="40" height="40" patternUnits="userSpaceOnUse">
                 <circle cx="2" cy="2" r="1.5" fill="#1A237E" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid-dots)" />
           </svg>
        </div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-red/10 border border-brand-red/20 mb-6">
              <UserPlus size={16} className="text-brand-red" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-red">Network Partnership</span>
            </div>
            <h1 className="text-[clamp(2.5rem,7vw,4rem)] font-black text-navy leading-[1.05] tracking-tight mb-8">
              Grow Your Fleet <br />
              With <span className="text-brand-red">Confidence.</span>
            </h1>
            <p className="text-lg text-navy/60 leading-relaxed mb-10 max-w-[540px]">
              KPS Carriers is South India's premium FTL ecosystem for vehicle owners and logistics entrepreneurs. Partner with us to access blue-chip enterprise clients and consistent load volumes.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-navy text-white rounded-xl font-bold hover:scale-105 transition-transform shadow-xl shadow-navy/20">
                Partner Now
              </button>
              <button className="px-8 py-4 bg-white text-navy border border-navy/10 rounded-xl font-bold hover:bg-navy/5 transition-all">
                View Requirements
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6 relative">
             <div className="space-y-6">
                <div className="aspect-square rounded-3xl bg-brand-red/5 p-8 flex flex-col justify-end border border-brand-red/10">
                   <div className="text-4xl font-black text-brand-red mb-2">500+</div>
                   <div className="text-xs font-bold uppercase tracking-widest text-navy/40">Active Partners</div>
                </div>
                <div className="aspect-[4/5] rounded-3xl bg-navy p-8 flex flex-col justify-end">
                   <div className="text-3xl font-black text-white mb-2">48h</div>
                   <div className="text-xs font-bold uppercase tracking-widest text-white/40">Payout Speed</div>
                </div>
             </div>
             <div className="space-y-6 pt-12">
                <div className="aspect-[4/5] rounded-3xl bg-gray-200 p-8 flex flex-col justify-end">
                   <div className="text-3xl font-black text-navy mb-2">100%</div>
                   <div className="text-xs font-bold uppercase tracking-widest text-navy/40">Digital PODs</div>
                </div>
                <div className="aspect-square rounded-3xl bg-white shadow-2xl p-8 flex flex-col justify-end border border-navy/5">
                   <div className="text-3xl font-black text-navy mb-2">24/7</div>
                   <div className="text-xs font-bold uppercase tracking-widest text-navy/40">Partner Support</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Benefits Content */}
      <section className="py-20 lg:py-32 px-[5%]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
            <div className="max-w-[600px]">
              <h2 className="text-3xl lg:text-5xl font-black text-navy mb-6">Why Partner with us?</h2>
              <p className="text-navy/60">
                We're committed to the growth and success of our driver partners. By providing professional business standard freight, we ensure the longevity and profitability of your vehicle assets.
              </p>
            </div>
            <div className="flex gap-4">
               <div className="w-12 h-12 rounded-full border-2 border-navy/10 flex items-center justify-center text-navy/20 cursor-not-allowed">←</div>
               <div className="w-12 h-12 rounded-full border-2 border-brand-red flex items-center justify-center text-brand-red cursor-pointer hover:bg-brand-red hover:text-white transition-colors">→</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-white rounded-3xl border border-navy/5 shadow-lg shadow-navy/[0.02] flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-navy mb-4">{item.title}</h3>
                <p className="text-navy/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Steps */}
      <section className="py-20 bg-navy px-[5%] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-20 items-center">
            <div>
              <h2 className="text-3xl lg:text-5xl font-black mb-12">Getting Started in 24 Hours</h2>
              <div className="space-y-10">
                {[
                  { step: "01", title: "Document Submission", desc: "Digital verification of RC, Insurance, and Permit." },
                  { step: "02", title: "Vehicle Quality Check", desc: "On-site or digital inspection of fleet standards." },
                  { step: "03", title: "Active Deployment", desc: "Immediate access to load listings and enterprise planning." }
                ].map((s, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="text-4xl lg:text-5xl font-black text-white/10 group-hover:text-brand-red/40 transition-colors">{s.step}</div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{s.title}</h4>
                      <p className="text-white/50">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white/5 p-10 rounded-[40px] border border-white/10 relative">
               <Award className="text-brand-red absolute -top-8 -right-8" size={80} />
               <h3 className="text-2xl font-bold mb-6 italic">"The most transparent payment cycle in South India."</h3>
               <p className="text-white/40 text-sm leading-relaxed mb-8">
                 We've built our reputation on trust. Our driver partners are the backbone of our operations, and we ensure their financial health through unit-based pricing and instant settlements.
               </p>
               <button className="w-full py-4 bg-brand-red text-white font-bold rounded-2xl">
                 Apply to Partner
               </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
