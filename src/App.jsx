          {/* LIVE RUNNING PRODUCT & AD DATES PANEL */}
          <div className="rounded-2xl border border-purple-500/25 bg-[#100a1d] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-300">
                  {lang === "BM" ? "Tarikh Produk Sedang Jalan" : "Live Running Product Dates"}
                </h2>
              </div>
              <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold text-emerald-300">
                {activeProduct.adStartedDate} → {activeProduct.lastSeenDate} ({activeProduct.daysRunning}d)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs">
              <div className="rounded-xl border border-purple-500/15 bg-[#090611] p-3">
                <div className="text-[11px] uppercase tracking-wide text-slate-400">
                  {lang === "BM" ? "1. Tarikh Produk Dibuat" : "1. Product Created"}
                </div>
                <div className="mt-1 text-sm font-bold text-white">{activeProduct.createdDate}</div>
              </div>

              <div className="rounded-xl border border-purple-400/25 bg-[#0e081c] p-3">
                <div className="text-[11px] uppercase tracking-wide text-purple-300">
                  {lang === "BM" ? "2. Iklan Mulai Jalan" : "2. Ad Started"}
                </div>
                <div className="mt-1 text-sm font-bold text-purple-200">{activeProduct.adStartedDate}</div>
              </div>

              <div className="rounded-xl border border-emerald-400/25 bg-[#071310] p-3">
                <div className="text-[11px] uppercase tracking-wide text-emerald-300">
                  {lang === "BM" ? "3. Terakhir Aktif" : "3. Last Active"}
                </div>
                <div className="mt-1 text-sm font-bold text-emerald-200">
                  {activeProduct.lastSeenDate} • {activeProduct.daysRunning} {lang === "BM" ? "hari" : "days"}
                </div>
              </div>
            </div>

            {/* ACTIVE ADS TIMELINE BARS */}
            <div className="rounded-xl border border-purple-500/15 bg-[#090611] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">
                  {lang === "BM" ? "Garis Masa Tanggal Iklan Aktif" : "Active Ads Date Timeline"}
                </span>
                <span className="text-purple-300">{activeProduct.activeAds} ads • {activeProduct.estRevenue}/mo</span>
              </div>

              <div className="grid grid-cols-5 gap-2 pt-2">
                {activeProduct.adTimeline.map((pt) => {
                  const pct = Math.max(18, Math.round((pt.ads / maxTimelineAds) * 100));
                  return (
                    <div key={pt.date} className="flex flex-col items-center gap-1.5">
                      <span className="text-[11px] font-bold text-purple-200">{pt.ads} iklan</span>
                      <div className="flex h-20 w-full items-end justify-center rounded-lg bg-[#120b22] p-1">
                        <div
                          className="w-full rounded-md bg-gradient-to-t from-purple-700 to-purple-400 transition-all"
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="rounded bg-[#150d26] px-1.5 py-0.5 text-[10px] font-medium text-slate-200">
                        {pt.date}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
