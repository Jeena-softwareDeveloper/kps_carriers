import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./components/sections/Hero";
import { WhyUs } from "./components/sections/WhyUs";
import { FleetTable } from "./components/sections/FleetTable";
import { Services } from "./components/sections/Services";
import { Coverage } from "./components/sections/Coverage";
import { BookingForm } from "./components/sections/BookingForm";
import { About } from "./components/sections/About";
import { Steps } from "./components/sections/Steps";
import { Footer } from "./components/layout/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <Steps />
        <FleetTable />
        <Services />
        <Coverage />
        <BookingForm />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;
