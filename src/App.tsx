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
        {view === "Home" && (
          <>
            <Hero />
            <GiftPromo />
            <Steps />
            <Services />
            <About />
          </>
        )}
        {view === "For Enterprise" && <Enterprise />}
        {view === "What We Provide" && <WhatWeProvide />}
      </main>
      <Footer onViewChange={setView} />
    </div>
  );
}

export default App;
