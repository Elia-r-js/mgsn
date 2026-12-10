import SectionHead from "./SectionHead";
import { CAPABILITY_CARDS } from "@/lib/data";

export default function Capabilities() {
  return (
    <section id="capabilities" className="bg-black py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          en="Capabilities & Certificates"
          fa="توانمندی‌ها و صلاحیت‌ها"
          desc="گواهینامه‌ها، رتبه‌بندی و تأییدیه‌های رسمی شرکت، در کنار توان فنی و مهندسی، نیروی انسانی متخصص و استانداردهای اجرایی."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITY_CARDS.map((c) => (
            <article key={c.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
              <h3 className="font-extrabold text-white">{c.title}</h3>
              <p className="mt-2 leading-7 text-slate-300">{c.desc}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
            <h3 className="font-extrabold text-white">توان فنی و مهندسی</h3>
            <ul className="mt-3 space-y-1.5 text-sm leading-7 text-slate-300">
              <li>• طراحی پایه و تفصیلی در چهار حوزه تخصصی</li>
              <li>• محاسبات فنی و انتخاب تجهیزات استاندارد</li>
              <li>• نظارت فنی و مهندسی و کنترل پروژه</li>
            </ul>
          </article>
          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
            <h3 className="font-extrabold text-white">نیروی انسانی و تجهیزات</h3>
            <ul className="mt-3 space-y-1.5 text-sm leading-7 text-slate-300">
              <li>• تیم‌های اجرایی و عملیاتی برق، عمران و تأسیسات</li>
              <li>• مهندسین و تکنسین‌های متخصص پروژه‌های صنعتی</li>
              <li>• ماشین‌آلات و تجهیزات اجرایی پروژه</li>
            </ul>
          </article>
          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
            <h3 className="font-extrabold text-white">استانداردهای اجرایی</h3>
            <ul className="mt-3 space-y-1.5 text-sm leading-7 text-slate-300">
              <li>• استانداردهای شرکت توزیع برق در پست و شبکه</li>
              <li>• الزامات ساتبا در اتصال نیروگاه به شبکه</li>
              <li>• تست، تحویل رسمی و خدمات پس از فروش</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
