import { useState, useEffect } from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  const navItems = ["Why Us", "Steps", "Fleet", "Services", "Coverage", "About"];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-[5%] transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md h-[72px] shadow-lg border-b border-navy/5" : "bg-white/80 backdrop-blur-sm h-[88px]"}`}>
        
        {/* Logo Branding */}
        <div className="nav-logo flex items-center gap-2 text-[1.6rem] font-black tracking-tighter">
          <span className="text-brand-pink">KPS</span>
          <span className="text-navy italic font-medium -ml-1">CARRIER</span>
        </div>
        
        {/* Desktop Navigation */}
        <ul className="hidden lg:flex list-none gap-[2.5rem] items-center m-0 p-0 text-navy">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(" ", "")}`}
                onClick={() => setActive(item)}
                className={`nav-link text-[0.95rem] font-bold transition-all border-b-2 py-1 ${active === item ? "border-brand-red text-brand-red" : "border-transparent text-navy/70 hover:text-brand-red"}`}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 mr-4">
             <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red">
                <Phone size={18} />
             </div>
             <div className="flex flex-col">
                <span className="text-[0.65rem] uppercase tracking-widest font-black text-navy/40">Support Hub</span>
                <a href="tel:+919942578576" className="text-navy font-black text-[0.9rem] hover:text-brand-red">+91 99425 78576</a>
             </div>
          </div>

          <a
            href="#booking"
            className="btn-premium bg-brand-red text-white px-8 py-3 transition-all hover:bg-brand-red/90 hover:scale-105 shadow-xl shadow-brand-red/20 hidden lg:flex items-center gap-2 group"
          >
            Instant Booking
            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMenu}
            className="lg:hidden p-2 text-navy hover:text-brand-red transition-colors relative z-[1100]"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay/Drawer */}
      <div className={`fixed inset-0 z-[1050] lg:hidden transition-all duration-500 ease-in-out ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
         {/* Backdrop */}
         <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={toggleMenu}></div>
         
         {/* Drawer */}
         <div className={`absolute top-0 right-0 h-full w-[80%] max-w-[340px] bg-white shadow-2xl flex flex-col p-10 transform transition-transform duration-500 ease-in-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
            <div className="mb-12 border-b border-navy/5 pb-8">
               <div className="nav-logo flex items-center gap-2 text-[1.8rem] font-black tracking-tighter">
                  <span className="text-brand-pink">KPS</span>
                  <span className="text-navy italic font-medium -ml-1">CARRIER</span>
               </div>
               <p className="text-navy/40 text-[0.75rem] font-black uppercase tracking-widest mt-4">South India Logistic Partner</p>
            </div>

            <nav className="flex flex-col gap-6">
               {navItems.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase().replace(" ", "")}`}
                    onClick={toggleMenu}
                    className="text-[1.3rem] font-extrabold text-navy hover:text-brand-red transition-all flex justify-between items-center group"
                  >
                    {item}
                    <span className="text-brand-red opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </a>
               ))}
            </nav>

            <div className="mt-auto pt-10 border-t border-navy/5 space-y-8">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-red flex items-center justify-center text-white">
                     <Phone size={24} />
                  </div>
                  <div>
                     <p className="text-[0.65rem] uppercase tracking-widest font-black text-navy/40 mb-1">Direct Helpline</p>
                     <p className="text-navy font-black text-[1.1rem]">+91 99425 78576</p>
                  </div>
               </div>
               
               <a
                  href="#booking"
                  onClick={toggleMenu}
                  className="btn-premium w-full bg-brand-red text-white py-4 flex items-center justify-center gap-3 font-black text-[1.1rem] shadow-2xl shadow-brand-red/20 active:scale-95 transition-transform"
               >
                  Get A Quote Now
               </a>
            </div>
         </div>
      </div>
    </>
  );
};
