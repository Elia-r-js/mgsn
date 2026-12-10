import { EMAIL, PROJECT_TYPES } from "@/lib/data";

export default function ContactForm() {
  return (
    <form
      action={`mailto:${EMAIL}`}
      method="post"
      encType="text/plain"
      aria-label="فرم ارتباط با ما"
      className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-bold text-slate-100">نام و نام خانوادگی</span>
          <input
            type="text"
            name="name"
            required
            className="mt-1 w-full rounded-lg border border-slate-700 bg-black px-3 py-2 text-slate-100"
          />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-100">شماره تماس</span>
          <input
            type="tel"
            name="phone"
            dir="ltr"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-black px-3 py-2 text-slate-100"
          />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-100">ایمیل</span>
          <input
            type="email"
            name="email"
            dir="ltr"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-black px-3 py-2 text-slate-100"
          />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-100">نوع پروژه</span>
          <select
            name="projectType"
            className="mt-1 w-full rounded-lg border border-slate-700 bg-black px-3 py-2 text-slate-100"
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-4 block">
        <span className="text-sm font-bold text-slate-100">پیام</span>
        <textarea
          name="message"
          required
          rows={5}
          className="mt-1 w-full rounded-lg border border-slate-700 bg-black px-3 py-2 text-slate-100"
        />
      </label>
      <button
        type="submit"
        className="mt-4 rounded-lg border border-slate-400 px-6 py-3 font-bold text-white transition hover:border-white"
      >
        ارسال پیام
      </button>
    </form>
  );
}
