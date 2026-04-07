import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, ChevronDown, MapPin, Phone } from "lucide-react";

interface NavbarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

import logo from "../../assets/logo.png";

export const Navbar = ({ activeView, onViewChange }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Bangalore");
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);

  const navItems = ["Home", "For Enterprise", "What We Provide"];
  const cities = ["Bangalore", "Chennai", "Erode", "Hyderabad", "Coimbatore", "Kochi", "Madurai", "Mysore", "Pondicherry"];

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
      <nav className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-[5%] transition-all duration-300 ${isScrolled ? "bg-white h-[72px] shadow-sm border-b border-navy/5" : "bg-white h-[80px]"}`}>
        
        {/* Left: Logo Branding */}
        <div className="flex-1 flex justify-start">
          <a 
            href="#" 
            onClick={(e) => { 
              e.preventDefault(); 
              onViewChange("Home"); 
              window.scrollTo({ top: 0, behavior: "instant" });
            }}
            className="flex items-center gap-2 group transition-transform hover:scale-105"
          >
            <img 
              src={logo} 
              alt="KPS Carrier Logo" 
              className="h-10 lg:h-12 w-auto object-contain"
            />
          </a>
        </div>
        
        {/* Center: Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-center flex-1">
          <ul className="flex list-none gap-[3rem] items-center m-0 p-0 text-navy">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  onClick={(e) => { 
                    e.preventDefault(); 
                    onViewChange(item); 
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`text-[0.95rem] font-bold tracking-tight transition-all py-2 border-b-2 ${activeView === item ? "border-brand-red text-brand-red" : "border-transparent text-navy/60 hover:text-brand-red hover:border-brand-red/20"}`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: City Select & Mobile Toggle */}
        <div className="flex-1 flex justify-end items-center gap-6">
          {/* Animated Contact Button */}
          <motion.a
            href="#"
            onClick={(e) => { e.preventDefault(); onViewChange("Home"); setTimeout(() => { document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" }); }, 100); }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative hidden lg:flex items-center gap-2 bg-brand-red text-white px-5 py-2.5 rounded-full font-bold text-[0.85rem] shadow-lg shadow-brand-red/20 overflow-hidden group"
          >
            {/* Pulse background element */}
            <motion.div 
              animate={{ 
                scale: [1, 1.4, 1], 
                opacity: [0.3, 0, 0.3] 
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-white/30 rounded-full"
            />
            
            <Phone size={14} className="relative z-10 animate-bounce" />
            <span className="relative z-10 font-bold uppercase tracking-wider">Contact</span>
          </motion.a>

          {/* City Select Component */}
          <div className="relative hidden lg:block">
            <button 
              onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-navy/5 transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center text-navy/40 group-hover:bg-navy/10 group-hover:text-navy transition-all">
                <MapPin size={16} />
              </div>
              <span className="text-[0.9rem] font-bold text-navy">{selectedCity}</span>
              <ChevronDown size={14} className={`text-navy/40 transition-transform ${isCityDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            {isCityDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-[220px] bg-white border border-navy/5 shadow-2xl rounded-2xl p-3 grid grid-cols-1 gap-1 animate-reveal z-[1001]">
                <p className="text-[0.65rem] uppercase tracking-widest font-black text-navy/30 px-3 py-2">Select Active City</p>
                {cities.map(city => (
                  <button
                    key={city}
                    onClick={() => {
                      setSelectedCity(city);
                      setIsCityDropdownOpen(false);
                    }}
                    className={`flex items-center justify-between w-full p-3 rounded-xl text-left text-[0.9rem] font-bold transition-all ${selectedCity === city ? "bg-brand-red text-white shadow-lg shadow-brand-red/20" : "text-navy/60 hover:bg-navy/5"}`}
                  >
                    {city}
                    {selectedCity === city && <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMenu}
            className="lg:hidden p-2 text-navy hover:bg-navy/5 rounded-full transition-all relative z-[1100]"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay/Drawer */}
      <div className={`fixed inset-0 z-[1050] lg:hidden transition-all duration-500 ease-in-out ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
         {/* Backdrop */}
         <div className="absolute inset-0 bg-navy/20 backdrop-blur-md" onClick={toggleMenu}></div>
         
         {/* Drawer */}
         <div className={`absolute top-0 right-0 h-full w-[85%] max-w-[360px] bg-white shadow-2xl flex flex-col p-8 transform transition-transform duration-500 ease-in-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
            <div className="mb-10 border-b border-navy/5 pb-8 flex items-center justify-between">
               <img src={logo} alt="KPS Logo" className="h-10 w-auto object-contain" />
            </div>

            <p className="text-[0.65rem] uppercase tracking-widest font-black text-navy/30 mb-6">Menu</p>
            <nav className="flex flex-col gap-4 mb-10">
               {navItems.map((item) => (
                  <a
                    key={item}
                    href="#"
                    onClick={(e) => { 
                       e.preventDefault(); 
                       onViewChange(item); 
                       toggleMenu(); 
                       window.scrollTo({ top: 0, behavior: "instant" });
                    }}
                    className={`text-[1.2rem] font-bold transition-all flex justify-between items-center px-6 py-4 rounded-xl ${activeView === item ? "bg-brand-red text-white" : "bg-navy/5 text-navy hover:text-navy/60"}`}
                  >
                    {item}
                    <ChevronDown className="-rotate-90 text-navy/20" size={18} />
                  </a>
               ))}
            </nav>

            <p className="text-[0.65rem] uppercase tracking-widest font-black text-navy/30 mb-6">Current City</p>
            <div className="grid grid-cols-1 gap-3 overflow-y-auto pr-2 no-scrollbar">
               {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      setSelectedCity(city);
                      toggleMenu();
                    }}
                    className={`flex items-center justify-between w-full px-6 py-4 rounded-xl text-left text-[1rem] font-bold transition-all ${selectedCity === city ? "bg-brand-red text-white shadow-lg shadow-brand-red/20" : "bg-navy/5 text-navy/60"}`}
                  >
                    {city}
                    {selectedCity === city && <MapPin size={16} />}
                  </button>
               ))}
            </div>

            <div className="mt-auto pt-8 border-t border-navy/5">
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); onViewChange("Home"); toggleMenu(); setTimeout(() => { document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" }); }, 100); }}
                  className="w-full bg-navy text-white py-4 rounded-xl flex items-center justify-center gap-3 font-bold text-[1rem] active:scale-95 transition-transform"
                >
                  Contact Business
                </a>
            </div>
         </div>
      </div>
    </>
  );
};
