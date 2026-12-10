import Link from "next/link";
import MobileMenu from "./MobileMenu";
import { EXPERTISE_NAV_ITEMS, NAV_ITEMS, PHONE_DISPLAY, PHONE_TEL } from "@/lib/data";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <img src="/images/logo.jpg" alt="moein-gostar" width={45}/>
          <span className="leading-tight">
            <span className="block text-base font-extrabold text-white">معین گستران نیرو سازه</span>
            <span className="block text-[11px] tracking-wide text-slate-400">
              Moein Gostaran Niroo Sazeh
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-semibold text-slate-300 lg:flex" aria-label="منوی اصلی">
          {NAV_ITEMS.map((item) =>
            item.id === "expertise" ? (
              <div key={item.id} className="group relative">
                <Link href={item.href} className="transition hover:text-yellow-600">
                  {item.label}
                </Link>
                <div className="invisible absolute start-0 top-full z-50 min-w-64 rounded-xl border border-slate-800 bg-black p-2 shadow-lg group-focus-within:visible group-hover:visible">
                  {EXPERTISE_NAV_ITEMS.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-yellow-600"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.id} href={item.href} className="transition hover:text-yellow-600">
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={PHONE_TEL}
            className="hidden rounded-lg bg-yellow-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-yellow-800 sm:block"
          >
            {PHONE_DISPLAY}
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
