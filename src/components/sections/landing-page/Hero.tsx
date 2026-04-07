import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { duration: 1.5, ease: "easeOut" } 
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-[88px] bg-white">
      {/* Cinematic Background Layer with Overlay */}
      <motion.div 
        variants={imageVariants}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 z-0"
      >
        <img 
          src="/truck-hero.png" 
          alt="Premium Logistics" 
          className="w-full h-full object-cover object-right-center scale-[1.02]"
        />
        {/* Modern Glassmorphic Overlay optimized for Right-Side Visibility */}
        <div className="absolute inset-0 bg-white/60 lg:bg-white/40 backdrop-blur-[1px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/60 to-transparent lg:bg-gradient-to-r lg:from-white lg:via-white/60 lg:to-transparent lg:w-3/4"></div>
      </motion.div>

      <div className="container mx-auto relative z-10 px-[5%] md:px-[10%] py-6 lg:py-0">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-16 items-center">
          
          {/* Content Side */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <motion.div 
              variants={itemVariants}
              className="section-tag bg-white shadow-xl shadow-brand-red/10 px-6 py-2 rounded-full mb-6 border border-brand-red/10 font-black text-[0.7rem] uppercase tracking-widest text-brand-red"
            >
              South India's Trusted Transport Partner
            </motion.div>
 
            <motion.h1 
              variants={itemVariants}
              className="text-[clamp(2.5rem,8vw,3.8rem)] mb-4 font-black text-navy leading-[1.05] tracking-tight"
            >
              Move Your <br />
              Business <span className="text-brand-red underline decoration-4 lg:decoration-8 decoration-brand-red/10 underline-offset-4 lg:underline-offset-8">Forward.</span>
            </motion.h1>
 
            <motion.p 
              variants={itemVariants}
              className="text-[1rem] lg:text-[1.1rem] font-medium text-navy/70 max-w-[480px] mb-8 leading-relaxed border-l-0 lg:border-l-4 border-brand-red pl-0 lg:pl-6 bg-white/40 lg:bg-transparent p-4 lg:p-0 rounded-2xl lg:rounded-none"
            >
              Excellence in Full Truck Load (FTL) logistics. From mini trucks to heavy-duty Taurus, we deliver reliability across South India.
            </motion.p>
 
            <motion.div 
              variants={itemVariants}
              className="flex justify-center lg:justify-start w-full"
            >
              <a 
                href="#fleet" 
                onClick={(e) => { e.preventDefault(); document.getElementById("services")?.scrollIntoView({ behavior: "smooth" }); }}
                className="btn-premium bg-navy text-white flex items-center gap-4 transition-all hover:scale-105 shadow-2xl shadow-navy/20 text-[1.1rem] px-10 py-5 rounded-2xl w-full sm:w-auto justify-center"
              >
                View Services
                <ArrowRight className="w-6 h-6" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side Instant Booking Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="hero-form-card bg-white p-6 md:p-8 rounded-[25px] shadow-[0_30px_100px_rgba(0,0,0,0.15)] border-t-[6px] border-brand-red relative overflow-hidden group max-w-[380px] sm:max-w-full lg:max-w-[380px] w-full">
               {/* Decorative Element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-1000"></div>
                
              <h4 className="relative z-10 text-[1.5rem] lg:text-[1.8rem] font-black leading-tight mb-5 text-navy text-center">
                Book Trucks, Mini <br /> 
                Trucks Instantly
              </h4>
              
              <form onSubmit={(e) => e.preventDefault()} className="relative z-10 space-y-3">
                <input type="text" placeholder="Pickup Address" required className="w-full bg-light/40 border border-navy/10 hover:border-brand-red/20 focus:border-brand-red/40 h-10 lg:h-11 rounded-xl text-[0.9rem] lg:text-[0.95rem] transition-all px-5 outline-none" />
                <input type="text" placeholder="Delivery Address" required className="w-full bg-light/40 border border-navy/10 hover:border-brand-red/20 focus:border-brand-red/40 h-10 lg:h-11 rounded-xl text-[0.9rem] lg:text-[0.95rem] transition-all px-5 outline-none" />
                <input type="tel" placeholder="Mobile Number" required className="w-full bg-light/40 border border-navy/10 hover:border-brand-red/20 focus:border-brand-red/40 h-10 lg:h-11 rounded-xl text-[0.9rem] lg:text-[0.95rem] transition-all px-5 outline-none" />
                <button type="submit" className="btn-quote h-12 !mt-5 rounded-lg transition-all hover:brightness-110 active:scale-[0.98] shadow-2xl shadow-brand-red/30 font-black text-[1rem]">
                  GET FREE QUOTE
                </button>
              </form>
              
              <div className="text-center mt-6 relative z-10">
                <p className="text-[0.6rem] lg:text-[0.65rem] uppercase tracking-[0.2em] opacity-40 font-black text-navy border-t border-navy/5 pt-5">
                  FTL Only &nbsp;|&nbsp; South India Coverage
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Hero Scroll Indicator - Only on Desktop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3 opacity-30"
      >
        <span className="stat-label text-navy">EXPLORE KPS</span>
        <div className="w-[1px] h-14 bg-gradient-to-b from-navy via-navy to-transparent"></div>
      </motion.div>
    </section>
  );
};
