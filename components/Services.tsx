import Image from "next/image";
import SectionHead from "./SectionHead";
import {
  ENGINEERING_SERVICES,
  MAINTENANCE_ITEMS,
  MANPOWER_ITEMS,
  SUPPORT_ITEMS,
} from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-14">
      <SectionHead
        en="Our Services"
        fa="خدمات مهندسی شرکت"
        desc="جدا از رشته‌های مهندسی، این‌ها خدماتی است که شرکت در هر پروژه به کارفرما ارائه می‌دهد — از ایده تا بهره‌برداری."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ENGINEERING_SERVICES.map((s) => (
          <article key={s.fa} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
            <h3 className="font-extrabold text-white">{s.fa}</h3>
            <p className="mt-1 text-xs font-semibold tracking-wide text-slate-400">{s.en}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
          <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl">
            <Image
              src="/images/monthly-sevice.jpg"
              alt="سرویس و نگهداری"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <p className="text-xs font-bold text-brand-light">Maintenance &amp; Services</p>
          <h3 className="mt-1 text-lg font-extrabold text-white">سرویس و نگهداری</h3>
          <ul className="mt-3 space-y-1.5">
            {MAINTENANCE_ITEMS.map((x) => (
              <li key={x} className="flex gap-2 text-sm leading-7 text-slate-300">
                <span className="text-energy">•</span>
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
          <p className="text-xs font-bold text-brand-light">Specialized Manpower Supply</p>
          <h3 className="mt-1 text-lg font-extrabold text-white">تأمین نیروی انسانی متخصص</h3>
          <ul className="mt-3 space-y-1.5">
            {MANPOWER_ITEMS.map((x) => (
              <li key={x} className="flex gap-2 text-sm leading-7 text-slate-300">
                <span className="text-energy">•</span>
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
          <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl">
            <Image
              src="/images/مدیریت و پشتیبانیفنی.jpg"
              alt="مدیریت و پشتیبانی فنی"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <p className="text-xs font-bold text-brand-light">Technical Support &amp; Management</p>
          <h3 className="mt-1 text-lg font-extrabold text-white">مدیریت و پشتیبانی فنی</h3>
          <ul className="mt-3 space-y-1.5">
            {SUPPORT_ITEMS.map((x) => (
              <li key={x} className="flex gap-2 text-sm leading-7 text-slate-300">
                <span className="text-energy">•</span>
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
