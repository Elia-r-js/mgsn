import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "معرفی شرکت معین گستران نیرو سازه | About Moein Gostaran Niroo Sazeh",
  description:
    "توانمندی‌ها، حوزه‌های فعالیت، رویکرد EPC و خدمات پروژه‌های زیرساختی و انرژی معین گستران نیرو سازه. Learn about MGNS, its expertise, EPC approach and infrastructure projects.",
};

export default function AboutPage() {
  return <About />;
}
