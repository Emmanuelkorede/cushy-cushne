// pages/Order.jsx
// Receives selectedPack + selectedExtras from Menu.jsx via router state
// Falls back gracefully if user navigates here directly

import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MenuCard, { MENU_PACKS } from "../components/MenuCard";
import ExtrasSelector from "../components/ExtrasSelector";
import OrderForm from "../components/OrderForm";

export default function Order() {
  const location = useLocation();
  const navigate  = useNavigate();

  // Pick up state passed from Menu.jsx — or default to empty
  const [selectedPack, setSelectedPack]     = useState(location.state?.selectedPack   ?? null);
  const [selectedExtras, setSelectedExtras] = useState(location.state?.selectedExtras ?? []);

  // Which step the accordion is showing on mobile
  const [openSection, setOpenSection] = useState(
    location.state?.selectedPack ? "extras" : "pack"
  );

  const handleSelectPack   = (pack) => { setSelectedPack(pack); setOpenSection("extras"); };
  const handleDeselectPack = ()     => { setSelectedPack(null); setOpenSection("pack");   };

  const handleSuccess = () => navigate("/success");

  // Section toggle helper
  const toggle = (key) => setOpenSection((prev) => (prev === key ? null : key));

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
        @keyframes expandDown {
          from { opacity: 0; transform: scaleY(0.95) translateY(-8px); }
          to   { opacity: 1; transform: scaleY(1)    translateY(0);    }
        }
        @keyframes popIn {
          0%   { transform: scale(0.85); opacity: 0; }
          70%  { transform: scale(1.04);             }
          100% { transform: scale(1);    opacity: 1; }
        }

        .slide-up    { animation: slideUp    0.55s ease forwards; }
        .expand-down { animation: expandDown 0.3s  ease forwards; }
        .pop-in      { animation: popIn      0.35s ease forwards; }

        .d1 { animation-delay: 0.05s; opacity: 0; }
        .d2 { animation-delay: 0.15s; opacity: 0; }
        .d3 { animation-delay: 0.25s; opacity: 0; }

        /* Accordion chevron */
        .chevron { transition: transform 0.25s ease; }
        .chevron.open { transform: rotate(180deg); }
      `}</style>

      <Navbar />

      {/* ─── PAGE HEADER ───────────────────────────────────── */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-28 pb-12 px-5 relative overflow-hidden">
        {/* Accent blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-lg mx-auto relative">
          {/* Breadcrumb */}
          <div className="slide-up d1 flex items-center gap-2 text-gray-500 text-xs font-bold mb-5">
            <Link to="/"    className="hover:text-orange-400 transition-colors">Home</Link>
            <span>›</span>
            <Link to="/menu" className="hover:text-orange-400 transition-colors">Menu</Link>
            <span>›</span>
            <span className="text-orange-400">Order</span>
          </div>

          <p className="slide-up d1 text-orange-400 font-black text-xs uppercase tracking-widest mb-2">
            Final Step
          </p>
          <h1
            className="slide-up d2 text-5xl font-black text-white leading-tight mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Order 📋
          </h1>
          <p className="slide-up d3 text-gray-400 font-semibold text-base leading-relaxed">
            Review your pack & extras, fill in your details, then we'll open WhatsApp with your order ready to send.
          </p>

          {/* Progress steps */}
          <div className="slide-up d3 flex items-center gap-2 mt-7">
            {[
              { label: "Pick Pack",    done: !!selectedPack },
              { label: "Add Extras",   done: true           },
              { label: "Your Details", done: false, active: true },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black transition-all
                  ${s.active ? "bg-orange-500 text-white" :
                    s.done   ? "bg-green-500/20 text-green-400 border border-green-500/30" :
                               "bg-gray-700 text-gray-500"}`}
                >
                  {s.done && !s.active && (
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  {s.label}
                </div>
                {i < 2 && <span className="text-gray-700 text-xs">›</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MAIN CONTENT ──────────────────────────────────── */}
      <div className="max-w-lg mx-auto px-5 py-10 flex flex-col gap-5">

        {/* ══ ACCORDION: PACK ══════════════════════════════ */}
        <div className="bg-white border-2 border-orange-100 rounded-3xl overflow-hidden shadow-sm">
          {/* Header */}
          <button
            type="button"
            onClick={() => toggle("pack")}
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-orange-50/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              {/* Step bubble */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0 transition-colors
                ${selectedPack ? "bg-green-500 text-white" : "bg-orange-500 text-white"}`}
              >
                {selectedPack ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : "1"}
              </div>
              <div className="text-left">
                <p className="text-gray-900 font-black text-base leading-tight">
                  Choose Your Pack
                </p>
                {selectedPack && (
                  <p className="text-orange-500 font-bold text-xs mt-0.5">
                    {selectedPack.emoji} {selectedPack.name} — ₦{selectedPack.price.toLocaleString()}
                  </p>
                )}
              </div>
            </div>
            <svg
              className={`chevron w-5 h-5 text-gray-400 flex-shrink-0 ${openSection === "pack" ? "open" : ""}`}
              fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Body */}
          {openSection === "pack" && (
            <div className="expand-down px-5 pb-5 flex flex-col gap-4 border-t border-orange-100">
              <div className="pt-4 flex flex-col gap-4">
                {MENU_PACKS.map((pack) => (
                  <MenuCard
                    key={pack.id}
                    pack={pack}
                    selected={selectedPack?.id === pack.id}
                    onSelect={handleSelectPack}
                    onDeselect={handleDeselectPack}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ══ ACCORDION: EXTRAS ════════════════════════════ */}
        <div className="bg-white border-2 border-orange-100 rounded-3xl overflow-hidden shadow-sm">
          {/* Header */}
          <button
            type="button"
            onClick={() => toggle("extras")}
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-orange-50/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0
                ${selectedExtras.length > 0 ? "bg-green-500 text-white" : "bg-orange-500 text-white"}`}
              >
                {selectedExtras.length > 0 ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : "2"}
              </div>
              <div className="text-left">
                <p className="text-gray-900 font-black text-base leading-tight">
                  Add Extras{" "}
                  <span className="text-gray-400 font-semibold text-sm">(optional)</span>
                </p>
                {selectedExtras.length > 0 && (
                  <p className="text-orange-500 font-bold text-xs mt-0.5">
                    {selectedExtras.length} extra{selectedExtras.length > 1 ? "s" : ""} added
                  </p>
                )}
              </div>
            </div>
            <svg
              className={`chevron w-5 h-5 text-gray-400 flex-shrink-0 ${openSection === "extras" ? "open" : ""}`}
              fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Body */}
          {openSection === "extras" && (
            <div className="expand-down px-5 pb-5 border-t border-orange-100 pt-5">
              <ExtrasSelector
                selectedExtras={selectedExtras}
                onChange={setSelectedExtras}
              />
            </div>
          )}
        </div>

        {/* ══ ACCORDION: ORDER FORM ════════════════════════ */}
        <div className="bg-white border-2 border-orange-100 rounded-3xl overflow-hidden shadow-sm">
          {/* Header */}
          <button
            type="button"
            onClick={() => toggle("form")}
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-orange-50/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-black text-sm flex-shrink-0">
                3
              </div>
              <div className="text-left">
                <p className="text-gray-900 font-black text-base leading-tight">
                  Your Details
                </p>
                <p className="text-gray-400 font-semibold text-xs mt-0.5">
                  Name, phone & delivery address
                </p>
              </div>
            </div>
            <svg
              className={`chevron w-5 h-5 text-gray-400 flex-shrink-0 ${openSection === "form" ? "open" : ""}`}
              fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Body */}
          {openSection === "form" && (
            <div className="expand-down px-5 pb-6 border-t border-orange-100 pt-5">
              <OrderForm
                selectedPack={selectedPack}
                selectedExtras={selectedExtras}
                onSuccess={handleSuccess}
              />
            </div>
          )}
        </div>

        {/* ── No pack nudge ── */}
        {!selectedPack && openSection !== "pack" && (
          <div className="pop-in flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4">
            <span className="text-2xl">☝️</span>
            <div>
              <p className="text-amber-800 font-black text-sm">No pack selected yet</p>
              <button
                onClick={() => setOpenSection("pack")}
                className="text-orange-500 font-black text-xs underline underline-offset-2 mt-0.5"
              >
                Open Step 1 to choose →
              </button>
            </div>
          </div>
        )}

        {/* ── Back to menu link ── */}
        <div className="text-center pt-2">
          <Link
            to="/menu"
            className="text-gray-400 hover:text-orange-500 font-bold text-sm transition-colors inline-flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
            </svg>
            Back to Menu
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
