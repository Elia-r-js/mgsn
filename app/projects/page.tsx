import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "پروژه‌ها و سوابق اجرایی | Projects & Completed Works — MGNS",
  description:
    "نمونه پروژه‌های برق، پست و ترانس، نیروگاه خورشیدی، پست ۲۰ کیلوولت، سرویس تجهیزات و سازه‌های صنعتی. Electrical, substation, solar, 20 kV, maintenance and industrial projects.",
};

export default function ProjectsPage() {
  return <Projects />;
}
