// pages/Success.jsx
// Shown after Telegram order is sent

import { useEffect, useState } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Success() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const t = setTimeout(() => setShow(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="min-h-screen bg-[#FFFBF0] flex flex-col"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=Nunito:wght@400;600;700;800;900&display=swap');

        @keyframes popIn {
          0%   { opacity: 0; transform: scale(0.6) rotate(-8deg); }
          60%  { transform: scale(1.15) rotate(4deg); }
          80%  { transform: scale(0.95) rotate(-2deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes ripple {
          0%   { transform: scale(0.8); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0;   }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0);    }
          50%      { transform: translateY(-10px); }
        }
        @keyframes confettiFall {
          0%   { transform: translateY(-20px) rotate(0deg);   opacity: 1; }
          100% { transform: translateY(120px) rotate(360deg); opacity: 0; }
        }

        .pop-in  { animation: popIn  0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .fade-up { animation: fadeUp 0.6s ease forwards; }
        .float   { animation: float  3s ease-in-out infinite; }

        .d1 { animation-delay: 0.1s;  opacity: 0; }
        .d2 { animation-delay: 0.3s;  opacity: 0; }
        .d3 { animation-delay: 0.5s;  opacity: 0; }
        .d4 { animation-delay: 0.7s;  opacity: 0; }
        .d5 { animation-delay: 0.9s;  opacity: 0; }

        .ripple {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          border: 3px solid #0088cc;
          animation: ripple 1.8s ease-out infinite;
        }
        .ripple-2 { animation-delay: 0.6s; }
        .ripple-3 { animation-delay: 1.2s; }

        .confetti-piece {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 2px;
          animation: confettiFall linear forwards;
        }
      `}</style>

      <Navbar />

      {/* ─── HERO SECTION ──────────────────────────────── */}
      <section className="flex-1 flex flex-col items-center justify-center px-5 pt-28 pb-16 relative overflow-hidden">

        {/* Background circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-100 rounded-full opacity-40 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-sky-200 rounded-full opacity-30 pointer-events-none" />

        {/* Confetti pieces */}
        {show && [
          { color: "#f97316", left: "15%",  delay: "0s",    size: "10px" },
          { color: "#fbbf24", left: "28%",  delay: "0.2s",  size: "8px"  },
          { color: "#0088cc", left: "42%",  delay: "0.1s",  size: "12px" },
          { color: "#f97316", left: "58%",  delay: "0.35s", size: "9px"  },
          { color: "#fbbf24", left: "72%",  delay: "0.15s", size: "11px" },
          { color: "#0088cc", left: "85%",  delay: "0.4s",  size: "8px"  },
          { color: "#f97316", left: "8%",   delay: "0.5s",  size: "7px"  },
          { color: "#fbbf24", left: "92%",  delay: "0.25s", size: "10px" },
          { color: "#0088cc", left: "50%",  delay: "0.45s", size: "8px"  },
          { color: "#f97316", left: "35%",  delay: "0.6s",  size: "9px"  },
        ].map((c, i) => (
          <div
            key={i}
            className="confetti-piece"
            style={{
              backgroundColor: c.color,
              left: c.left,
              top: "10%",
              width:  c.size,
              height: c.size,
              animationDuration: `${1.4 + i * 0.15}s`,
              animationDelay: c.delay,
            }}
          />
        ))}

        <div className="max-w-sm mx-auto w-full text-center flex flex-col items-center gap-6">

          {/* ── Big checkmark icon with ripple ── */}
          <div className="pop-in d1 relative w-32 h-32 flex items-center justify-center">
            {/* Ripple rings */}
            <div className="ripple" />
            <div className="ripple ripple-2" />
            <div className="ripple ripple-3" />
            {/* Circle */}
            <div className="relative w-28 h-28 bg-sky-500 rounded-full flex items-center justify-center shadow-2xl shadow-sky-300/60 float">
              <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          {/* ── Headline ── */}
          <div className="fade-up d2 flex flex-col gap-2">
            <p className="text-sky-600 font-black text-sm uppercase tracking-widest">
              Order sent!
            </p>
            <h1
              className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Telegram is <br />
              <span className="text-orange-500 italic">ready to go!</span>
            </h1>
          </div>

          {/* ── Body text ── */}
          <p className="fade-up d3 text-gray-500 font-semibold text-base leading-relaxed max-w-xs">
            Your order message has been prepared and Telegram should have opened.
            Just hit <strong className="text-gray-800">Send</strong> to confirm your order with Cushy Cuisine. 🚀
          </p>

          {/* ── What happens next steps ── */}
          <div className="fade-up d3 w-full bg-white border border-orange-100 rounded-3xl p-5 shadow-sm text-left flex flex-col gap-4">
            <p className="text-orange-500 font-black text-xs uppercase tracking-widest">
              What happens next
            </p>
            {[
              { emoji: "💬", title: "Send the message",     desc: "Tap send in Telegram to deliver your order."     },
              { emoji: "✅", title: "We confirm your order", desc: "Cushy Cuisine will reply to confirm your order."      },
              { emoji: "🛵", title: "We start cooking",     desc: "Your food is freshly prepared just for you."          },
              { emoji: "📍", title: "Delivery to your door",desc: "We deliver anywhere in Ile-Ife & Environs. Fast."     },
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center text-xl flex-shrink-0">
                  {step.emoji}
                </div>
                <div>
                  <p className="text-gray-900 font-black text-sm">{step.title}</p>
                  <p className="text-gray-500 text-xs font-semibold mt-0.5 leading-snug">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ── CTAs ── */}
          <div className="fade-up d4 w-full flex flex-col gap-3">
            <a
              href="https://t.me/Cushycuisine"
              target="_blank"
              rel="noreferrer"
              className="w-full bg-sky-500 hover:bg-sky-600 text-white font-black text-base py-4 rounded-2xl shadow-lg shadow-sky-200 active:scale-95 transition-all duration-150 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.24-5.54 3.65-.52.36-.99.53-1.41.52-.46-.01-1.34-.26-2-.47-.81-.26-1.45-.4-1.39-.85.03-.23.35-.47.95-.71 3.71-1.61 6.18-2.67 7.42-3.19 3.53-1.47 4.26-1.73 4.74-1.74.11 0 .35.03.5.15.13.1.17.23.18.33.01.07.02.21 0 .33z" />
              </svg>
              Open Telegram Again
            </a>

            <Link
              to="/menu"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black text-base py-4 rounded-2xl shadow-lg shadow-orange-200 active:scale-95 transition-all duration-150 text-center"
            >
              🍛 Order Something Else
            </Link>

            <Link
              to="/"
              className="w-full bg-white border-2 border-orange-200 hover:border-orange-400 text-gray-700 hover:text-orange-500 font-black text-base py-4 rounded-2xl active:scale-95 transition-all duration-150 text-center"
            >
              🏠 Back to Home
            </Link>
          </div>

          {/* ── Social nudge ── */}
          <div className="fade-up d5 bg-orange-50 border border-orange-200 rounded-2xl px-5 py-4 w-full">
            <p className="text-gray-700 font-bold text-sm text-center leading-relaxed">
              Enjoying your meal? Tag us on Instagram{" "}
              <a
                href="https://instagram.com/cushycuisineng"
                target="_blank"
                rel="noreferrer"
                className="text-orange-500 font-black hover:underline"
              >
                @cushycuisineng
              </a>{" "}
              🍛📸
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}