import { useState } from "react";
import { EXTRAS } from "./ExtrasSelector";

function Field({ label, id, type = "text", placeholder, value, onChange, error, icon }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-gray-700 font-black text-sm flex items-center gap-1.5"
      >
        <span>{icon}</span> {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-4 py-3.5 rounded-2xl border-2 font-semibold text-gray-900 text-sm outline-none transition-all duration-200 bg-white
          placeholder:text-gray-300
          focus:border-orange-500 focus:shadow-md focus:shadow-orange-100
          ${error ? "border-red-400 bg-red-50" : "border-orange-100 hover:border-orange-300"}`}
      />
      {error && (
        <p className="text-red-500 text-xs font-bold flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

function buildTelegramMessage({ name, phone, address, pack, extrasData, note }) {
  const extrasLines = extrasData.length
    ? extrasData.map((e) => `  • ${e.label} — ₦${e.price.toLocaleString()}`).join("\n")
    : "  None";

  const packTotal  = pack?.price ?? 0;
  const extrasTotal = extrasData.reduce((s, e) => s + e.price, 0);
  const grandTotal  = packTotal + extrasTotal;

  const message = `
Hi Cushy Cuisine! 🍛 I'd like to place an order:

👤 Name: ${name}
📞 Phone: ${phone}
📍 Delivery Address: ${address}

🍱 Pack: ${pack?.name ?? "N/A"} — ₦${packTotal.toLocaleString()}

✨ Extras:
${extrasLines}

${note ? `📝 Note: ${note}\n` : ""}
💰 Total: ₦${grandTotal.toLocaleString()}

Please confirm my order. Thank you! 🙏
  `.trim();

  return `https://t.me/Cushycuisine?text=${encodeURIComponent(message)}`;
}

export default function OrderForm({ selectedPack, selectedExtras = [], onSuccess }) {
  const [form, setForm]   = useState({ name: "", phone: "", address: "", note: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const extrasData = EXTRAS.filter((e) => selectedExtras.includes(e.id));
  const packTotal   = selectedPack?.price ?? 0;
  const extrasTotal = extrasData.reduce((s, e) => s + e.price, 0);
  const grandTotal  = packTotal + extrasTotal;

  const set = (key) => (val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())    errs.name    = "Please enter your name.";
    if (!form.phone.trim())   errs.phone   = "Please enter your phone number.";
    else if (!/^[0-9+\s\-()]{7,15}$/.test(form.phone.trim()))
                              errs.phone   = "Enter a valid phone number.";
    if (!form.address.trim()) errs.address = "Please enter your delivery address.";
    if (!selectedPack)        errs.pack    = "Please select a pack from the menu.";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      const firstKey = Object.keys(errs)[0];
      document.getElementById(firstKey)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setLoading(true);
    const url = buildTelegramMessage({
      name:       form.name.trim(),
      phone:      form.phone.trim(),
      address:    form.address.trim(),
      pack:       selectedPack,
      extrasData,
      note:       form.note.trim(),
    });

    setTimeout(() => {
      window.open(url, "_blank");
      setLoading(false);
      if (onSuccess) onSuccess();
    }, 600);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Nunito:wght@400;600;700;800;900&display=swap');

        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .shimmer-btn {
          background: linear-gradient(90deg, #f97316, #fbbf24, #f97316);
          background-size: 200% auto;
          animation: shimmer 2s linear infinite;
        }
      `}</style>

      <div style={{ fontFamily: "'Nunito', sans-serif" }} className="flex flex-col gap-6">

        <div>
          <p className="text-orange-500 font-black text-xs uppercase tracking-widest mb-0.5">
            Almost there
          </p>
          <h3
            className="text-gray-900 font-black text-xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Details 📋
          </h3>
        </div>

        <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-5 flex flex-col gap-3">
          <p className="text-orange-500 font-black text-xs uppercase tracking-widest">
            Order Summary
          </p>

          {selectedPack ? (
            <div className="flex items-center justify-between">
              <span className="text-gray-800 font-bold text-sm flex items-center gap-2">
                <span className="text-lg">{selectedPack.emoji}</span>
                {selectedPack.name}
              </span>
              <span className="text-gray-900 font-black text-sm">
                ₦{packTotal.toLocaleString()}
              </span>
            </div>
          ) : (
            <p className="text-red-400 font-bold text-sm" id="pack">
              ⚠️ No pack selected — go back and pick one.
            </p>
          )}

          {extrasData.length > 0 && (
            <div className="flex flex-col gap-1.5 border-t border-orange-200 pt-3">
              {extrasData.map((e) => (
                <div key={e.id} className="flex items-center justify-between">
                  <span className="text-gray-600 font-semibold text-sm flex items-center gap-2">
                    <span>{e.emoji}</span> {e.label}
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

        <Field
          id="name"
          label="Full Name"
          placeholder="e.g. Adaeze Johnson"
          icon="👤"
          value={form.name}
          onChange={set("name")}
          error={errors.name}
        />

        <Field
          id="phone"
          label="Phone Number"
          type="tel"
          placeholder="e.g. 08012345678"
          icon="📞"
          value={form.phone}
          onChange={set("phone")}
          error={errors.phone}
        />

        <Field
          id="address"
          label="Delivery Address"
          placeholder="e.g. Room 12, Moremi Hall, OAU"
          icon="📍"
          value={form.address}
          onChange={set("address")}
          error={errors.address}
        />

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="note"
            className="text-gray-700 font-black text-sm flex items-center gap-1.5"
          >
            <span>📝</span> Special Note{" "}
            <span className="text-gray-400 font-semibold text-xs">(optional)</span>
          </label>
          <textarea
            id="note"
            placeholder="Any special requests? e.g. extra spicy, no onions..."
            value={form.note}
            onChange={(e) => set("note")(e.target.value)}
            rows={3}
            className="w-full px-4 py-3.5 rounded-2xl border-2 border-orange-100 hover:border-orange-300 focus:border-orange-500 focus:shadow-md focus:shadow-orange-100 font-semibold text-gray-900 text-sm outline-none transition-all duration-200 bg-white placeholder:text-gray-300 resize-none"
          />
        </div>

        {errors.pack && (
          <p className="text-red-500 text-sm font-bold bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
            ⚠️ {errors.pack}
          </p>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full py-4 rounded-2xl font-black text-lg text-white shadow-xl shadow-orange-300/50 transition-all duration-200 active:scale-95 flex items-center justify-center gap-3
            ${loading ? "opacity-80 cursor-not-allowed shimmer-btn" : "shimmer-btn hover:shadow-2xl hover:shadow-orange-400/40"}`}
        >
          {loading ? (
            <>
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Opening Telegram…
            </>
          ) : (
            <>
              <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.14-.26.26-.544.26l.195-2.923 5.324-4.811c.23-.205-.05-.318-.36-.112L6.446 13.62l-2.83-.883c-.615-.192-.628-.615.128-.91l11.07-4.262c.513-.186.96.12.78.656z" />
              </svg>
              Order on Telegram 🚀
            </>
          )}
        </button>

        <p className="text-center text-gray-400 text-xs font-semibold leading-relaxed">
          🔒 Your details are only shared with Cushy Cuisine via Telegram.
          <br />No payment info needed — pay on delivery.
        </p>
      </div>
    </>
  );
}