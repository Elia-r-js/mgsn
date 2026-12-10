"use client";

import { useMemo, useState } from "react";

const SIZES = [25, 50, 75, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150];

function faNum(n: number): string {
  return String(n).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

export default function TransformerCalculator() {
  const [kw, setKw] = useState("160");
  const [pf, setPf] = useState("0.85");
  const [margin, setMargin] = useState("20");

  const result = useMemo(() => {
    const kwN = parseFloat(kw);
    const pfN = parseFloat(pf);
    const mgN = parseFloat(margin);
    if (!kwN || kwN <= 0 || !pfN || pfN <= 0 || pfN > 1) return null;
    const mg = Number.isNaN(mgN) || mgN < 0 ? 0 : mgN;
    const kva = kwN / pfN;
    const kvaM = kva * (1 + mg / 100);
    const pick = SIZES.find((s) => s >= kvaM) ?? null;
    return { kva: Math.round(kva), kvaM: Math.round(kvaM), pick };
  }, [kw, pf, margin]);

  return (
    <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
      <h3 className="text-xl font-extrabold text-white">محاسبه‌گر تقریبی ظرفیت ترانس</h3>
      <p className="mt-2 leading-8 text-slate-300">
        توان مصرفی واحد صنعتی‌تان را وارد کنید تا ظرفیت تقریبی ترانس و سایز
        استاندارد پیشنهادی را ببینید. برای انتخاب نهایی، بازدید و بررسی بار
        واقعی لازم است.
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <label className="block">
          <span className="text-sm font-bold text-slate-100">توان مصرفی کل (کیلووات)</span>
          <input
            type="number"
            value={kw}
            min={1}
            max={100000}
            step={1}
            onChange={(e) => setKw(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-black px-3 py-2 text-slate-100 placeholder:text-slate-500"
          />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-100">ضریب توان (PF) — معمولاً بین ۰٫۸ تا ۰٫۹۵</span>
          <input
            type="number"
            value={pf}
            min={0.5}
            max={1}
            step={0.01}
            onChange={(e) => setPf(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-black px-3 py-2 text-slate-100 placeholder:text-slate-500"
            dir="ltr"
          />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-100">حاشیه اطمینان و توسعه آینده (٪)</span>
          <input
            type="number"
            value={margin}
            min={0}
            max={100}
            step={1}
            onChange={(e) => setMargin(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-black px-3 py-2 text-slate-100 placeholder:text-slate-500"
          />
        </label>
      </div>
      <div className="mt-5 grid gap-4 text-center md:grid-cols-3">
        <div className="rounded-xl bg-white/5 p-4">
          <p className="text-sm font-bold text-slate-400">ظرفیت محاسباتی</p>
          <p className="mt-1 text-2xl font-extrabold text-white">
            {result ? `${faNum(result.kva)} kVA` : "—"}
          </p>
        </div>
        <div className="rounded-xl bg-white/5 p-4">
          <p className="text-sm font-bold text-slate-400">با حاشیه اطمینان</p>
          <p className="mt-1 text-2xl font-extrabold text-white">
            {result ? `${faNum(result.kvaM)} kVA` : "—"}
          </p>
        </div>
        <div className="rounded-xl bg-energy/10 p-4">
          <p className="text-sm font-bold text-slate-400">سایز استاندارد پیشنهادی</p>
          <p className="mt-1 text-2xl font-extrabold text-energy">
            {result ? (result.pick ? `${faNum(result.pick)} kVA` : "بالای ۳۱۵۰ kVA — نیازمند طراحی اختصاصی") : "—"}
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs leading-7 text-slate-400">
        سایزهای استاندارد ترانس توزیع: ۲۵ تا ۳۱۵۰ kVA. این محاسبه تقریبی است و
        جایگزین طراحی مهندسی و تأیید شرکت توزیع برق نیست.
      </p>
    </div>
  );
}
