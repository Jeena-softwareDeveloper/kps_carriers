import { useState } from "react";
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
      <Footer />
    </div>
  );
}

export default App;
