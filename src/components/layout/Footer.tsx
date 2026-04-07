import logo from "../../assets/logo.png";

interface FooterProps {
  onViewChange?: (view: string) => void;
}

export const Footer = ({ onViewChange }: FooterProps) => {
  return (
    <footer className="section-navy py-16 lg:py-24 px-[8%] md:px-[5%] relative z-10 border-t-2 border-brand-red/20 bg-[#0a081e]">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16 lg:mb-20">
        <div className="space-y-8">
          <div className="flex items-center gap-2 transition-transform hover:scale-105">
            <img src={logo} alt="KPS Carrier Logo" className="h-14 lg:h-16 w-auto object-contain brightness-110" />
          </div>
          <p className="opacity-70 text-[0.95rem] font-medium italic">
            Reliable Full Truck Load freight logistics across South India. Serving businesses with committed fleet options from Tata Ace to 14-Wheeler Taurus.
          </p>
          <div className="section-tag bg-brand-red/10 px-4 py-3 border-l-2 border-brand-red w-fit opacity-100 mb-0 font-black text-[0.7rem] uppercase tracking-widest text-brand-red">
            South India Operations Only
          </div>
        </div>
        
        <div className="footer-col">
          <h4 className="section-tag border-b border-white/5 pb-4 mb-8 opacity-100 text-white font-black text-[0.85rem] tracking-widest uppercase">
            Navigation
          </h4>
          <ul className="list-none space-y-4 m-0 p-0 text-white/60">
            {["Why Us", "Fleet", "Services", "Coverage", "About", "Booking"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(" ", "")}`}
                  onClick={() => {
                    if (onViewChange) {
                      onViewChange("Home");
                      // Standard sections are on Home, so we switch and then scroll
                      window.scrollTo({ top: 0, behavior: "instant" });
                    }
                  }}
                  className="transition-colors hover:text-brand-red font-bold"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="footer-col">
          <h4 className="section-tag border-b border-white/5 pb-4 mb-8 opacity-100 text-white font-black text-[0.85rem] tracking-widest uppercase">
            Asset Fleet
          </h4>
          <ul className="list-none space-y-4 text-white/50 m-0 p-0 font-medium">
            {["Tata Ace (0.75T)", "Bolero Pickup (1.5T)", "407 / 11:10 Eicher", "6 Wheeler Trucks", "10 / 12 / 14 Wheeler"].map((f) => (
              <li key={f} className="hover:text-white transition-colors">{f}</li>
            ))}
          </ul>
        </div>
        
        <div className="footer-col">
          <h4 className="section-tag border-b border-white/5 pb-4 mb-8 opacity-100 text-white font-black text-[0.85rem] tracking-widest uppercase">
            Support Hub
          </h4>
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-white/70 border-b border-white/5 pb-4">
              <span className="text-[1.2rem]">📧</span>
              <a href="mailto:kpscarriers@gmail.com" className="hover:text-brand-red font-bold">kpscarriers@gmail.com</a>
            </div>
            <div className="flex items-center gap-4 text-white/70 border-b border-white/5 pb-4">
               <span className="text-[1.2rem]">📞</span>
               <a href="tel:+919942578576" className="hover:text-brand-red font-bold">+91 99425 78576</a>
            </div>
            <div className="pt-6">
              <a href="https://wa.me/919942578576" className="bg-[#25D366] text-white px-8 py-3 rounded-xl no-underline hover:scale-105 shadow-xl shadow-green-500/10 inline-block font-black tracking-wide">
                💬 &nbsp; WhatsApp Reach
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom border-t border-white/5 pt-[3rem] flex flex-col md:flex-row justify-between items-center opacity-40 gap-6 md:gap-0 tracking-widest text-[0.75rem] font-black uppercase text-white">
        <p>&copy; 2026 <span className="text-brand-pink font-bold uppercase">KPS</span> <span className="text-white italic font-bold">Carrier</span> &nbsp;|&nbsp; South India Logistics</p>
        <p className="bg-white/5 px-4 py-2 rounded-lg border border-white/10 italic normal-case tracking-normal">FTL Specialist &nbsp;|&nbsp; Asset-Based</p>
      </div>
    </footer>
  );
};
