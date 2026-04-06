import { useState } from "react";

export const BookingForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const form = e.target as HTMLFormElement;
    form.reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="booking" className="section-navy py-16 lg:py-24 px-[5%] lg:px-[8%] relative overflow-hidden bg-navy">
      <div className="section-tag text-white/50 text-center lg:text-left">
        Get Started
      </div>
      <h2 className="text-[clamp(2rem,5vw,2.5rem)] mb-[1rem] font-extrabold text-white text-center lg:text-left leading-tight">
        Request a<br />Truck Booking.
      </h2>
      <p className="subtext-premium border-l-0 lg:border-l-4 border-brand-red pl-0 lg:pl-6 text-white/90 text-center lg:text-left mx-auto lg:mx-0">
        Connect with our operations team for a reliable freight quote within 2 hours.
      </p>

      <div className="booking-layout grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 mt-12 lg:mt-[3.5rem] items-start">
        
        {/* Contact Info Column */}
        <div className="booking-info space-y-8 lg:space-y-10 order-2 lg:order-1">
          <h3 className="card-title text-brand-red font-black tracking-widest uppercase text-[0.75rem] lg:text-[0.8rem] mb-6 block border-b border-white/5 pb-4">
            Contact Hub
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {[
              { icon: "📧", title: "Email", text: "kpscarriers@gmail.com", href: "mailto:kpscarriers@gmail.com" },
              { icon: "📞", title: "Phone", text: "+91 99425 78576", href: "tel:+919942578576" },
              { icon: "🕐", title: "Hours", text: "Mon – Sat: 8:00 AM – 8:00 PM", href: null }
            ].map((item, i) => (
              <div key={i} className="info-item flex gap-4 lg:gap-[1.5rem] p-4 lg:p-0 bg-white/5 lg:bg-transparent rounded-xl lg:rounded-none border-b border-white/5 pb-0 lg:pb-8 group transition-colors hover:bg-white/10 lg:hover:bg-transparent">
                <div className="text-[1.5rem] lg:text-[1.8rem] transition-transform group-hover:scale-110 grayscale-0 lg:grayscale group-hover:grayscale-0">{item.icon}</div>
                <div>
                  <span className="text-[0.65rem] lg:text-[0.7rem] uppercase tracking-widest font-black text-white/40 block mb-1">
                    {item.title}
                  </span>
                  <p className="text-white font-bold text-[0.95rem] lg:text-[1.1rem]">
                    {item.href ? (
                      <a href={item.href} className="hover:text-brand-red transition-colors break-all">
                        {item.text}
                      </a>
                    ) : item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="https://wa.me/919942578576"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center lg:justify-start gap-[1rem] bg-[#25D366] text-white px-8 py-4 no-underline transition-all hover:scale-105 active:scale-95 w-full lg:w-fit rounded-xl font-extrabold shadow-xl shadow-green-500/10 text-[1rem] lg:text-[1.1rem]"
          >
            💬 &nbsp; WhatsApp Reach
          </a>
        </div>

        {/* Form Column */}
        <div className="form-box bg-white/5 border border-white/10 p-6 sm:p-8 lg:p-12 rounded-3xl backdrop-blur-xl relative shadow-2xl group order-1 lg:order-2">
             {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/5 rounded-full blur-2xl group-hover:bg-brand-red/10 transition-colors"></div>
          
          <form id="bookingForm" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
              <div className="form-group space-y-2">
                <label className="text-[0.7rem] lg:text-[0.75rem] uppercase tracking-widest font-black text-white/40">Company Name *</label>
                <input type="text" placeholder="Your business name" required className="w-full bg-navy/50 border border-white/10 text-white p-4 rounded-xl outline-none focus:border-brand-red transition-colors text-[0.95rem]" />
              </div>
              <div className="form-group space-y-2">
                <label className="text-[0.7rem] lg:text-[0.75rem] uppercase tracking-widest font-black text-white/40">Contact Person *</label>
                <input type="text" placeholder="Your name" required className="w-full bg-navy/50 border border-white/10 text-white p-4 rounded-xl outline-none focus:border-brand-red transition-colors text-[0.95rem]" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
              <div className="form-group space-y-2">
                <label className="text-[0.7rem] lg:text-[0.75rem] uppercase tracking-widest font-black text-white/40">Phone Number *</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" required className="w-full bg-navy/50 border border-white/10 text-white p-4 rounded-xl outline-none focus:border-brand-red transition-colors text-[0.95rem]" />
              </div>
              <div className="form-group space-y-2">
                <label className="text-[0.7rem] lg:text-[0.75rem] uppercase tracking-widest font-black text-white/40">Vehicle Required *</label>
                <select required className="w-full bg-navy border border-white/10 text-white p-4 rounded-xl outline-none appearance-none cursor-pointer focus:border-brand-red text-[0.95rem]">
                    <option value="">Select Capacity</option>
                    {["0.75 Ton (Tata Ace)", "1.5 Ton (Bolero)", "2.5 Ton (Eicher)", "6 Ton (Eicher)", "12 Ton (Truck)", "16-25 Ton (Taurus)"].map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
            </div>
            <button type="submit" className="btn-premium w-full p-4 lg:p-5 bg-brand-red text-white shadow-2xl shadow-brand-red/20 rounded-xl font-black text-[1rem] lg:text-[1.1rem] active:scale-95 transition-transform">
              Submit Inquiry
            </button>
            {submitted && <p className="text-green-400 mt-6 text-center font-bold">Request received. Our team will contact you shortly.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};
