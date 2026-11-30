import React, { useState } from "react";

const sampleProduct = {
  name: "Sample Product",
  createdDate: "2026-11-25",
  adStartedDate: "2026-11-27",
  lastSeenDate: "2026-11-30",
  daysRunning: 3,
  activeAds: 3,
  estRevenue: 1250,
  adTimeline: [
    { date: "Nov 27", ads: 1 },
    { date: "Nov 28", ads: 2 },
    { date: "Nov 29", ads: 3 },
    { date: "Nov 30", ads: 3 },
  ],
};

export default function App() {
  const [lang, setLang] = useState("EN");
  const activeProduct = sampleProduct;

  const maxTimelineAds = Math.max(
    1,
    ...activeProduct.adTimeline.map((item) => item.ads)
  );

  const labels = {
    EN: {
      title: "Live Running Product Dates",
      created: "1. Product Created",
      started: "2. Ad Started",
      active: "3. Last Active",
      timeline: "Active Ads Date Timeline",
      days: "days",
      ads: "ads",
      revenue: "Est. Revenue",
      product: "Product",
      status: "LIVE TRACKING",
      sample: "Sample data - replace with real product data",
    },
    BM: {
      title: "Tarikh Produk Sedang Jalan",
      created: "1. Tarikh Produk Dibuat",
      started: "2. Iklan Mula Jalan",
      active: "3. Terakhir Aktif",
      timeline: "Garis Masa Tarikh Iklan Aktif",
      days: "hari",
      ads: "iklan",
      revenue: "Anggaran Hasil",
      product: "Produk",
      status: "PENJEJAKAN AKTIF",
      sample: "Data contoh - gantikan dengan data produk sebenar",
    },
  };

  const t = labels[lang];

  return (
    <main className="min-h-screen bg-[#090611] text-white p-4 sm:p-8">
      <div className="max-w-5xl mx-auto space-y-6">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">
              SAASK.AI
            </h1>
            <p className="text-sm text-slate-400">
              Product Research Dashboard
            </p>
          </div>

          <button
            onClick={() => setLang(lang === "EN" ? "BM" : "EN")}
            className="min-h-11 rounded-lg border border-purple-500/40 bg-purple-900/30 px-5 py-2 text-sm font-semibold"
          >
            {lang === "EN" ? "Bahasa Melayu" : "English"}
          </button>
        </header>

        <section className="rounded-2xl border border-purple-500/25 bg-[#100a1d] p-5 space-y-5">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold tracking-widest text-emerald-400">
                ● {t.status}
              </span>
              <h2 className="mt-2 text-lg font-bold text-purple-200">
                {t.title}
              </h2>
            </div>

            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
              {activeProduct.daysRunning} {t.days}
            </span>
          </div>

          <div className="rounded-xl border border-purple-500/20 bg-[#090611] p-4">
            <p className="text-xs uppercase tracking-wider text-slate-400">
              {t.product}
            </p>
            <h3 className="mt-2 text-xl font-bold">
              {activeProduct.name}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

            <DateCard
              title={t.created}
              date={activeProduct.createdDate}
              color="purple"
            />

            <DateCard
              title={t.started}
              date={activeProduct.adStartedDate}
              color="purple"
            />

            <DateCard
              title={t.active}
              date={activeProduct.lastSeenDate}
              color="green"
            />

          </div>

          <div className="rounded-xl border border-purple-500/30 bg-[#090611] p-4">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-semibold text-slate-200">
                {t.timeline}
              </h3>

              <span className="text-sm text-purple-300">
                {activeProduct.activeAds} {t.ads}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-4 gap-3">
              {activeProduct.adTimeline.map((item) => {
                const percentage =
                  (item.ads / maxTimelineAds) * 100;

                return (
                  <div
                    key={item.date}
                    className="flex flex-col items-center gap-3"
                  >
                    <span className="text-xs font-bold text-purple-300">
                      {item.ads}
                    </span>

                    <div className="flex h-32 w-full items-end justify-center rounded-lg bg-[#120b22] p-2">
                      <div
                        className="w-full rounded-md bg-gradient-to-t from-purple-700 to-purple-400 transition-all"
                        style={{ height: `${percentage}%` }}
                      />
                    </div>

                    <span className="rounded bg-[#1f152d] px-2 py-1 text-xs text-slate-300">
                      {item.date}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">

            <div className="rounded-xl border border-purple-500/20 bg-[#090611] p-4">
              <p className="text-xs text-slate-400">
                {t.ads}
              </p>
              <p className="mt-2 text-2xl font-bold text-purple-300">
                {activeProduct.activeAds}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-[#090611] p-4">
              <p className="text-xs text-slate-400">
                {t.revenue}
              </p>
              <p className="mt-2 text-2xl font-bold text-emerald-300">
                RM {activeProduct.estRevenue.toLocaleString("en-MY")}
              </p>
            </div>

          </div>

          <p className="text-center text-xs text-slate-500">
            {t.sample}
          </p>

        </section>

        <footer className="text-center text-xs text-slate-500">
          SAASK.AI © 2026
        </footer>

      </div>
    </main>
  );
}

function DateCard({ title, date, color }) {
  const borderColor =
    color === "green"
      ? "border-emerald-500/40"
      : "border-purple-500/40";

  const textColor =
    color === "green"
      ? "text-emerald-300"
      : "text-purple-300";

  return (
    <div className={`rounded-xl border ${borderColor} bg-[#090611] p-4`}>
      <p className={`text-xs ${textColor}`}>
        {title}
      </p>
      <p className="mt-3 break-words text-sm font-bold text-white">
        {date}
      </p>
    </div>
  );
}
