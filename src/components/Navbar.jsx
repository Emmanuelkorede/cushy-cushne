import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Menu", to: "/menu" },
    { label: "Order", to: "/order" },
  ];

  const isTransparent = isHome && !scrolled && !menuOpen;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Nunito:wght@400;600;700;800;900&display=swap');
      `}</style>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent py-5"
            : "bg-white shadow-md shadow-orange-100/60 py-3"
        }`}
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        <div className="max-w-5xl mx-auto px-5 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-orange-500 rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200">
              <span className="text-white font-black text-sm">CC</span>
            </div>
            <span
              className={`font-black text-xl tracking-tight transition-colors duration-300 ${
                isTransparent ? "text-white" : "text-gray-900"
              }`}
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Cushy Cuisine
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-full font-bold text-sm transition-all duration-200 ${
                    active
                      ? "bg-orange-500 text-white shadow-md"
                      : isTransparent
                      ? "text-white/80 hover:text-white hover:bg-white/20"
                      : "text-gray-600 hover:text-orange-500 hover:bg-orange-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <a
              href="https://t.me/Cushycuisine"
              target="_blank"
              rel="noreferrer"
              className="ml-3 bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-lg transition-all duration-200 flex items-center gap-2"
            >
              <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.14-.26.26-.544.26l.195-2.923 5.324-4.811c.23-.205-.05-.318-.36-.112L6.446 13.62l-2.83-.883c-.615-.192-.628-.615.128-.91l11.07-4.262c.513-.186.96.12.78.656z" />
              </svg>
              Chat Us
            </a>
          </div>

          <div className="flex sm:hidden items-center gap-3">
            <Link
              to="/order"
              className="bg-orange-500 text-white font-bold text-sm px-4 py-2 rounded-full shadow-md active:scale-95 transition-all"
            >
              Order
            </Link>
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`p-2 rounded-xl transition-colors duration-200 ${
                isTransparent
                  ? "text-white hover:bg-white/20"
                  : "text-gray-700 hover:bg-orange-50"
              }`}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div
          className={`sm:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white border-t border-orange-100 px-5 py-4 space-y-2 shadow-lg">
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-base transition-all duration-200 ${
                    active
                      ? "bg-orange-500 text-white"
                      : "text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                  }`}
                >
                  {link.label === "Home" && "🏠"}
                  {link.label === "Menu" && "🍛"}
                  {link.label === "Order" && "📋"}
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <a
              href="https://t.me/Cushycuisine"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-base bg-sky-500 text-white mt-1"
            >
              💬 <span>Telegram Us</span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}