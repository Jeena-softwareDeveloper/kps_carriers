import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, MapPin, CreditCard, ChevronRight, Sparkles } from "lucide-react";

const features = [
  {
    id: 1,
    title: "Asset-Based Reliability",
    desc: "Direct access to our 500+ owned fleet. We manage the entire lifecycle of your shipment from pick-up to delivery, eliminating middleman risks and ensuring 100% vehicle availability for your critical FTL needs.",
    icon: <Shield size={28} />,
    color: "from-[#1A237E] to-[#3949AB]",
    accent: "#3949AB",
    tag: "Security",
    metric: "500+",
    metricLabel: "Owned Fleet"
  },
  {
    id: 2,
    title: "Smart Visibility",
    desc: "Stay ahead with our 24/7 GPS-enabled tracking ecosystem. Receive automated milestone notifications, live location sharing for your customers, and predictive delay alerts that keep your operations running smoothly.",
    icon: <MapPin size={28} />,
    color: "from-[#EF1D26] to-[#FF5252]",
    accent: "#FF5252",
    tag: "Tracking",
    metric: "24/7",
    metricLabel: "Live Tracking"
  },
  {
    id: 3,
    title: "Financial Transparency",
    desc: "Experience clutter-free logistics with instant digital Proof of Delivery (POD) and transparent unit-based billing. No hidden surcharges or brokerage fees—just clear, predictable invoicing.",
    icon: <CreditCard size={28} />,
    color: "from-[#00695C] to-[#009688]",
    accent: "#009688",
    tag: "Fintech",
    metric: "100%",
    metricLabel: "Transparent"
  }
];

export const GiftPromo = () => {
  const [cards, setCards] = useState(features);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleCardClick = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    const newCards = [...cards];
    const topCard = newCards.shift();
    if (topCard) {
      newCards.push(topCard);
      setCards(newCards);
    }
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section className="relative bg-white py-8 lg:py-16 px-[5%] lg:px-[10%] overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-white"
          style={{
            background: `
              radial-gradient(circle at 20% 30%, rgba(26,35,126,0.03) 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, rgba(239,29,38,0.04) 0%, transparent 50%),
              radial-gradient(circle at 40% 80%, rgba(0,105,92,0.03) 0%, transparent 50%),
              linear-gradient(135deg, #ffffff 0%, #f8f9fc 100%)
            `
          }}
        />
        
        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] rounded-full bg-gradient-to-r from-navy/8 to-brand-red/8 blur-3xl"
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute bottom-[-30%] right-[-10%] w-[70%] h-[70%] rounded-full bg-gradient-to-l from-teal-500/10 to-navy/10 blur-3xl"
          animate={{
            x: [0, -40, 20, 0],
            y: [0, 30, -20, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        <motion.div
          className="absolute top-[40%] left-[30%] w-[40%] h-[40%] rounded-full bg-brand-red/5 blur-3xl"
          animate={{
            x: [0, 20, -30, 0],
            y: [0, -30, 20, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              backgroundColor: i % 3 === 0 ? "#EF1D26" : i % 3 === 1 ? "#1A237E" : "#00695C",
              opacity: 0.15,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0, 30, 0],
              x: [0, 20, -10, -20, 0],
              opacity: [0.1, 0.25, 0.1],
            }}
            transition={{
              duration: 8 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}

        {/* Animated grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-navy"/>
            </pattern>
            <pattern id="dot-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="currentColor" className="text-navy"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <rect width="100%" height="100%" fill="url(#dot-grid)" />
        </svg>

        {/* Mouse-following glow */}
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full bg-gradient-to-r from-brand-red/10 to-navy/10 blur-3xl pointer-events-none"
          animate={{
            x: mousePosition.x - 150,
            y: mousePosition.y - 150,
          }}
          transition={{
            type: "spring",
            damping: 30,
            stiffness: 200,
            mass: 0.5,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-24 items-center relative z-10">
        
        {/* Text Content */}
        <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-navy/10 shadow-sm">
            <Sparkles size={16} className="text-brand-red" />
            <span className="text-xs font-semibold uppercase tracking-wider text-navy/70">Premium Experience</span>
          </div>
          
          <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-bold text-navy leading-[1.1] tracking-tight">
            Digital Logistics,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-[#FF8A80]">
              Simplified
            </span> for You.
          </h2>

          <p className="text-navy/60 text-[1.05rem] lg:text-[1.15rem] leading-relaxed max-w-[540px] mx-auto lg:mx-0">
            KPS Carriers is your strategic logistics partner in South India. Our tech-first approach combined with decades of operational excellence ensures that your goods move faster, safer, and more economically. Whether it's a critical industrial shipment or last-mile distribution, we handle your scale with ease.
          </p>

          <div className="grid grid-cols-2 gap-4 text-left max-w-[500px] mx-auto lg:mx-0 py-2">
            {[
              "Real-time FTL Visibility",
              "100% Asset-Based Fleet",
              "Automated Milestone Alerts",
              "Direct-to-Client Pricing"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-bold text-navy/40">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-red/40" />
                {item}
              </div>
            ))}
          </div>
{/* 
          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
            <button 
              onClick={handleCardClick}
              className="group flex items-center justify-center gap-3 px-6 py-3 bg-navy text-white rounded-full font-semibold hover:bg-navy/90 transition-all duration-300 shadow-lg shadow-navy/20 hover:shadow-xl hover:shadow-navy/30 hover:-translate-y-0.5"
            >
              <span>Explore Features</span>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex items-center gap-2 text-sm text-navy/40">
              <div className="w-8 h-px bg-navy/20" />
              <span>Tap card to cycle</span>
            </div>
          </div> */}
        </div>

        {/* Interactive Card Stack */}
        <div 
          className="relative h-[360px] lg:h-[460px] flex items-center justify-center cursor-pointer perspective-1000"
          onClick={handleCardClick}
        >
          <AnimatePresence mode="popLayout">
            {cards.slice(0, 3).reverse().map((card, index) => {
              const isTop = index === 2;
              const rotateValue = isTop ? 0 : index === 1 ? 2 : -2;
              
              return (
                <motion.div
                  key={card.id}
                  layout
                  initial={{ opacity: 0, scale: 0.85, y: 30, rotate: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1 - (2 - index) * 0.04, 
                    y: -(2 - index) * 18,
                    rotate: rotateValue,
                    zIndex: index + 10,
                  }}
                  exit={{ 
                    x: 400, 
                    opacity: 0, 
                    rotate: 15,
                    scale: 0.85,
                    transition: { 
                      duration: 0.45, 
                      ease: [0.32, 0.72, 0, 1],
                      type: "tween"
                    }
                  }}
                  transition={{ 
                    layout: { type: "spring", stiffness: 350, damping: 35 },
                    opacity: { duration: 0.2 },
                    scale: { type: "spring", stiffness: 400, damping: 35 },
                    y: { type: "spring", stiffness: 400, damping: 35 },
                    rotate: { duration: 0.2 }
                  }}
                  whileHover={isTop ? {
                    scale: 1.02,
                    y: -20,
                    transition: { duration: 0.2 }
                  } : {}}
                  className={`absolute w-full max-w-[440px] aspect-[1.5/1] bg-gradient-to-br ${card.color} rounded-[36px] p-7 lg:p-9 flex flex-col justify-between text-white select-none will-change-transform backdrop-blur-[2px]`}
                  style={{ 
                    transformOrigin: "bottom center",
                    boxShadow: isTop 
                      ? "0 35px 60px -20px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.1) inset"
                      : "0 20px 40px -15px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05) inset"
                  }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -ml-8 -mb-8" />
                  
                  {isTop && (
                    <motion.div 
                      className="absolute inset-0 rounded-[36px] overflow-hidden pointer-events-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <div className="absolute -inset-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] animate-shine" />
                    </motion.div>
                  )}

                  <div className="flex justify-between items-start relative z-10">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-white/40 text-[0.6rem] font-black uppercase tracking-[0.2em]">{card.tag}</span>
                        {isTop && (
                          <motion.span 
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-1.5 h-1.5 rounded-full bg-white/60"
                          />
                        )}
                      </div>
                      <h3 className="text-[1.6rem] lg:text-[1.8rem] font-black leading-tight tracking-tight">
                        {card.title}
                      </h3>
                    </div>
                    <div className="w-12 h-12 lg:w-14 lg:h-14 bg-white/10 rounded-2xl backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg">
                      {card.icon}
                    </div>
                  </div>

                  <div className="space-y-4 relative z-10">
                    <p className="text-white/80 text-[0.9rem] lg:text-[1rem] font-medium leading-relaxed max-w-[280px]">
                      {card.desc}
                    </p>
                    
                    <div className="flex items-center gap-2">
                      <div className="px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full flex items-center gap-2">
                        <span className="text-xs font-black tracking-wider">{card.metric}</span>
                        <span className="text-[10px] font-medium text-white/60">{card.metricLabel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-5 right-6 flex gap-1.5 opacity-30">
                    <span className="w-1 h-1 rounded-full bg-white" />
                    <span className="w-1 h-1 rounded-full bg-white" />
                    <span className="w-1 h-1 rounded-full bg-white" />
                  </div>

                  {isTop && (
                    <motion.div 
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
                    >
                      <div className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full shadow-lg">
                        <span className="text-navy text-xs font-semibold tracking-wide">Tap to shuffle →</span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
          
          <div className="absolute -bottom-8 w-[90%] max-w-[400px] h-6 bg-navy/10 rounded-full blur-xl -z-10" />
        </div>
      </div>

      <style>{`
        @keyframes shine {
          0% { transform: translateX(-100%) skewX(-20deg); }
          20% { transform: translateX(200%) skewX(-20deg); }
          100% { transform: translateX(200%) skewX(-20deg); }
        }
        .animate-shine {
          animation: shine 4s ease-in-out infinite;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
};