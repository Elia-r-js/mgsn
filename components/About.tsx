import Image from "next/image";
import SectionHead from "./SectionHead";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-14">
      <SectionHead
        en="About MGNS"
        fa="معرفی شرکت — مهندسی امروز، زیرساخت فردا"
      />
      <div className="mb-6 space-y-4">
        <p className="leading-8 text-slate-300">
          مهندسی امروز، زیرساخت فردا — از طراحی و مهندسی تا اجرا، راه‌اندازی و
          بهره‌برداری؛ همراه مطمئن پروژه‌های زیرساختی و انرژی.
        </p>
        <p className="leading-8 text-slate-300">
          مجموعه‌ای مهندسی و پیمانکاری با رویکردی تخصصی در مشاوره، طراحی،
          تأمین تجهیزات، اجرا، نصب، راه‌اندازی و بهره‌برداری پروژه‌های
          زیرساختی، صنعتی و انرژی — در حوزه‌های برق و پست‌های فشار متوسط ۲۰
          کیلوولت، نیروگاه‌های خورشیدی، عمران، مکانیک و تأسیسات ساختمانی و
          صنعتی.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-800">
          <Image
            src="/images/steel-structure.jpg"
            alt="سازه فلزی و سوله صنعتی — پروژه عمرانی MGNS"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="leading-8 text-slate-300">
            معین گستران نیرو سازه (MGNS) مجموعه‌ای مهندسی و پیمانکاری با
            رویکردی تخصصی در زمینه مشاوره، طراحی، تأمین تجهیزات، اجرا، نصب،
            راه‌اندازی و بهره‌برداری پروژه‌های زیرساختی، صنعتی و انرژی است.
            فعالیت‌های این مجموعه در حوزه‌های مهندسی برق، خطوط و پست‌های فشار
            متوسط ۲۰ کیلوولت، نیروگاه‌های خورشیدی، مهندسی عمران، مکانیک و
            تأسیسات ساختمانی و صنعتی متمرکز است.
          </p>
          <p className="mt-4 leading-8 text-slate-300">
            MGNS با تکیه بر دانش فنی، تخصص مهندسی و توان اجرایی، در مسیر توسعه
            زیرساخت‌های پایدار، گسترش انرژی‌های پاک و اجرای پروژه‌های تخصصی گام
            برمی‌دارد. شرکت مهندسی، مشاوره، تأمین و اجرای پروژه‌های زیرساختی،
            انرژی و صنعتی را از طراحی و مهندسی تا اجرا، راه‌اندازی و
            بهره‌برداری همراهی می‌کند.
          </p>
          <dl className="mt-6 space-y-3">
            <div className="rounded-xl border border-slate-800 bg-white/5 p-4">
              <dt className="font-extrabold text-white">چشم‌انداز و مأموریت:</dt>
              <dd className="mt-1 leading-7 text-slate-300">
                توسعه زیرساخت‌های پایدار و انرژی پاک با اجرای دقیق، ایمن و
                استاندارد پروژه‌ها.
              </dd>
            </div>
            <div className="rounded-xl border border-slate-800 bg-white/5 p-4">
              <dt className="font-extrabold text-white">ارزش‌های سازمانی:</dt>
              <dd className="mt-1 leading-7 text-slate-300">
                تخصص مهندسی، ایمنی، شفافیت و تعهد به تحویل.
              </dd>
            </div>
            <div className="rounded-xl border border-slate-800 bg-white/5 p-4">
              <dt className="font-extrabold text-white">توانمندی‌ها:</dt>
              <dd className="mt-1 leading-7 text-slate-300">
                چهار حوزه برق، خورشیدی، عمران و مکانیک و تأسیسات، زیر یک
                قرارداد EPC.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
