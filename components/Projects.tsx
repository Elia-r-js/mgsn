import SectionHead from "./SectionHead";
import ProjectsExplorer from "./ProjectsExplorer";
import { PROJECT_RECORDS } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="bg-black py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          en="Projects"
          fa="پروژه‌ها و سوابق اجرایی"
          desc="ویترین توانایی‌های اجرایی شرکت — به تفکیک حوزه فعالیت. گزارش تصویری پروژه‌ها در صفحه اینستاگرام شرکت منتشر می‌شود."
        />
        <ProjectsExplorer />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECT_RECORDS.map((r) => (
            <article key={r.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-sm">
              <h4 className="font-extrabold text-white">{r.title}</h4>
              <p className="mt-1 text-sm leading-7 text-slate-300">{r.desc}</p>
              <p className="mt-2 text-xs font-semibold text-slate-400">{r.loc}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm leading-8 text-slate-300">
          برای هر پروژه، نام پروژه، کارفرما، محل اجرا، شرح خدمات، سال اجرا،
          تصاویر و وضعیت پروژه (تکمیل‌شده یا در حال اجرا) در سوابق شرکت ثبت
          می‌شود؛ جزئیات کامل هر پروژه هنگام استعلام در اختیار کارفرما قرار
          می‌گیرد.
        </p>
      </div>
    </section>
  );
}
