import Image from "next/image";
import SectionHead from "./SectionHead";
import { COMPREHENSIVE_SERVICES, PILLARS } from "@/lib/data";

export type PillarSection = "power" | "renewable" | "civil" | "mechanical";

const PILLAR_INDEX: Record<PillarSection, number> = {
  power: 0,
  renewable: 1,
  civil: 2,
  mechanical: 3,
};

export default function Pillars({ section }: { section?: PillarSection }) {
  const renderedPillars = section ? [PILLARS[PILLAR_INDEX[section]]] : PILLARS;
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionHead
        en="Our Expertise — Four Pillars"
        fa="چهار ستون اصلی هویت تجاری MGNS"
        desc="تمام فعالیت‌های شرکت زیر چهار عنوان اصلی معرفی می‌شوند؛ با خدمات جامع در تمام این حوزه‌ها، از مشاوره تا بهره‌برداری و نگهداری."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {renderedPillars.map((p) => (
          <article
            key={p.en}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm transition hover:border-brand hover:shadow-md"
          >
            <p className="text-xs font-bold tracking-wider text-brand-light">{p.en}</p>
            <h3 className="mt-2 text-lg font-extrabold text-white">{p.fa}</h3>
            <p className="mt-2 leading-7 text-slate-300">{p.desc}</p>
          </article>
        ))}
      </div>
      {!section || section === "power" ? (
        <p className="mt-6 rounded-xl border-s-2 border-energy bg-navy px-4 py-3 text-center text-sm font-bold leading-7 text-white">
          خدمات جامع در تمام حوزه‌ها: {COMPREHENSIVE_SERVICES}
        </p>
      ) : null}

      {!section || section === "renewable" || section === "power" ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {!section || section === "renewable" ? (
            <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-sm">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="/images/solar-farm.jpg"
                  alt="نیروگاه خورشیدی فتوولتائیک — ردیف‌های پنل خورشیدی در مقیاس صنعتی"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-brand-light">Solar Power Plants — Development, EPC &amp; O&amp;M</p>
                <h3 className="mt-2 text-xl font-extrabold text-white">نیروگاه‌های خورشیدی</h3>
                <p className="mt-2 leading-8 text-slate-300">
                  از مطالعات امکان‌سنجی و طراحی مهندسی تا تأمین تجهیزات، اجرا،
                  راه‌اندازی، اتصال به شبکه و بهره‌برداری و نگهداری — توسعه کامل
                  نیروگاه خورشیدی در مقیاس صنعتی و تجاری، زیر یک قرارداد.
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {["مطالعات و طراحی PV", "تأمین پنل و اینورتر", "اجرا و اتصال به شبکه", "بهره‌برداری O&M"].map((x) => (
                    <li key={x} className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-light">
                      {x}
                    </li>
                  ))}
                </ul>
 
              </div>
            </article>
          ) : null}
          {!section || section === "power" ? (
            <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-sm">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/20kw.jpg"
                  alt="پست برق فشار متوسط ۲۰ کیلوولت و ترانسفورماتور"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-energy">20 kV Lines &amp; Substations</p>
                <h3 className="mt-2 text-xl font-extrabold text-white">خطوط و پست‌های برق ۲۰ کیلوولت</h3>
                <p className="mt-2 leading-8 text-slate-300">
                  طراحی، تأمین تجهیزات، احداث، نصب، تست و راه‌اندازی شبکه‌ها و
                  پست‌های برق فشار متوسط — شامل نصب انواع دکل، ساخت اتاق‌های پست
                  مطابق نقشه‌ها و استانداردهای شرکت توزیع، و پست اختصاصی نیروگاه‌ها.
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {["احداث پست ۲۰ kV", "نصب دکل و خطوط", "اتاق پست استاندارد", "تست و راه‌اندازی"].map((x) => (
                    <li key={x} className="rounded-full bg-energy/10 px-3 py-1 text-xs font-semibold text-energy">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
