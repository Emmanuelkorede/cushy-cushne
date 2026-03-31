// MenuCard.jsx
// Props:
//   pack        — { id, name, price, description, emoji, tag? }
//   selected    — boolean (is this card currently selected?)
//   onSelect    — fn(pack) called when user taps "Select"
//   onDeselect  — fn() called when user taps "Remove"

export default function MenuCard({ pack, selected, onSelect, onDeselect }) {
  const { name, price, description, emoji, tag } = pack;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Nunito:wght@400;600;700;800;900&display=swap');

        @keyframes pop {
          0%   { transform: scale(1); }
          50%  { transform: scale(1.06); }
          100% { transform: scale(1); }
        }
        .pop-in { animation: pop 0.25s ease; }
      `}</style>

      <div
        className={`relative flex flex-col rounded-3xl border-2 transition-all duration-300 overflow-hidden
          ${
            selected
              ? "border-orange-500 bg-orange-50 shadow-xl shadow-orange-200/60"
              : "border-orange-100 bg-white shadow-sm hover:shadow-md hover:border-orange-300"
          }`}
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        {/* ── Optional tag badge (e.g. "Most Popular") ── */}
        {tag && (
          <div className="absolute top-4 right-4 z-10 bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
            {tag}
          </div>
        )}

        {/* ── Selected ribbon ── */}
        {selected && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500" />
        )}

        <div className="p-5 flex flex-col gap-4 flex-1">

          {/* ── Top row: emoji + name + price ── */}
          <div className="flex items-start gap-4">
            {/* Emoji icon */}
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 transition-colors duration-300 ${
                selected ? "bg-orange-500 shadow-lg" : "bg-orange-100"
              }`}
            >
              {emoji}
            </div>

            <div className="flex-1 min-w-0">
              <h3
                className="text-gray-900 font-black text-lg leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {name}
              </h3>
              <p className="text-orange-500 font-black text-2xl mt-0.5">
                {price.toLocaleString("en-NG", {
                  style: "currency",
                  currency: "NGN",
                  minimumFractionDigits: 0,
                })}
              </p>
            </div>
          </div>

          {/* ── Description / includes ── */}
          <div className="bg-orange-50/70 border border-orange-100 rounded-2xl px-4 py-3">
            <p className="text-[11px] font-black text-orange-400 uppercase tracking-widest mb-1.5">
              Includes
            </p>
            <p className="text-gray-600 text-sm font-semibold leading-relaxed">
              {description}
            </p>
          </div>

          {/* ── CTA button ── */}
          <button
            onClick={() => (selected ? onDeselect() : onSelect(pack))}
            className={`w-full py-3.5 rounded-2xl font-black text-base transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 mt-auto
              ${
                selected
                  ? "bg-white border-2 border-orange-400 text-orange-500 hover:bg-orange-50"
                  : "bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-200"
              }`}
          >
            {selected ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Selected — Remove
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Select this Pack
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}


// ─────────────────────────────────────────────
// DATA — export this and import wherever needed
// ─────────────────────────────────────────────
export const MENU_PACKS = [
  {
    id: "student",
    name: "The Student Pack",
    price: 2200,
    emoji: "🍳",
    tag: "Best Value",
    description:
      "Fried rice, Jollof rice, Fried plantains, Sausage, and Egg.",
  },
  {
    id: "beef",
    name: "The Beef Pack",
    price: 2900,
    emoji: "🥩",
    tag: null,
    description:
      "Fried rice, Jollof rice, Fried plantains, and Two Pieces of Peppered Beef.",
  },
  {
    id: "standard-chicken",
    name: "Standard Chicken Pack",
    price: 3000,
    emoji: "🍗",
    tag: "Most Popular",
    description:
      "Fried rice, Jollof rice, Fried plantain, and Medium Peppered Chicken.",
  },
  {
    id: "premium-chicken",
    name: "Premium Chicken Pack",
    price: 3500,
    emoji: "🍗",
    tag: null,
    description:
      "Fried rice, Jollof rice, Fried plantains, and Big Peppered Chicken.",
  },
  {
    id: "turkey",
    name: "Luxury Turkey Pack",
    price: 4800,
    emoji: "🦃",
    tag: "Premium",
    description:
      "Fried rice, Jollof rice, Fried plantains, and Big Peppered Turkey.",
  },
];
