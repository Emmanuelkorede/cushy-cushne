// ExtrasSelector.jsx
// Props:
//   selectedExtras  — array of selected extra ids  e.g. ["coleslaw", "egg"]
//   onChange        — fn(updatedExtrasArray) called on every toggle

const EXTRAS = [
  { id: "coleslaw",               label: "Coleslaw",                   price: 500,  emoji: "🥗" },
  { id: "egg",                    label: "Egg",                        price: 400,  emoji: "🥚" },
  { id: "sausage",                label: "Sausage",                    price: 400,  emoji: "🌭" },
  { id: "extra-plantain",         label: "Extra Plantain",             price: 500,  emoji: "🍌" },
  { id: "beef",                   label: "Beef",                       price: 650,  emoji: "🥩" },
  { id: "medium-chicken",         label: "Medium Peppered Chicken",    price: 1500, emoji: "🍗" },
  { id: "big-chicken",            label: "Big Sized Peppered Chicken", price: 2000, emoji: "🍗" },
  { id: "big-turkey",             label: "Big Peppered Turkey",        price: 3300, emoji: "🦃" },
];

export { EXTRAS };

function ExtraItem({ extra, isSelected, onToggle }) {
  const { label, price, emoji } = extra;

  return (
    <button
      type="button"
      onClick={() => onToggle(extra.id)}
      className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl border-2 transition-all duration-200 active:scale-95 text-left
        ${
          isSelected
            ? "border-orange-500 bg-orange-50 shadow-md shadow-orange-100"
            : "border-orange-100 bg-white hover:border-orange-300 hover:bg-orange-50/40"
        }`}
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      {/* Checkbox */}
      <div
        className={`w-6 h-6 rounded-lg border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200
          ${isSelected ? "bg-orange-500 border-orange-500" : "border-gray-300 bg-white"}`}
      >
        {isSelected && (
          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>

      {/* Emoji */}
      <span className="text-2xl flex-shrink-0">{emoji}</span>

      {/* Label */}
      <span className={`flex-1 font-bold text-sm leading-snug ${isSelected ? "text-gray-900" : "text-gray-700"}`}>
        {label}
      </span>

      {/* Price */}
      <span className={`font-black text-sm flex-shrink-0 ${isSelected ? "text-orange-500" : "text-gray-400"}`}>
        +₦{price.toLocaleString()}
      </span>
    </button>
  );
}

export default function ExtrasSelector({ selectedExtras = [], onChange }) {
  const toggle = (id) => {
    const updated = selectedExtras.includes(id)
      ? selectedExtras.filter((e) => e !== id)
      : [...selectedExtras, id];
    onChange(updated);
  };

  // Total cost of selected extras
  const extrasTotal = EXTRAS.filter((e) => selectedExtras.includes(e.id)).reduce(
    (sum, e) => sum + e.price,
    0
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Nunito:wght@400;600;700;800;900&display=swap');
      `}</style>

      <div style={{ fontFamily: "'Nunito', sans-serif" }}>

        {/* ── Section header ── */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-orange-500 font-black text-xs uppercase tracking-widest mb-0.5">
              Optional
            </p>
            <h3
              className="text-gray-900 font-black text-xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Add Extras ✨
            </h3>
          </div>

          {/* Live count badge */}
          {selectedExtras.length > 0 && (
            <div className="flex items-center gap-2 bg-orange-500 text-white text-sm font-black px-3 py-1.5 rounded-full shadow-md">
              <span>{selectedExtras.length} added</span>
            </div>
          )}
        </div>

        {/* ── Extras grid ── */}
        <div className="flex flex-col gap-2.5">
          {EXTRAS.map((extra) => (
            <ExtraItem
              key={extra.id}
              extra={extra}
              isSelected={selectedExtras.includes(extra.id)}
              onToggle={toggle}
            />
          ))}
        </div>

        {/* ── Extras subtotal — only shown when something is selected ── */}
        {selectedExtras.length > 0 && (
          <div className="mt-4 flex items-center justify-between bg-orange-50 border border-orange-200 rounded-2xl px-5 py-4">
            <div>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                Extras subtotal
              </p>
              <p className="text-gray-900 font-black text-lg mt-0.5">
                ₦{extrasTotal.toLocaleString()}
              </p>
            </div>

            {/* Clear all button */}
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-orange-400 hover:text-orange-600 font-bold text-sm underline underline-offset-2 transition-colors active:scale-95"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </>
  );
}
