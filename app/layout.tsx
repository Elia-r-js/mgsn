import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const vazirmatn = localFont({
  src: "./fonts/Vazirmatn-VariableFont_wght.ttf",
  weight: "100 900",
  variable: "--font-vazirmatn",
  display: "swap",
  fallback: ["Tahoma", "Segoe UI", "system-ui", "sans-serif"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title:
    "معین گستران نیرو سازه MGNS | نیروگاه خورشیدی، پست و خطوط ۲۰ کیلوولت، EPC | Moein Gostaran Niroo Sazeh",
  description:
    "شرکت معین گستران نیرو سازه (MGNS) — پیمانکار EPC در مهندسی برق، خطوط و پست‌های ۲۰ کیلوولت، نیروگاه‌های خورشیدی، عمران، مکانیک و تأسیسات (MEP). پیمانکار مورد تأیید شرکت توزیع برق و ساتبا، دارای گرید نیرو و ابنیه. دفاتر تهران و ساوه (شهر صنعتی کاوه).",
  keywords: [
    "معین گستران نیرو سازه",
    "MGNS",
    "Moein Gostaran Niroo Sazeh",
    "نیروگاه خورشیدی",
    "پست برق 20 کیلوولت",
    "خطوط انتقال برق",
    "پیمانکار EPC",
    "ساتبا",
    "شرکت توزیع برق",
    "تأسیسات MEP",
    "عمران صنعتی",
    "ساوه",
    "شهر صنعتی کاوه",
    "solar power plant",
    "20kV substation",
    "EPC contractor Iran",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    title: "معین گستران نیرو سازه MGNS — از اندیشه تا انرژی، از طراحی تا سازندگی",
    description:
      "مهندسی، تأمین تجهیزات و اجرای پروژه‌های برق ۲۰ کیلوولت، نیروگاه خورشیدی، عمران، مکانیک و تأسیسات. Engineering, Procurement, Construction & Energy Solutions.",
    images: [{ url: "/images/hero-pylon-wide.jpg", width: 2352, height: 1008 }],
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="font-sans">
        <div className="min-h-screen bg-black">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
