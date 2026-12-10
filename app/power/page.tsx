import type { Metadata } from "next";
import { ExpertiseCard } from "@/components/Expertise";
import Pillars from "@/components/Pillars";
import SectionHead from "@/components/SectionHead";
import { ELECTRICAL_ITEMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "نیرو و مهندسی برق | Power & Electrical Engineering — MGNS",
  description:
    "طراحی و اجرای برق، خطوط و پست‌های ۲۰ کیلوولت، تابلوها، حفاظت، کنترل، ارتینگ و سیستم‌های الکتریکی. Power engineering, 20 kV lines, substations, panels, protection and control.",
};

export default function PowerPage() {
  return (
    <>
      <Pillars section="power" />
      <section id="power" className="mx-auto max-w-7xl px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <SectionHead
            en="Our Expertise"
            fa="حوزه‌های تخصصی فعالیت"
            desc="مهم‌ترین بخش سایت: فهرست کامل توانمندی‌های مهندسی شرکت در پنج حوزه — با مانور ویژه روی نیروگاه‌های خورشیدی و پست‌های برق."
          />
          <div className="grid gap-6">
            <ExpertiseCard
              en="Electrical Engineering"
              fa="مهندسی برق"
              items={ELECTRICAL_ITEMS}
              image="/images/powerline.jpg"
              alt="مهندسی برق — دکل و خطوط انتقال"
            />
          </div>
        </div>
      </section>
    </>
  );
}
