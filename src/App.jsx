import React, { useState } from "react";

const COUNTRIES = [
  "United States", "United Kingdom", "Canada", "Australia", "New Zealand",
  "Malaysia", "Singapore", "Germany", "France", "Netherlands",
  "Sweden", "Norway", "Denmark", "Switzerland", "Japan",
  "South Korea", "UAE", "Saudi Arabia", "Ireland", "Spain",
  "Italy", "Belgium", "Austria", "Finland"
];

const AGENTS = [
  {
    id: "scout",
    name: "Signal Scout Agent",
    role: "WinningHunter & Ad Signal Intelligence",
    focus: "Tracks creative velocity, ad longevity, and demand momentum."
  },
  {
    id: "viability",
    name: "Viability Auditor Agent",
    role: "0–100 Risk & Margin Scanner",
    focus: "Flags high-risk niches, fragile logistics, and thin margins (65–100 Pass / 00–64 Fail)."
  },
  {
    id: "creative",
    name: "9:16 Director Agent",
    role: "Short-Form Storyboard & Hook Builder",
    focus: "Builds vertical hook, demo, proof, and CTA shots for Meta & TikTok."
  },
  {
    id: "shop",
    name: "Storefront Spy Agent",
    role: "Competitor Offer & Pricing Deconstructor",
    focus: "Benchmarks landed cost, bundle offers, and free-shipping thresholds."
  }
];

const SAMPLE_PRODUCTS = [
  {
    id: "console-pet-bed",
    name: "CozyDrive Car Center Console Pet Bed",
    category: "Pet Travel & Comfort",
    score: 84,
    cost: 12.4,
    shipping: 4.1,
    price: 39.99,
    dailyAdSpend: 20,
    hook: "Stop your dog from sliding onto the car floor every time you brake."
  },
  {
    id: "reflective-dog-vest",
    name: "Reflective Winter Dog Vest",
    category: "Pet Outerwear",
    score: 79,
    cost: 8.8,
    shipping: 3.4,
    price: 35.99,
    dailyAdSpend: 15,
    hook: "Keep your pup warm and visible on early-morning and winter walks."
  },
  {
    id: "posture-strap",
    name: "Everyday Posture Support Strap",
    category: "Health & Wearables",
    score: 52,
    cost: 6.5,
    shipping: 3.0,
    price: 29.99,
    dailyAdSpend: 15,
    hook: "Quick posture reminder strap for desk work."
  }
];

function SaaskaiLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/40 bg-gradient-to-br from-purple-500/25 via-[#180d2e] to-[#090512] shadow-sm shadow-purple-950/60">
        <svg
          width="22"
          height="22"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Saask.ai Logo"
        >
          <defs>
            <linearGradient id="saaskaiGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="55%" stopColor="#9333ea" />
              <stop offset="100%" stopColor="#581c87" />
            </linearGradient>
          </defs>
          <path
            d="M42 20.5c-2.6-2.5-6.2-3.9-10.4-3.9-6.5 0-11 3.5-11 8.3 0 4.7 3.8 6.9 11.2 8.4 7 1.4 11.2 3.8 11.2 9.6 0 5.9-5 10.1-12.3 10.1-5.8 0-10.4-2-13.4-5.5l4.3-4.7c2.3 2.5 5.5 4 9.2 4 3.7 0 6-1.7 6-4.1 0-2.6-2-4-7.8-5.1-7.8-1.6-14.5-4.1-14.5-10.8C21.3 18.8 27 14 35.3 14c5 0 9.3 1.6 12.2 4.4L42 20.5z"
            fill="url(#saaskaiGrad)"
          />
          <circle cx="50" cy="15" r="4.5" fill="#e9d5ff" />
        </svg>
      </div>
      <div className="leading-none">
        <span className="block text-lg font-bold tracking-tight text-white">
          Saask<span className="text-purple-400">.ai</span>
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("BM");
  const [selectedCountry, setSelectedCountry] = useState("United States");
  const [selectedAgent, setSelectedAgent] = useState(AGENTS[0].id);
  const [queryInput, setQueryInput] = useState("");
  const [imageName, setImageName] = useState("");
  const [cost, setCost] = useState(12.4);
  const [shipping, setShipping] = useState(4.1);
  const [price, setPrice] = useState(39.99);
  const [dailyBudget, setDailyBudget] = useState(20);
  const [activeProduct, setActiveProduct] = useState(SAMPLE_PRODUCTS[0]);

  const totalLanded = Number(cost) + Number(shipping);
  const netProfit = Number(price) - totalLanded;
  const marginPct = Number(price) > 0 ? ((netProfit / Number(price)) * 100).toFixed(1) : "0.0";
  const cpaTarget = Math.max(5, Number((netProfit * 0.45).toFixed(2)));

  const computedScore = (() => {
    let s = 55;
    if (Number(marginPct) >= 55) s += 18;
    else if (Number(marginPct) >= 40) s += 10;
    else s -= 15;

    const lower = `${queryInput} ${activeProduct.name} ${activeProduct.category}`.toLowerCase();
    if (lower.includes("pet") || lower.includes("dog") || lower.includes("cat") || lower.includes("bed") || lower.includes("vest")) {
      s += 12;
    }
    if (lower.includes("serum") || lower.includes("cream") || lower.includes("health") || lower.includes("posture")) {
      s -= 18;
    }
    if (imageName) s += 4;
    return Math.max(0, Math.min(100, s));
  })();

  const passed = computedScore >= 65;

  const handleRunScan = (e) => {
    e.preventDefault();
    const match = SAMPLE_PRODUCTS.find((p) =>
      p.name.toLowerCase().includes(queryInput.trim().toLowerCase())
    );
    if (match) {
      setActiveProduct(match);
      setCost(match.cost);
      setShipping(match.shipping);
      setPrice(match.price);
      setDailyBudget(match.dailyAdSpend);
    }
  };

  const handleExportJson = () => {
    const payload = {
      brand: "Saask.ai",
      language: lang,
      market: selectedCountry,
      agent: selectedAgent,
      scanTarget: queryInput || activeProduct.name,
      imageAttachment: imageName || null,
      viabilityScore: computedScore,
      verdict: passed ? "PASS (65-100)" : "FAIL (00-64)",
      economics: {
        unitCost: Number(cost),
        shippingCost: Number(shipping),
        sellingPrice: Number(price),
        netProfit: Number(netProfit.toFixed(2)),
        marginPercent: Number(marginPct),
        targetCpa: cpaTarget,
        dailyAdBudget: Number(dailyBudget)
      },
      storyboard9x16: [
        { scene: 1, beat: "Hook (0-3s)", visual: `${activeProduct.name} in ${selectedCountry} lifestyle setting`, copy: activeProduct.hook },
        { scene: 2, beat: "Demo (3-8s)", visual: "Close-up setup, fit, and everyday function", copy: "Set up in seconds with zero hassle." },
        { scene: 3, beat: "Proof (8-13s)", visual: "Real reaction & side-by-side comparison", copy: `Built for daily value at $${Number(price).toFixed(2)} with free shipping.` },
        { scene: 4, beat: "CTA (13-18s)", visual: "Clean product frame + offer callout", copy: "Tap to check availability before stock shifts." }
      ]
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "saask-ai-report.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#07050d] text-slate-100 selection:bg-purple-500/30">
      <header className="border-b border-purple-500/20 bg-[#0d0818]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <SaaskaiLogo />
              <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 text-xs font-medium text-purple-300">
                Multi-Agent Spy & Viability
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              {lang === "BM"
                ? "Pengimbas viabiliti produk, risikan iklan, storyboard 9:16 & kalkulator margin."
                : "Product viability scanner, ad intelligence, 9:16 storyboard & margin calculator."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Country"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="rounded-lg border border-purple-500/30 bg-[#140d24] px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-purple-400"
            >
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setLang(lang === "BM" ? "EN" : "BM")}
              className="rounded-lg border border-purple-400/40 bg-purple-600/20 px-3 py-1.5 text-xs font-semibold text-purple-200 hover:bg-purple-600/30"
            >
              {lang === "BM" ? "BM / EN" : "EN / BM"}
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="rounded-lg bg-purple-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-purple-500"
            >
              {lang === "BM" ? "Eksport JSON" : "Export JSON"}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-12">
        <section className="space-y-6 lg:col-span-7">
          <form
            onSubmit={handleRunScan}
            className="rounded-2xl border border-purple-500/20 bg-[#100a1d] p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-300">
                {lang === "BM" ? "Pengimbas URL / Produk & Gambar" : "URL / Product & Image Scanner"}
              </h2>
              <span className="text-xs text-slate-400">{selectedCountry}</span>
            </div>

            <input
              type="text"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder={
                lang === "BM"
                  ? "Tampal URL produk/iklan atau nama produk (cth: CozyDrive Car Center Console Pet Bed)..."
                  : "Paste product/ad URL or product name (e.g., CozyDrive Car Center Console Pet Bed)..."
              }
              className="w-full rounded-xl border border-purple-500/25 bg-[#090611] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-purple-400"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="cursor-pointer rounded-xl border border-dashed border-purple-400/40 bg-purple-950/20 px-3.5 py-2 text-xs text-purple-200 hover:border-purple-400">
                {imageName ? `Image: ${imageName}` : lang === "BM" ? "Muat naik rujukan gambar" : "Upload reference image"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setImageName(e.target.files?.[0]?.name || "")}
                />
              </label>

              <button
                type="submit"
                className="rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500"
              >
                {lang === "BM" ? "Imbas Sekarang" : "Run Viability Scan"}
              </button>
            </div>
          </form>

          <div className="rounded-2xl border border-purple-500/20 bg-[#100a1d] p-5 space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-300">
              {lang === "BM" ? "4 Ejen AI Aktif" : "4 Active AI Agents"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {AGENTS.map((agent) => {
                const active = agent.id === selectedAgent;
                return (
                  <button
                    key={agent.id}
                    type="button"
                    onClick={() => setSelectedAgent(agent.id)}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? "border-purple-400 bg-purple-600/20"
                        : "border-purple-500/15 bg-[#090611] hover:border-purple-500/40"
                    }`}
                  >
                    <div className="text-sm font-semibold text-white">{agent.name}</div>
                    <div className="mt-0.5 text-xs text-purple-300">{agent.role}</div>
                    <p className="mt-2 text-xs text-slate-400">{agent.focus}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-purple-500/20 bg-[#100a1d] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-300">
                {lang === "BM" ? "Storyboard Kreatif 9:16" : "9:16 Creative Storyboard"}
              </h2>
              <span className="text-xs text-slate-400">Meta & TikTok Vertical</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { step: "01 • Hook (0-3s)", text: activeProduct.hook },
                { step: "02 • Demo (3-8s)", text: `Show ${activeProduct.name} setup & fit in ${selectedCountry}.` },
                { step: "03 • Proof (8-13s)", text: `Highlight durability, comfort & $${Number(price).toFixed(2)} offer.` },
                { step: "04 • CTA (13-18s)", text: "Clear call-to-action toward product page." }
              ].map((item) => (
                <div key={item.step} className="rounded-xl border border-purple-500/15 bg-[#090611] p-3">
                  <div className="text-xs font-semibold text-purple-300">{item.step}</div>
                  <p className="mt-1 text-xs text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-purple-500/20 bg-[#100a1d] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                {lang === "BM" ? "Skor Viabiliti (0–100)" : "Viability Score (0–100)"}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  passed
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                    : "bg-rose-500/20 text-rose-300 border border-rose-400/40"
                }`}
              >
                {computedScore}/100 • {passed ? "PASS (65–100)" : "FAIL (00–64)"}
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#090611]">
              <div
                className={`h-full transition-all ${passed ? "bg-purple-500" : "bg-rose-500"}`}
                style={{ width: `${computedScore}%` }}
              />
            </div>

            <p className="text-xs text-slate-300">
              {passed
                ? lang === "BM"
                  ? "Melepasi ambang 65. Margin dan sudut kreatif menyokong ujian iklan berbayar."
                  : "Clears the 65 threshold. Margin and creative angle support paid ad testing."
                : lang === "BM"
                ? "Di bawah ambang 65. Semak semula kos produk, penghantaran atau risiko niche sebelum skala."
                : "Below the 65 threshold. Re-check unit cost, shipping, or niche risk before scaling."}
            </p>
          </div>

          <div className="rounded-2xl border border-purple-500/20 bg-[#100a1d] p-5 space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-300">
              {lang === "BM" ? "Kalkulator Margin & Shop Spy" : "Margin Calculator & Shop Spy"}
            </h2>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-slate-400">{lang === "BM" ? "Kos Produk ($)" : "Unit Cost ($)"}</span>
                <input
                  type="number"
                  step="0.01"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  className="w-full rounded-lg border border-purple-500/25 bg-[#090611] px-3 py-2 text-white"
                />
              </label>

              <label className="space-y-1">
                <span className="text-slate-400">{lang === "BM" ? "Kos Hantar ($)" : "Shipping ($)"}</span>
                <input
                  type="number"
                  step="0.01"
                  value={shipping}
                  onChange={(e) => setShipping(e.target.value)}
                  className="w-full rounded-lg border border-purple-500/25 bg-[#090611] px-3 py-2 text-white"
                />
              </label>

              <label className="space-y-1">
                <span className="text-slate-400">{lang === "BM" ? "Harga Jual ($)" : "Sell Price ($)"}</span>
                <input
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full rounded-lg border border-purple-500/25 bg-[#090611] px-3 py-2 text-white"
                />
              </label>

              <label className="space-y-1">
                <span className="text-slate-400">{lang === "BM" ? "Bajet Iklan/Hari ($)" : "Daily Ad Spend ($)"}</span>
                <input
                  type="number"
                  step="1"
                  value={dailyBudget}
                  onChange={(e) => setDailyBudget(e.target.value)}
                  className="w-full rounded-lg border border-purple-500/25 bg-[#090611] px-3 py-2 text-white"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-xl border border-purple-500/15 bg-[#090611] p-3 text-center">
              <div>
                <div className="text-[11px] text-slate-400">{lang === "BM" ? "Untung Kasar" : "Gross Profit"}</div>
                <div className="mt-0.5 text-sm font-bold text-emerald-300">${netProfit.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">{lang === "BM" ? "Margin" : "Margin"}</div>
                <div className="mt-0.5 text-sm font-bold text-purple-300">{marginPct}%</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">{lang === "BM" ? "Sasaran CPA" : "Target CPA"}</div>
                <div className="mt-0.5 text-sm font-bold text-white">${cpaTarget.toFixed(2)}</div>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <div className="text-xs font-medium text-slate-400">
                {lang === "BM" ? "Pratetap Produk Pantas" : "Quick Product Presets"}
              </div>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_PRODUCTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveProduct(item);
                      setQueryInput(item.name);
                      setCost(item.cost);
                      setShipping(item.shipping);
                      setPrice(item.price);
                      setDailyBudget(item.dailyAdSpend);
                    }}
                    className="rounded-lg border border-purple-500/25 bg-[#090611] px-2.5 py-1 text-xs text-slate-200 hover:border-purple-400"
                  >
                    {item.na
