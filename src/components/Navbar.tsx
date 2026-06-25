export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-deepbrown">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 h-16 flex items-center justify-between">
        <span className="font-serif text-cream text-lg md:text-xl tracking-wide">
          Kedai Rempah &lsquo;78
        </span>
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#about"
            className="text-cream/60 hover:text-cream text-sm tracking-wider font-sans transition-colors duration-150"
          >
            Cerita Kami
          </a>
          <a
            href="#menu"
            className="text-cream/60 hover:text-cream text-sm tracking-wider font-sans transition-colors duration-150"
          >
            Menu
          </a>
          <a
            href="#location"
            className="text-cream/60 hover:text-cream text-sm tracking-wider font-sans transition-colors duration-150"
          >
            Kunjungi
          </a>
        </div>
      </div>
    </nav>
  );
}
