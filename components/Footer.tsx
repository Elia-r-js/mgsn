import { EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-black py-10 text-white">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <p className="text-xl font-extrabold">معین گستران نیرو سازه (MGNS)</p>
        <p className="mt-2 leading-7 text-slate-300">
          — مهندسی، تأمین تجهیزات و اجرای پروژه‌های برق، انرژی، عمران و تأسیسات
          · تهران و ساوه (شهر صنعتی کاوه)
        </p>
        <p className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm">
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="font-bold text-brand-light">
            اینستاگرام {INSTAGRAM_HANDLE}
          </a>
          <span className="text-slate-600">·</span>
          <a href={PHONE_TEL} className="font-bold" dir="ltr">
            {PHONE_DISPLAY}
          </a>
          <span className="text-slate-600">·</span>
          <a href={`mailto:${EMAIL}`} className="font-bold" dir="ltr">
            {EMAIL}
          </a>
        </p>
        <p className="mt-6 text-xs tracking-wide text-slate-400">
          MOEIN GOSTARAN NIROO SAZEH — ENGINEERING, PROCUREMENT, CONSTRUCTION
          &amp; ENERGY SOLUTIONS
        </p>
      </div>
    </footer>
  );
}
