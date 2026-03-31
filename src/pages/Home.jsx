// pages/Home.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MENU_PACKS } from "../components/MenuCard";

export default function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const highlights = [
    { icon: "⚡", title: "Fast Delivery",      desc: "Anywhere in Ile-Ife & environs"  },
    { icon: "💰", title: "Student Prices",     desc: "Packs starting at just ₦2,200"   },
    { icon: "🍗", title: "Always Fresh",       desc: "Hot, peppered & made daily"       },
    { icon: "📱", title: "Telegram Ordering",  desc: "No apps. No stress. Just chat."  },
  ];

  const steps = [
    { n: "01", emoji: "🍱", title: "Pick your pack",   desc: "Choose from 5 delicious packs on the menu." },
    { n: "02", emoji: "✨", title: "Add your extras",  desc: "Coleslaw, sausage, extra plantain & more."   },
    { n: "03", emoji: "💬", title: "Order on Telegram",desc: "We get your message & deliver to your door." },
  ];

  return (
    <div
      className="min-h-screen bg-[#FFFBF0] overflow-x-hidden"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=Nunito:wght@400;600;700;800;900&display=swap');

        :root {
          --orange: #f97316;
          --orange-dark: #ea580c;
          --amber: #fbbf24;
          --cream: #FFFBF0;
          --green: #22c55e;
          --telegram: #0088cc;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes floatA {
          0%, 100% { transform: translateY(0px)  rotate(-2deg); }
          50%       { transform: translateY(-12px) rotate(2deg);  }
        }
        @keyframes floatB {
          0%, 100% { transform: translateY(0px)  rotate(1deg);  }
          50%       { transform: translateY(-8px) rotate(-2deg); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }

        .fade-up   { animation: fadeUp 0.65s ease forwards; }
        .fade-in   { animation: fadeIn 0.8s  ease forwards; }
        .d1 { animation-delay: 0.1s;  opacity: 0; }
        .d2 { animation-delay: 0.25s; opacity: 0; }
        .d3 { animation-delay: 0.4s;  opacity: 0; }
        .d4 { animation-delay: 0.55s; opacity: 0; }
        .d5 { animation-delay: 0.7s;  opacity: 0; }

        .float-a { animation: floatA 5s ease-in-out infinite; }
        .float-b { animation: floatB 4s ease-in-out infinite; }

        .marquee-track { animation: marquee 22s linear infinite; }

        .shimmer-btn {
          background: linear-gradient(90deg, var(--orange), var(--amber), var(--orange));
          background-size: 200% auto;
          animation: shimmer 2.5s linear infinite;
        }

        .blob-1 {
          border-radius: 62% 38% 46% 54% / 60% 44% 56% 40%;
        }
        .blob-2 {
          border-radius: 40% 60% 54% 46% / 38% 62% 38% 62%;
        }

        .pack-card:hover .pack-arrow { transform: translateX(4px); }
        .pack-arrow { transition: transform 0.2s ease; }
      `}</style>

      {/* ─── NAVBAR ─────────────────────────────────────── */}
      <Navbar />

      {/* ─── HERO ───────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-orange-700 via-orange-500 to-amber-400 px-5 pt-28 pb-20">
        
        {/* Decorative blobs */}
        <div className="absolute top-16 right-[-80px] w-80 h-80 bg-orange-400/40 blob-1 pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[-60px] w-64 h-64 bg-amber-300/40 blob-2 pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-white/5 blob-1 pointer-events-none" />

        {/* Floating emoji decorations */}
        <span className="absolute top-32 right-8 text-4xl float-a select-none pointer-events-none opacity-70">🍗</span>
        <span className="absolute top-1/2 right-5 text-3xl float-b select-none pointer-events-none opacity-60">🌶️</span>
        <span className="absolute bottom-32 left-5 text-4xl float-a select-none pointer-events-none opacity-60" style={{ animationDelay: "1.2s" }}>🍛</span>

        <div className="relative max-w-lg mx-auto w-full">
          {/* Live badge */}
          <div className={`fade-up d1 inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-4 py-2 mb-6 w-fit`}>
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0" />
            <span className="text-white text-sm font-bold">
              Delivering in Ile-Ife & Environs
            </span>
          </div>

          {/* Headline */}
          <h1
            className="fade-up d2 text-[3.4rem] sm:text-7xl font-black text-white leading-[0.95] mb-3 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Sweetness
          </h1>
          <h1
            className="fade-up d3 text-[3.4rem] sm:text-7xl font-black leading-[0.95] mb-6 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="text-amber-200">with all the </span>
            <span className="text-white italic">Extras.</span>
          </h1>

          {/* Subtext */}
          <p className="fade-up d4 text-orange-100 text-lg font-semibold leading-relaxed mb-8 max-w-sm">
            Hot jollof, fried rice, plantains & your favourite proteins —
            delivered straight to your door.
          </p>

          {/* CTA buttons */}
          <div className="fade-up d5 flex flex-col sm:flex-row gap-3">
            <Link
              to="/menu"
              className="flex-1 shimmer-btn text-white font-black text-lg py-4 rounded-2xl text-center shadow-2xl shadow-orange-900/40 active:scale-95 transition-transform duration-150"
            >
              🍽️ See the Menu
            </Link>
            <a
              href="https://t.me/Cushycuisine"
              target="_blank"
              rel="noreferrer"
              className="flex-1 bg-sky-500 hover:bg-sky-600 text-white font-black text-lg py-4 rounded-2xl text-center shadow-2xl shadow-sky-900/30 active:scale-95 transition-all duration-150"
            >
              💬 Telegram Us
            </a>
          </div>
        </div>

        {/* Hero food card */}
        <div className="relative max-w-lg mx-auto w-full mt-10 fade-in d5">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/30 border-[3px] border-white/20">
            <img
              src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80"
              alt="Delicious Nigerian food from Cushy Cuisine"
              className="w-full h-60 object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <div>
                <p className="text-white/70 text-xs font-bold uppercase tracking-widest">Starting from</p>
                <p className="text-white font-black text-3xl leading-none">₦2,200</p>
              </div>
              <Link
                to="/menu"
                className="bg-orange-500 hover:bg-orange-600 text-white font-black text-sm px-4 py-2.5 rounded-xl shadow-lg active:scale-95 transition-all"
              >
                Order Now →
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
          <p className="text-white/50 text-[11px] font-bold uppercase tracking-widest">Scroll</p>
          <div className="w-5 h-8 rounded-full border-2 border-white/30 flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ─── MARQUEE STRIP ───────────────────────────────── */}
      <div className="bg-orange-500 py-3 overflow-hidden border-y-4 border-orange-600">
        <div className="marquee-track flex gap-8 w-max">
          {Array(2).fill([
            "🍗 Peppered Chicken",
            "🍛 Jollof Rice",
            "🦃 Luxury Turkey",
            "🍌 Fried Plantain",
            "🥩 Peppered Beef",
            "🍳 Student Pack",
            "⚡ Fast Delivery",
            "💰 Student Prices",
          ]).flat().map((item, i) => (
            <span key={i} className="text-white font-black text-sm uppercase tracking-widest whitespace-nowrap">
              {item} &nbsp;·
            </span>
          ))}
        </div>
      </div>

      {/* ─── WHY CUSHY ───────────────────────────────────── */}
      <section className="py-20 px-5 bg-[#FFFBF0]">
        <div className="max-w-lg mx-auto">
          <p className="text-orange-500 font-black text-xs uppercase tracking-widest mb-2">
            Why students love us
          </p>
          <h2
            className="text-4xl font-black text-gray-900 mb-10 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Good food. <br />
            <span className="text-orange-500">Fair price.</span>
          </h2>

          <div className="grid grid-cols-2 gap-3">
            {highlights.map((h, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-5 border border-orange-100 shadow-sm hover:shadow-md hover:border-orange-300 transition-all duration-200 flex flex-col gap-3"
              >
                <span className="text-4xl">{h.icon}</span>
                <div>
                  <p className="text-gray-900 font-black text-base leading-tight">{h.title}</p>
                  <p className="text-gray-500 text-xs font-semibold mt-1 leading-snug">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PACK PREVIEW ────────────────────────────────── */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-lg mx-auto">
          <p className="text-orange-500 font-black text-xs uppercase tracking-widest mb-2">
            Our packs
          </p>
          <h2
            className="text-4xl font-black text-gray-900 mb-10 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Pick your pack.
          </h2>

          <div className="flex flex-col gap-3">
            {MENU_PACKS.map((pack) => (
              <Link
                to="/menu"
                key={pack.id}
                className="pack-card group flex items-center gap-4 bg-[#FFFBF0] border-2 border-orange-100 hover:border-orange-400 hover:bg-orange-50 rounded-3xl px-5 py-4 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div className="w-14 h-14 bg-orange-100 group-hover:bg-orange-500 rounded-2xl flex items-center justify-center text-3xl transition-colors duration-200 flex-shrink-0">
                  {pack.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 font-black text-base leading-tight truncate">
                    {pack.name}
                  </p>
                  <p className="text-gray-500 text-xs font-semibold mt-0.5 leading-snug line-clamp-1">
                    {pack.description}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <p className="text-orange-500 font-black text-lg leading-none">
                    ₦{pack.price.toLocaleString()}
                  </p>
                  <span className="pack-arrow text-orange-400 text-sm font-black">→</span>
                </div>
              </Link>
            ))}
          </div>

          <Link
            to="/menu"
            className="mt-6 flex items-center justify-center w-full shimmer-btn text-white font-black text-lg py-4 rounded-2xl shadow-lg shadow-orange-200 active:scale-95 transition-transform duration-150"
          >
            View Full Menu 🍛
          </Link>
        </div>
      </section>

      {/* ─── HOW IT WORKS ────────────────────────────────── */}
      <section className="py-20 px-5 bg-[#FFFBF0]">
        <div className="max-w-lg mx-auto">
          <p className="text-orange-500 font-black text-xs uppercase tracking-widest mb-2">
            Simple as that
          </p>
          <h2
            className="text-4xl font-black text-gray-900 mb-10 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            3 steps to <br />
            <span className="text-orange-500 italic">your meal.</span>
          </h2>

          <div className="flex flex-col gap-4">
            {steps.map((s, i) => (
              <div key={i} className="flex gap-4 items-start group">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center shadow-md shadow-orange-200 text-2xl">
                    {s.emoji}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 h-8 bg-orange-200 mt-2" />
                  )}
                </div>
                <div className="bg-white border border-orange-100 rounded-3xl px-5 py-4 shadow-sm flex-1 mb-2">
                  <p className="text-orange-400 font-black text-[10px] uppercase tracking-widest mb-1">
                    Step {s.n}
                  </p>
                  <p className="text-gray-900 font-black text-base">{s.title}</p>
                  <p className="text-gray-500 text-sm font-semibold mt-1 leading-snug">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/order"
            className="mt-8 flex items-center justify-center gap-2 w-full bg-gray-900 hover:bg-gray-800 text-white font-black text-base py-4 rounded-2xl shadow-lg active:scale-95 transition-all duration-150"
          >
            Start Your Order 🚀
          </Link>
        </div>
      </section>

      {/* ─── BOTTOM HERO CTA ─────────────────────────────── */}
      <section className="relative py-20 px-5 overflow-hidden bg-gradient-to-br from-orange-700 via-orange-500 to-amber-400">
        <div className="absolute top-[-40px] right-[-60px] w-64 h-64 bg-orange-400/40 blob-1 pointer-events-none" />
        <div className="absolute bottom-[-40px] left-[-40px] w-52 h-52 bg-amber-300/40 blob-2 pointer-events-none" />

        <div className="relative max-w-lg mx-auto text-center">
          <p className="text-orange-200 font-black text-xs uppercase tracking-widest mb-3">
            Hungry right now?
          </p>
          <h2
            className="text-4xl font-black text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Don't wait. <br />
            <span className="italic text-amber-200">Order now.</span>
          </h2>
          <p className="text-orange-100 font-semibold text-base mb-8 leading-relaxed">
            We're just one Telegram message away. <br />
            Fast delivery. Hot food. Every time.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/menu"
              className="bg-white text-orange-600 hover:bg-orange-50 font-black text-base py-4 px-8 rounded-2xl shadow-xl active:scale-95 transition-all"
            >
              🍽️ Browse Menu
            </Link>
            <a
              href="https://t.me/Cushycuisine"
              target="_blank"
              rel="noreferrer"
              className="bg-sky-500 hover:bg-sky-600 text-white font-black text-base py-4 px-8 rounded-2xl shadow-xl active:scale-95 transition-all"
            >
              📞 @Cushycuisine
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}