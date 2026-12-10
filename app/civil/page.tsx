import type { Metadata } from "next";
import { ExpertiseCard } from "@/components/Expertise";
import Pillars from "@/components/Pillars";
import SectionHead from "@/components/SectionHead";
import { CIVIL_ITEMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "مهندسی عمرانی و سازه | Civil & Construction Engineering — MGNS",
  description:
    "طراحی و اجرای سازه‌های بتنی و فلزی، فونداسیون، ساختمان‌های صنعتی، محوطه‌سازی و مدیریت پروژه‌های عمرانی. Civil engineering, concrete and steel structures, foundations, industrial construction.",
};

export default function CivilPage() {
  return (
    <>
      <Pillars section="civil" />
      <section id="civil" className="mx-auto max-w-7xl px-4 py-14">
        <SectionHead
          en="Our Expertise"
          fa="حوزه‌های تخصصی فعالیت"
          desc="مهم‌ترین بخش سایت: فهرست کامل توانمندی‌های مهندسی شرکت در پنج حوزه — با مانور ویژه روی نیروگاه‌های خورشیدی و پست‌های برق."
        />
        <div className="grid gap-6">
          <ExpertiseCard
            en="Civil Engineering"
            fa="مهندسی عمران"
            items={CIVIL_ITEMS}
            image="/images/steel-structure.jpg"
            alt="مهندسی عمران — سازه فلزی صنعتی"
          />
        </div>
      </section>
    </>
  );
}
