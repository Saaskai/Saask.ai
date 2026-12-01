import React, { useEffect, useState } from "react";

export default function App() {
  const [lang, setLang] = useState("BM");
  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("saask_products")) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    name: "",
    created: new Date().toISOString().slice(0, 10),
    adStarted: "",
    ads: 0,
    spend: 0,
    revenue: 0
  });

  useEffect(() => {
    localStorage.setItem("saask_products", JSON.stringify(products));
  }, [products]);

  const bm = lang === "BM";
  const totalSpend = products.reduce((s, p) => s + Number(p.spend), 0);
  const totalRevenue = products.reduce((s, p) => s + Number(p.revenue), 0);
  const totalAds = products.reduce((s, p) => s + Number(p.ads), 0);
  const roas = totalSpend > 0 ? totalRevenue / totalSpend : 0;

  function addProduct(e) {
    e.preventDefault();
    if (!form.name.trim()) return;

    setProducts([
      ...products,
      { ...form, id: Date.now() }
    ]);

    setForm({
      name: "",
      created: new Date().toISOString().slice(0, 10),
      adStarted: "",
      ads: 0,
      spend: 0,
      revenue: 0
    });
  }

  function removeProduct(id) {
    setProducts(products.filter(p => p.id !== id));
  }

  const money = value =>
    "RM " + Number(value).toLocaleString("en-MY", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  return (
    <main className="min-h-screen bg-[#090611] text-white p-4">
      <div className="max-w-5xl mx-auto space-y-6">

        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-purple-400">
              SAASK.AI
            </h1>
            <p className="text-slate-400 text-sm">
              Product Research & Tracking Dashboard
            </p>
          </div>
          <button
            onClick={() => setLang(lang === "BM" ? "EN" : "BM")}
            className="bg-purple-800 px-4 py-2 rounded-lg"
          >
            {bm ? "English" : "Bahasa Melayu"}
          </button>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            [bm ? "Jumlah Produk" : "Products", products.length],
            [bm ? "Jumlah Iklan" : "Total Ads", totalAds],
            [bm ? "Jumlah Belanja" : "Total Spend", money(totalSpend)],
            [bm ? "Jumlah Hasil" : "Total Revenue", money(totalRevenue)]
          ].map(([label, value]) => (
            <div key={label}
              className="bg-[#171020] border border-purple-900 rounded-xl p-4">
              <p className="text-slate-400 text-sm">{label}</p>
              <p className="text-xl font-bold text-purple-300 mt-2">
                {value}
              </p>
            </div>
          ))}
        </section>

        <section className="bg-[#171020] border border-purple-800 rounded-xl p-5">
          <h2 className="text-xl font-bold mb-4">
            {bm ? "Tambah Produk Baharu" : "Add New Product"}
          </h2>

          <form onSubmit={addProduct} className="grid gap-4 md:grid-cols-2">
            <input
              required
              placeholder={bm ? "Nama produk" : "Product name"}
              value={form.name}
              onChange={e => setForm({...form, name:e.target.value})}
              className="bg-[#090611] border border-purple-700 rounded-lg p-3"
            />

            <label className="text-sm text-slate-300">
              {bm ? "Tarikh produk dibuat" : "Product created"}
              <input
                type="date"
                value={form.created}
                onChange={e => setForm({...form, created:e.target.value})}
                className="block w-full bg-[#090611] border border-purple-700 rounded-lg p-3 mt-1"
              />
            </label>

            <label className="text-sm text-slate-300">
              {bm ? "Tarikh iklan bermula" : "Ad start date"}
              <input
                type="date"
                value={form.adStarted}
                onChange={e => setForm({...form, adStarted:e.target.value})}
                className="block w-full bg-[#090611] border border-purple-700 rounded-lg p-3 mt-1"
              />
            </label>

            <label className="text-sm text-slate-300">
              {bm ? "Jumlah iklan aktif" : "Active ads"}
              <input
                type="number"
                min="0"
                value={form.ads}
                onChange={e => setForm({...form, ads:e.target.value})}
                className="block w-full bg-[#090611] border border-purple-700 rounded-lg p-3 mt-1"
              />
            </label>

            <label className="text-sm text-slate-300">
              {bm ? "Belanja iklan (RM)" : "Ad spend (RM)"}
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.spend}
                onChange={e => setForm({...form, spend:e.target.value})}
                className="block w-full bg-[#090611] border border-purple-700 rounded-lg p-3 mt-1"
              />
            </label>

            <label className="text-sm text-slate-300">
              {bm ? "Hasil jualan (RM)" : "Revenue (RM)"}
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.revenue}
                onChange={e => setForm({...form, revenue:e.target.value})}
                className="block w-full bg-[#090611] border border-purple-700 rounded-lg p-3 mt-1"
              />
            </label>

            <button
              type="submit"
              className="md:col-span-2 bg-purple-700 hover:bg-purple-600 rounded-lg p-3 font-bold"
            >
              + {bm ? "Tambah Produk" : "Add Product"}
            </button>
          </form>
        </section>

        <section className="bg-[#171020] border border-purple-800 rounded-xl p-5">
          <h2 className="text-xl font-bold mb-4">
            {bm ? "Analisis ROAS" : "ROAS Analytics"}
          </h2>
          <p className="text-slate-400">
            {bm ? "Pulangan perbelanjaan iklan" : "Return on Ad Spend"}
          </p>
          <p className="text-4xl font-bold text-green-400 mt-2">
            {roas.toFixed(2)}x
          </p>
          <p className="text-sm text-slate-400 mt-2">
            {bm ? "ROAS = Hasil jualan ÷ Belanja iklan" :
              "ROAS = Revenue ÷ Ad Spend"}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">
            {bm ? "Senarai Produk" : "Product List"}
          </h2>

          {products.length === 0 && (
            <p className="text-slate-400 bg-[#171020] rounded-xl p-5">
              {bm ? "Belum ada produk. Tambah produk pertama anda." :
                "No products yet. Add your first product."}
            </p>
          )}

          {products.map(p => {
            const productRoas = Number(p.spend) > 0
              ? Number(p.revenue) / Number(p.spend) : 0;

            return (
              <div key={p.id}
                className="bg-[#171020] border border-purple-900 rounded-xl p-4 space-y-2">
                <div className="flex justify-between gap-3">
                  <h3 className="font-bold text-lg">{p.name}</h3>
                  <button
                    onClick={() => removeProduct(p.id)}
                    className="text-red-400 text-sm"
                  >
                    {bm ? "Padam" : "Delete"}
                  </button>
                </div>
                <p className="text-sm text-slate-400">
                  {bm ? "Dicipta:" : "Created:"} {p.created}
                </p>
                <p className="text-sm text-slate-400">
                  {bm ? "Iklan bermula:" : "Ads started:"} {p.adStarted || "-"}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
                  <p>{bm ? "Iklan" : "Ads"}: {p.ads}</p>
                  <p>Spend: {money(p.spend)}</p>
                  <p>Revenue: {money(p.revenue)}</p>
                  <p className="text-green-400 font-bold">
                    ROAS: {productRoas.toFixed(2)}x
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        <footer className="text-center text-xs text-slate-500 py-4">
          SAASK.AI © 2026
        </footer>
      </div>
    </main>
  );
}
