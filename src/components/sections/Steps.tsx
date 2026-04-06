import { motion } from "framer-motion";

export const Steps = () => {
  const steps = [
    {
      id: 1,
      title: "Book Your Truck 🚛",
      desc: "Enter pickup & drop location for business-grade FTL logistics across South India.",
      color: "bg-brand-red/10 text-brand-red",
    },
    {
      id: 2,
      title: "Get Instant Quote 📜",
      desc: "Connect with our team for transparent pricing and vehicle confirmation within minutes.",
      color: "bg-green-50 text-green-600",
    },
    {
      id: 3,
      title: "Experience Hassle-Free Move 📍",
      desc: "Stay updated with real-time communication and live visibility of your freight movement.",
      color: "bg-blue-50 text-blue-600",
    }
  ];

  return (
    <section id="steps" className="section-white py-16 lg:py-24 px-[5%] lg:px-[8%] bg-white overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-12 lg:mb-20">
          <h2 className="text-[clamp(1.8rem,5vw,2.5rem)] font-extrabold text-navy px-4">
            Book Transport Vehicles in <span className="text-brand-red">Easy Steps</span>
          </h2>
          <p className="text-navy/50 font-bold uppercase tracking-widest text-[0.7rem] lg:text-[0.8rem] mt-3">
            Enjoy fast business delivery experience!
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          
          {/* Steps Column */}
          <div className="space-y-8 lg:space-y-12">
            {steps.map((s, i) => (
              <motion.div 
                key={s.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="flex gap-6 lg:gap-8 group"
              >
                <div className={`w-12 h-12 lg:w-16 lg:h-16 rounded-full flex items-center justify-center flex-shrink-0 text-[1.2rem] lg:text-[1.5rem] font-black transition-all ${s.color} shadow-lg group-hover:shadow-xl`}>
                  {s.id}
                </div>
                <div className="pt-1">
                  <h3 className="text-[1.2rem] lg:text-[1.4rem] font-extrabold text-navy mb-1 lg:mb-2 group-hover:text-brand-red transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-navy/60 max-w-[440px] font-medium leading-relaxed text-[0.9rem] lg:text-[1rem]">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Visual Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center lg:justify-end relative mt-12 lg:mt-0"
          >
            {/* Decorative Pulse Circles - Only on Desktop for better mobile performance */}
            <div className="absolute inset-0 hidden lg:flex items-center justify-center opacity-20 -z-10">
                <div className="w-[400px] h-[400px] border-2 border-brand-red rounded-full animate-ping"></div>
            </div>
            
            <img 
              src="/mobile-app.png" 
              alt="KPS Carriers App Mockup" 
              className="w-full max-w-[320px] lg:max-w-[440px] h-auto drop-shadow-[0_40px_80px_rgba(0,0,0,0.15)] hover:scale-102 transition-transform duration-700"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
