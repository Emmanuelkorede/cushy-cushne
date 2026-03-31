import { Link } from "react-router";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Nunito:wght@400;600;700;800;900&display=swap');
      `}</style>

      <footer
        className="bg-gray-900 text-white"
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-5 py-8">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-1">
                Ready to eat?
              </p>
              <p
                className="text-white font-black text-2xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Order in seconds. 🍛
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link
                to="/menu"
                className="bg-white text-orange-600 font-black text-sm px-6 py-3 rounded-2xl text-center shadow-lg active:scale-95 transition-all hover:bg-orange-50"
              >
                🍽️ Browse Menu
              </Link>
              <a
                href="https://t.me/Cushycuisine"
                target="_blank"
                rel="noreferrer"
                className="bg-sky-500 hover:bg-sky-600 text-white font-black text-sm px-6 py-3 rounded-2xl text-center shadow-lg active:scale-95 transition-all"
              >
                💬 Chat on Telegram
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-5 py-12 grid grid-cols-1 sm:grid-cols-3 gap-10">

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                <span className="text-white font-black text-sm">CC</span>
              </div>
              <span
                className="text-white font-black text-xl tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Cushy Cuisine
              </span>
            </div>

            <p className="text-gray-400 text-sm font-semibold leading-relaxed">
              Sweetness with all the extras. Hot, fresh Nigerian food delivered
              to your door anywhere in Ile-Ife & Environs.
            </p>

            <div className="inline-flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-full px-4 py-2 w-fit">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0" />
              <span className="text-gray-300 text-xs font-bold">
                Delivering in Ile-Ife & Environs
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-orange-400 font-black text-xs uppercase tracking-widest">
              Quick Links
            </p>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "🏠 Home",      to: "/" },
                { label: "🍛 Menu",      to: "/menu" },
                { label: "📋 Order",     to: "/order" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-gray-400 hover:text-orange-400 font-bold text-sm transition-colors duration-200 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-orange-400 font-black text-xs uppercase tracking-widest">
              Contact Us
            </p>

            <div className="flex flex-col gap-3">
              <a
                href="https://t.me/Cushycuisine"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-9 h-9 bg-gray-800 border border-gray-700 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:border-sky-400 transition-colors">
                  <svg className="w-4 h-4 text-sky-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.14-.26.26-.544.26l.195-2.923 5.324-4.811c.23-.205-.05-.318-.36-.112L6.446 13.62l-2.83-.883c-.615-.192-.628-.615.128-.91l11.07-4.262c.513-.186.96.12.78.656z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">
                    Telegram
                  </p>
                  <p className="text-white font-bold text-sm group-hover:text-sky-400 transition-colors">
                    @Cushycuisine
                  </p>
                </div>
              </a>

              <a
                href="https://instagram.com/cushycuisineng"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-9 h-9 bg-gray-800 border border-gray-700 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:border-orange-500 transition-colors">
                  <svg className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">
                    Instagram
                  </p>
                  <p className="text-white font-bold text-sm group-hover:text-orange-400 transition-colors">
                    @cushycuisineng
                  </p>
                </div>
              </a>

              <a
                href="https://facebook.com/CushyCuisine"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-9 h-9 bg-gray-800 border border-gray-700 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:border-orange-500 transition-colors">
                  <svg className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">
                    Facebook
                  </p>
                  <p className="text-white font-bold text-sm group-hover:text-orange-400 transition-colors">
                    CushyCuisine
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 px-5 py-5">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-gray-600 text-xs font-semibold text-center sm:text-left">
              © {year} Cushy Cuisine. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs font-semibold text-center sm:text-right">
              Made with ❤️ for students in Ile-Ife
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}