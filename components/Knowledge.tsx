import SectionHead from "./SectionHead";
import TransformerCalculator from "./TransformerCalculator";
import { KNOWLEDGE_CARDS, PROCESS_STEPS } from "@/lib/data";

export default function Knowledge() {
  return (
    <section id="knowledge" className="mx-auto max-w-7xl px-4 py-14">
      <SectionHead
        en="Knowledge & Technology"
        fa="دانش و فناوری"
        desc="دانش مهندسی به‌روز، مبنای طراحی و اجرای پروژه‌های شرکت است — از طراحی سیستم‌های فتوولتائیک و محاسبات شبکه ۲۰ کیلوولت تا اتوماسیون صنعتی، BMS و پایش عملکرد نیروگاه‌ها."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {KNOWLEDGE_CARDS.map((c) => (
          <article key={c.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
            <h3 className="font-extrabold text-white">{c.title}</h3>
            <p className="mt-2 leading-7 text-slate-300">{c.desc}</p>
          </article>
        ))}
      </div>

      <TransformerCalculator />

      <div className="mt-10">
        <h3 className="text-2xl font-extrabold text-white">مسیر اجرای پروژه</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((s) => (
            <article key={s.n} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-lg font-extrabold text-white ring-1 ring-energy/40">
                {s.n}
              </span>
              <h4 className="mt-3 font-extrabold text-white">{s.title}</h4>
              <p className="mt-1 text-sm leading-7 text-slate-300">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
