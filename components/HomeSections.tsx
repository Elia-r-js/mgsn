import Link from "next/link";

const HOME_SECTIONS = [
  {
    title: "معرفی شرکت",
    href: "/about",
    summary:
      "معین گستران نیرو سازه (MGNS)، مجموعه‌ای مهندسی و پیمانکاری تخصصی برای پروژه‌های زیرساختی، صنعتی و انرژی از طراحی تا بهره‌برداری.",
  },
  {
    title: "نیرو",
    href: "/power",
    summary:
      "طراحی و اجرای برق، خطوط و پست‌های ۲۰ کیلوولت، تابلوها، سیستم‌های حفاظت و کنترل، ارتینگ، نورپردازی و تجهیزات برق اضطراری.",
  },
  {
    title: "تجدیدپذیر / نیروگاه خورشیدی",
    href: "/renewable",
    summary:
      "مطالعات، طراحی، تأمین، اجرا، راه‌اندازی، اتصال به شبکه و O&M نیروگاه‌های خورشیدی صنعتی و تجاری.",
  },
  {
    title: "عمرانی",
    href: "/civil",
    summary:
      "طراحی و اجرای سازه‌های بتنی و فلزی، فونداسیون، ساختمان‌های صنعتی، محوطه‌سازی، خاک‌برداری و مدیریت پروژه.",
  },
  {
    title: "مکانیکال و MEP",
    href: "/mechanical",
    summary:
      "سیستم‌های مکانیکی، لوله‌کشی، پمپاژ، HVAC، تهویه، اطفای حریق، تأسیسات آب و فاضلاب و سیستم‌های BMS.",
  },
  {
    title: "خدمات مهندسی",
    href: "/services",
    summary:
      "مشاوره، مطالعات، طراحی، تأمین، EPC، نظارت، نصب، راه‌اندازی، O&M، تعمیرات، تأمین نیروی انسانی و پشتیبانی فنی.",
  },
  {
    title: "پروژه‌ها",
    href: "/projects",
    summary:
      "سوابق اجرایی پروژه‌های برق، پست و ترانس، نیروگاه خورشیدی، پست ۲۰ کیلوولت، سرویس تجهیزات و ساختمان‌های صنعتی.",
  },
  {
    title: "توانمندی‌ها",
    href: "/capabilities",
    summary:
      "گواهینامه‌ها، رتبه‌بندی، تأییدیه شرکت توزیع برق، ساتبا، گرید نیرو و ابنیه، HSE، نیروی متخصص و استانداردهای اجرا.",
  },
  {
    title: "دانش و فناوری",
    href: "/knowledge",
    summary:
      "محاسبات مهندسی، انتخاب تجهیزات، فتوولتائیک، ۲۰ کیلوولت، اتوماسیون، BMS، تعمیرات پیشگیرانه و محاسبه‌گر ترانس.",
  },
  {
    title: "تماس با ما",
    href: "/contact",
    summary:
      "تماس مستقیم با شماره 09102050108، ایمیل، پیام‌رسان‌ها، فرم ارتباط و آدرس دفتر مرکزی تهران و دفتر ساوه.",
  },
];

export default function HomeSections() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HOME_SECTIONS.map((item) => (
          <article key={item.href} className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-white">{item.title}</h2>
            <p className="mt-3 leading-7 text-slate-300">{item.summary}</p>
            <Link href={item.href} className="mt-4 inline-block font-bold text-energy transition hover:text-energy-soft">
              بیشتر بخوانید
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
