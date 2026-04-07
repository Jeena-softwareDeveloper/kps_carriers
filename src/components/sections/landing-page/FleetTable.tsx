export const FleetTable = () => {
  const fleet = [
    { type: "Tata Ace", capacity: "0.75 Ton", body: "Open / Container", use: "Intracity & Short Distance" },
    { type: "Bolero Pickup", capacity: "1.5 Ton", body: "Open / Container", use: "Quick Regional Delivery" },
    { type: "407 Eicher", capacity: "2.5 Ton", body: "Open / Container", use: "Medium Loads" },
    { type: "11:10 Eicher", capacity: "6 Ton", body: "Container / Open", use: "Bulk Logistics" },
    { type: "6 Wheeler", capacity: "12 Ton", body: "Container / Open", use: "Heavy Duty FTL" },
    { type: "Taurus 10-14W", capacity: "16-25 Ton", body: "Open / Container", use: "Max Capacity Freight" }
  ];

  return (
    <section id="fleet" className="section-white py-16 lg:py-24 px-[5%] lg:px-[8%] relative bg-[#f8f9fa]">
      <div className="section-tag text-center lg:text-left">
        Vehicle Options
      </div>
      <h2 className="text-[clamp(1.8rem,5vw,2.5rem)] mb-[1rem] font-extrabold text-navy text-center lg:text-left leading-tight">
        Diverse Fleet For<br />Every Business Load.
      </h2>
      <p className="subtext-premium border-l-0 lg:border-l-4 border-brand-red pl-0 lg:pl-6 text-center lg:text-left mx-auto lg:mx-0">
        From intra-city mini trucks to long-haul heavy-duty Taurus, we have the right vehicle for your freight size.
      </p>

      {/* Responsive Horizontal Scroll Hint */}
      <div className="lg:hidden flex items-center justify-center gap-2 mt-8 opacity-40 animate-pulse">
          <span className="text-[0.65rem] font-black uppercase tracking-widest">Swipe Left to view more</span>
          <span className="text-[1.2rem]">⟷</span>
      </div>

      <div className="fleet-table-wrap mt-6 lg:mt-[3.5rem] overflow-x-auto rounded-xl shadow-2xl shadow-navy/5 border border-navy/10 bg-white">
        <table className="w-full text-left border-collapse min-w-[700px] lg:min-w-0">
          <thead className="bg-navy text-white">
            <tr>
              <th className="p-[1.2rem] lg:p-[1.5rem] font-extrabold uppercase tracking-widest text-[0.7rem] lg:text-[0.75rem]">Vehicle Type</th>
              <th className="p-[1.2rem] lg:p-[1.5rem] font-extrabold uppercase tracking-widest text-[0.7rem] lg:text-[0.75rem]">Load Capacity</th>
              <th className="p-[1.2rem] lg:p-[1.5rem] font-extrabold uppercase tracking-widest text-[0.7rem] lg:text-[0.75rem]">Body Options</th>
              <th className="p-[1.2rem] lg:p-[1.5rem] font-extrabold uppercase tracking-widest text-[0.7rem] lg:text-[0.75rem]">Primary Use Case</th>
            </tr>
          </thead>
          <tbody className="text-navy text-[0.9rem] lg:text-[0.95rem]">
            {fleet.map((f, i) => (
              <tr key={i} className={`border-b border-navy/5 transition-colors hover:bg-brand-red/5 cursor-default group`}>
                <td className="p-[1.2rem] lg:p-[1.5rem] font-bold group-hover:text-brand-red transition-colors">{f.type}</td>
                <td className="p-[1.2rem] lg:p-[1.5rem]">{f.capacity}</td>
                <td className="p-[1.2rem] lg:p-[1.5rem] italic">{f.body}</td>
                <td className="p-[1.2rem] lg:p-[1.5rem] opacity-80">{f.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 text-center">
          <p className="text-[0.65rem] lg:text-[0.75rem] uppercase tracking-widest text-brand-red/60 font-black">
              Full Truck Load (FTL) Specialist &nbsp;|&nbsp; Asset-Based Operations
          </p>
      </div>
    </section>
  );
};
