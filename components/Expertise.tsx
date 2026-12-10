import Image from "next/image";
import SectionHead from "./SectionHead";
import {
  CIVIL_ITEMS,
  ELECTRICAL_ITEMS,
  MECHANICAL_ITEMS,
  MEP_ITEMS,
  SOLAR_ITEMS,
} from "@/lib/data";

export function ExpertiseCard({
  en,
  fa,
  items,
  image,
  alt,
  wide,
}: {
  en: string;
  fa: string;
  items: string[];
  image?: string;
  alt?: string;
  wide?: boolean;
}) {
  return (
    <article
      className={`rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      {image ? (
        <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl">
          <Image
            src={image}
            alt={alt ?? fa}
            fill
            sizes={wide ? "(max-width: 768px) 100vw, 1280px" : "(max-width: 768px) 100vw, 50vw"}
            className="object-cover"
          />
        </div>
      ) : null}
      <p className="text-xs font-bold text-brand-light">{en}</p>
      <h3 className="mt-1 text-xl font-extrabold text-white">{fa}</h3>
      <ul className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
        {items.map((x) => (
          <li key={x} className="flex gap-2 text-sm leading-7 text-slate-300">
            <span className="text-energy">•</span>
            <span>{x}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Expertise() {
  return (
    <section id="expertise" className="bg-black py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          en="Our Expertise"
          fa="حوزه‌های تخصصی فعالیت"
          desc="مهم‌ترین بخش سایت: فهرست کامل توانمندی‌های مهندسی شرکت در پنج حوزه — با مانور ویژه روی نیروگاه‌های خورشیدی و پست‌های برق."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <ExpertiseCard
            en="Solar Power Plants — Development, EPC & O&M"
            fa="نیروگاه‌های خورشیدی"
            items={SOLAR_ITEMS}
            image="/images/solar-farm.jpg"
            alt="نیروگاه خورشیدی — Solar Power Plant"
            wide
          />
          <ExpertiseCard
            en="Electrical Engineering"
            fa="مهندسی برق"
            items={ELECTRICAL_ITEMS}
            image="/images/powerline.jpg"
            alt="مهندسی برق — دکل و خطوط انتقال"
          />
          <ExpertiseCard
            en="Civil Engineering"
            fa="مهندسی عمران"
            items={CIVIL_ITEMS}
            image="/images/steel-structure.jpg"
            alt="مهندسی عمران — سازه فلزی صنعتی"
          />
          <ExpertiseCard
            en="Mechanical Engineering"
            fa="مهندسی مکانیک"
            items={MECHANICAL_ITEMS}
          />
          <ExpertiseCard
            en="MEP Services"
            fa="تأسیسات ساختمانی و صنعتی (MEP)"
            items={MEP_ITEMS}
          />
        </div>
      </div>
    </section>
  );
}
