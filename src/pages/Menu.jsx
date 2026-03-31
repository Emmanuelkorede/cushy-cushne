// pages/Menu.jsx
// Full menu page — select a pack, pick extras, then go to Order

import { useState } from "react";
import { Link, useNavigate } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MenuCard, { MENU_PACKS } from "../components/MenuCard";
import ExtrasSelector, { EXTRAS } from "../components/ExtrasSelector";

export default function Menu() {
  const navigate = useNavigate();
  const [selectedPack, setSelectedPack]     = useState(null);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [showSticky, setShowSticky]         = useState(false);

  // Show sticky bar once a pack is selected
  const handleSelect = (pack) => {
    setSelectedPack(pack);
    setShowSticky(true);
  };
  const handleDeselect = () => {
    setSelectedPack(null);
    setShowSticky(false);
  };

  // Totals
  const extrasData  = EXTRAS.filter((e) => selectedExtras.includes(e.id));
  const extrasTotal = extrasData.reduce((s, e) => s + e.price, 0);
  const packTotal   = selectedPack?.price ?? 0;
  const grandTotal  = packTotal + extrasTotal;

  // Pass state to Order page via navigation state
  const goToOrder = () => {
    if (!selectedPack) return;
    navigate("/order", { state: { selectedPack, selectedExtras } });
  };

  return (
    <div
      className="min-h-screen bg-[#FFFBF0] overflow-x-hidden"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Nunito:wght@400;600;700;800;900&display=swap');

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0);     }
        }
        @keyframes popIn {
          0%   { transform: scale(0.85); opacity: 0; }
          70%  { transform: scale(1.04); }
          100% { transform: scale(1);    opacity: 1; }
        }

        .slide-up   { animation: slideUp  0.55s ease forwards; }
        .slide-down { animation: slideDown 0.35s ease forwards; }
        .pop-in     { animation: popIn    0.4s  ease forwards;  }

        .d1 { animation-delay: 0.05s; opacity: 0; }
        .d2 { animation-delay: 0.15s; opacity: 0; }
        .d3 { animation-delay: 0.25s; opacity: 0; }
      `}</style>

      <Navbar />

      {/* ─── PAGE HEADER ───────────────────────────────── */}
      <section className="bg-gradient-to-br from-orange-700 via-orange-500 to-amber-400 pt-28 pb-12 px-5 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-[-50px] w-56 h-56 bg-orange-400/30 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-[-30px] left-[-30px] w-40 h-40 bg-amber-300/30 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-lg mx-auto relative">
          <p className="slide-up d1 text-orange-200 font-black text-xs uppercase tracking-widest mb-2">
            Cushy Cuisine
          </p>
          <h1
            className="slide-up d2 text-5xl font-black text-white leading-tight mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Menu 🍛
          </h1>
          <p className="slide-up d3 text-orange-100 font-semibold text-base leading-relaxed">
            Pick a pack below, add your extras, then order straight on WhatsApp.
          </p>

          {/* Quick stats */}
          <div className="slide-up d3 flex gap-3 mt-6 flex-wrap">
            {[
              { label: "5 Packs",      icon: "🍱" },
              { label: "8 Extras",     icon: "✨" },
              { label: "From ₦2,200",  icon: "💰" },
            ].map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2"
              >
                <span className="text-base">{s.icon}</span>
                <span className="text-white font-black text-sm">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MAIN CONTENT ──────────────────────────────── */}
      <div className="max-w-lg mx-auto px-5 py-10 flex flex-col gap-12">

        {/* ── PACK SELECTION ── */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-orange-500 font-black text-xs uppercase tracking-widest mb-0.5">
                Step 1
              </p>
              <h2
                className="text-2xl font-black text-gray-900"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Choose Your Pack
              </h2>
            </div>
            {selectedPack && (
              <div className="pop-in flex items-center gap-1.5 bg-green-100 border border-green-300 text-green-700 text-xs font-black px-3 py-1.5 rounded-full">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Selected!
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4">
            {MENU_PACKS.map((pack) => (
              <MenuCard
                key={pack.id}
                pack={pack}
                selected={selectedPack?.id === pack.id}
                onSelect={handleSelect}
                onDeselect={handleDeselect}
              />
            ))}
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-orange-200" />
          <div className="bg-orange-500 text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
            Step 2
          </div>
          <div className="flex-1 h-px bg-orange-200" />
        </div>

        {/* ── EXTRAS ── */}
        <ExtrasSelector
          selectedExtras={selectedExtras}
          onChange={setSelectedExtras}
        />

        {/* ── ORDER SUMMARY + CTA ── */}
        <div className="flex flex-col gap-4">
          {/* Summary box */}
          {(selectedPack || selectedExtras.length > 0) && (
            <div className="pop-in bg-orange-50 border-2 border-orange-200 rounded-3xl p-5 flex flex-col gap-3">
              <p className="text-orange-500 font-black text-xs uppercase tracking-widest">
                Your Order So Far
              </p>

              {selectedPack && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-800 font-bold text-sm flex items-center gap-2">
                    <span className="text-xl">{selectedPack.emoji}</span>
                    {selectedPack.name}
                  </span>
                  <span className="text-gray-900 font-black text-sm">
                    ₦{packTotal.toLocaleString()}
                  </span>
                </div>
              )}

              {extrasData.length > 0 && (
                <div className="border-t border-orange-200 pt-3 flex flex-col gap-1.5">
                  {extrasData.map((e) => (
                    <div key={e.id} className="flex items-center justify-between">
                      <span className="text-gray-600 font-semibold text-sm flex items-center gap-2">
                        <span>{e.emoji}</span>{e.label}
                      </span>
                      <span className="text-gray-700 font-bold text-sm">
                        +₦{e.price.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t-2 border-orange-300 pt-3 flex items-center justify-between">
                <span className="text-gray-900 font-black text-base">Total</span>
                <span className="text-orange-500 font-black text-2xl">
                  ₦{grandTotal.toLocaleString()}
                </span>
              </div>
            </div>
          )}

          {/* No pack warning */}
          {!selectedPack && (
            <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4">
              <span className="text-2xl">☝️</span>
              <p className="text-amber-700 font-bold text-sm leading-snug">
                Please select a pack above before proceeding to order.
              </p>
            </div>
          )}

          {/* Proceed to Order button */}
          <button
            type="button"
            onClick={goToOrder}
            disabled={!selectedPack}
            className={`w-full py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all duration-200 active:scale-95
              ${
                selectedPack
                  ? "bg-gray-900 hover:bg-gray-800 text-white shadow-xl shadow-gray-900/20"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
          >
            {selectedPack ? (
              <>
                Proceed to Order
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </>
            ) : (
              "Select a Pack to Continue"
            )}
          </button>

          {/* Or go straight to WhatsApp */}
          {selectedPack && (
            <p className="text-center text-gray-400 text-xs font-semibold">
              Or{" "}
              <a
                href="https://wa.me/2348137441125"
                target="_blank"
                rel="noreferrer"
                className="text-green-500 font-black hover:underline"
              >
                chat us directly on WhatsApp
              </a>
            </p>
          )}
        </div>
      </div>

      {/* ─── STICKY BOTTOM BAR (mobile) ─────────────────── */}
      {showSticky && selectedPack && (
        <div className="slide-down fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 border-orange-200 px-5 py-4 shadow-2xl shadow-black/20 sm:hidden">
          <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
            <div>
              <p className="text-gray-500 text-xs font-bold leading-none mb-1">
                {selectedPack.name}
                {extrasData.length > 0 && ` + ${extrasData.length} extra${extrasData.length > 1 ? "s" : ""}`}
              </p>
              <p className="text-orange-500 font-black text-xl leading-none">
                ₦{grandTotal.toLocaleString()}
              </p>
            </div>
            <button
              onClick={goToOrder}
              className="bg-orange-500 hover:bg-orange-600 text-white font-black text-sm px-6 py-3 rounded-2xl shadow-lg active:scale-95 transition-all flex-shrink-0"
            >
              Order Now →
            </button>
          </div>
        </div>
      )}

      {/* Padding so sticky bar doesn't cover content */}
      {showSticky && <div className="h-24 sm:hidden" />}

      <Footer />
    </div>
  );
}
