export default function Ambiance() {
  return (
    <section className="bg-deepbrown py-20 px-8 md:px-14 lg:px-20 xl:px-28">
      <div className="max-w-6xl mx-auto">
        {/* Mosaic — intentional color blocks, curated photo-wall feel */}
        <div className="flex gap-1.5 h-72 md:h-[26rem] mb-8">
          <div className="flex flex-col gap-1.5 flex-[3]">
            <div className="bg-mochbrown flex-[3]" />
            <div className="bg-amber flex-[2]" />
          </div>
          <div className="flex flex-col gap-1.5 flex-[2]">
            <div className="bg-cream flex-[1]" />
            <div className="bg-mochbrown flex-[3]" />
            <div className="bg-cream flex-[1]" />
          </div>
          <div className="flex flex-col gap-1.5 flex-[3]">
            <div className="bg-amber flex-[2]" />
            <div className="bg-cream flex-[1]" />
            <div className="bg-mochbrown flex-[2]" />
          </div>
          <div className="hidden md:flex flex-col gap-1.5 flex-[2]">
            <div className="bg-cream flex-[2]" />
            <div className="bg-mochbrown flex-[1]" />
            <div className="bg-amber flex-[2]" />
          </div>
          <div className="hidden lg:flex flex-col gap-1.5 flex-[1]">
            <div className="bg-amber flex-[1]" />
            <div className="bg-cream flex-[3]" />
          </div>
        </div>
        <p className="text-cream/45 font-sans text-sm md:text-base text-center italic tracking-wide">
          Datang sekali, kamu akan mengerti.
        </p>
      </div>
    </section>
  );
}
