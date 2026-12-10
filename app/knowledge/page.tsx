import type { Metadata } from "next";
import Knowledge from "@/components/Knowledge";

export const metadata: Metadata = {
  title: "دانش و فناوری | Engineering Knowledge & Technology — MGNS",
  description:
    "محاسبات مهندسی، فتوولتائیک، پست ۲۰ کیلوولت، اتوماسیون، BMS، تعمیرات پیشگیرانه و محاسبه‌گر ظرفیت ترانس. Engineering calculations, solar, 20 kV, automation, BMS and transformer sizing.",
};

export default function KnowledgePage() {
  return <Knowledge />;
}
