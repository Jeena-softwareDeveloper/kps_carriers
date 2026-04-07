import { useState, useEffect } from "react";
import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./components/sections/landing-page/Hero";
import { Services } from "./components/sections/landing-page/Services";
import { About } from "./components/sections/landing-page/About";
import { Steps } from "./components/sections/landing-page/Steps";
import { GiftPromo } from "./components/sections/landing-page/GiftPromo";
import { Enterprise } from "./components/sections/enterprise/Enterprise";
import { WhatWeProvide } from "./components/sections/provide/WhatWeProvide";
import { Footer } from "./components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [view, setView] = useState("Home");
  
  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [view]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar activeView={view} onViewChange={setView} />
      <main>
        <AnimatePresence mode="wait">
          {view === "Home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
            >
              <Hero />
              <GiftPromo />
              <Steps />
              <Services />
              <About />
            </motion.div>
          )}
          {view === "For Enterprise" && (
            <motion.div
              key="enterprise"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
            >
              <Enterprise />
            </motion.div>
          )}
          {view === "What We Provide" && (
            <motion.div
              key="provide"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
            >
              <WhatWeProvide />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer onViewChange={setView} />
    </div>
  );
}

export default App;
