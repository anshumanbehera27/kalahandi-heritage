const PILLARS = [
  {
    index: "01",
    title: "Authentic Cuisine",
    body: "Modern Odia recipes crafted with heritage technique.",
  },
  {
    index: "02",
    title: "Expert Chefs",
    body: "Master culinary craft honoured across generations.",
  },
  {
    index: "03",
    title: "Premium Ambience",
    body: "Regal fine-dining under carved teak and brass.",
  },
  {
    index: "04",
    title: "Unforgettable Experience",
    body: "Warm heritage hospitality in every detail.",
  },
];

export function PillarsRow() {
  return (
    <section className="border-y border-edge bg-panel py-16">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <p className="mb-8 text-center font-sans text-[10px] uppercase tracking-[0.3em] text-gold">
          ✦ · ❖ · ✦ &nbsp; Heritage, crafted for the modern soul &nbsp; ✦ · ❖ · ✦
        </p>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <div key={p.index} className="flex flex-col gap-2">
              <span className="font-editorial text-sm italic text-gold">
                {p.index}
              </span>
              <h3 className="font-display text-xl text-paper">{p.title}</h3>
              <p className="font-sans text-sm leading-relaxed text-muted">
                {p.body}
              </p>
              <span className="mt-1 font-sans text-[10px] uppercase tracking-[0.25em] text-ember">
                Heritage quality
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
