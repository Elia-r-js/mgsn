import type { Metadata } from "next";
import Contact from "@/components/Contact";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "تماس با ما | Contact Moein Gostaran Niroo Sazeh — MGNS",
  description:
    "شماره تماس 09102050108، ایمیل mohammadlou.m69@gmail.com، پیام‌رسان‌ها، آدرس دفتر مرکزی تهران و دفتر ساوه. Contact MGNS by phone, email, messengers or contact form.",
};

export default function ContactPage() {
  return (
    <>
      <Contact />
      <div className="mx-auto max-w-7xl px-4 pb-14">
        <ContactForm />
      </div>
    </>
  );
}
