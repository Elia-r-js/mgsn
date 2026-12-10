import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "خدمات مهندسی | Engineering, Procurement, Construction & O&M — MGNS",
  description:
    "خدمات مشاوره، طراحی، تأمین، EPC، نظارت، نصب، راه‌اندازی، سرویس و نگهداری، تعمیرات، نیروی انسانی و پشتیبانی فنی. Engineering services, procurement, construction, maintenance, manpower and technical support.",
};

export default function ServicesPage() {
  return <Services />;
}
