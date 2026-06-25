const items = [
  {
    name: "Kopi Hitam Tua",
    desc: "Robusta pilihan, diseduh tubruk, pahit yang jujur.",
    price: "Rp 12.000",
  },
  {
    name: "Kopi Susu Rempah",
    desc: "Kopi susu dengan sentuhan kayu manis dan cengkeh.",
    price: "Rp 18.000",
  },
  {
    name: "Es Kopi Kampung",
    desc: "Kopi dingin dengan gula aren asli.",
    price: "Rp 20.000",
  },
  {
    name: "Teh Tarik Rempah '78",
    desc: "Resep sejak hari pertama buka.",
    price: "Rp 15.000",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-parchment py-24 px-8 md:px-14 lg:px-20 xl:px-28">
      <div className="max-w-3xl">
        <p className="text-amber text-xs tracking-[0.25em] uppercase mb-4 font-sans">
          Menu
        </p>
        <h2 className="font-serif text-deepbrown text-4xl md:text-5xl lg:text-[3.25rem] tracking-tight mb-16">
          Yang Kami Sajikan
        </h2>

        <div className="divide-y divide-deepbrown/10">
          {items.map((item) => (
            <div
              key={item.name}
              className="py-8 flex items-start justify-between gap-10"
            >
              <div className="min-w-0">
                <h3 className="font-serif text-deepbrown text-xl md:text-2xl mb-2 leading-snug">
                  {item.name}
                </h3>
                <p className="text-mochbrown/65 font-sans text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <span className="font-serif text-deepbrown text-lg flex-shrink-0 pt-0.5">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
