import type { Metadata } from "next";
import Capabilities from "@/components/Capabilities";

export const metadata: Metadata = {
  title: "توانمندی‌ها و صلاحیت‌ها | Capabilities, Certificates & Qualifications — MGNS",
  description:
    "گواهینامه‌ها، رتبه‌بندی، تأییدیه شرکت توزیع برق، ساتبا، گرید نیرو و ابنیه، HSE، نیروی متخصص و استانداردهای اجرا. Certificates, qualifications, HSE, technical capabilities and executive standards.",
};

export default function CapabilitiesPage() {
  return <Capabilities />;
}
