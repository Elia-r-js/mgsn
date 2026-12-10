import SectionHead from "./SectionHead";
import {
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DIGITS,
  PHONE_DISPLAY,
  PHONE_TEL,
  SAVEH_OFFICE,
  TEHRAN_OFFICE,
  WHATSAPP_URL,
} from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="bg-black py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHead
          en="Contact Us"
          fa="ارتباط با ما"
          desc="برای بازدید، استعلام یا مشاوره مهندسی، با تماس مستقیم یا پیام‌رسان‌ها در ارتباط باشید."
        />
        <div className="grid gap-8 ">
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
              <h3 className="font-extrabold text-white">تماس مستقیم</h3>
              <a href={PHONE_TEL} className="mt-1 block text-xl font-extrabold text-brand-light" dir="ltr">
                {PHONE_DISPLAY}
              </a>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
              <h3 className="font-extrabold text-white">ایمیل</h3>
              <a href={`mailto:${EMAIL}`} className="mt-1 block font-bold text-brand-light" dir="ltr">
                {EMAIL}
              </a>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
              <h3 className="font-extrabold text-white">اینستاگرام شرکت</h3>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="mt-1 block font-bold text-brand-light" dir="ltr">
                {INSTAGRAM_HANDLE}
              </a>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
              <h3 className="font-extrabold text-white">دفتر مرکزی — تهران</h3>
              <p className="mt-1 leading-7 text-slate-300">{TEHRAN_OFFICE}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
              <h3 className="font-extrabold text-white">دفتر ساوه</h3>
              <p className="mt-1 leading-7 text-slate-300">{SAVEH_OFFICE}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
              <h3 className="font-extrabold text-white">پیام‌رسان‌ها</h3>
              <ul className="mt-2 space-y-1 text-slate-300">
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-bold text-brand-light">
                    واتساپ
                  </a>
                </li>
                <li>تلگرام — با همین شماره تماس ({PHONE_DIGITS})</li>
                <li>روبیکا — با همین شماره تماس ({PHONE_DIGITS})</li>
                <li>ایتا — با همین شماره تماس ({PHONE_DIGITS})</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
