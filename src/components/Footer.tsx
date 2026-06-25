export default function Footer() {
  return (
    <footer className="bg-deepbrown text-parchment py-16 px-8 md:px-14 lg:px-20 xl:px-28">
      <div className="max-w-7xl flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
        <div>
          <p className="font-serif text-parchment text-2xl md:text-3xl mb-2 tracking-wide">
            Kedai Rempah &lsquo;78
          </p>
          <p className="text-parchment/40 font-sans text-xs tracking-[0.2em] uppercase">
            Est. 1978
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-3">
          <a
            href="#"
            className="text-parchment/55 hover:text-parchment font-sans text-sm tracking-wider transition-colors duration-150"
          >
            Instagram
          </a>
          <p className="text-parchment/30 font-sans text-xs">
            &copy; 2026 Kedai Rempah &lsquo;78. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
