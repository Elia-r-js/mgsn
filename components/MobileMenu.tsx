"use client";

import { useState } from "react";
import Link from "next/link";
import { EXPERTISE_NAV_ITEMS, NAV_ITEMS } from "@/lib/data";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label="باز کردن منو"
        className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-bold text-slate-200"
      >
        ☰ منو
      </button>
      {open ? (
        <nav
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-t border-slate-800 bg-black px-4 py-3"
          aria-label="منوی موبایل"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 font-semibold text-slate-300 hover:bg-white/10"
                >
                  {item.label}
                </Link>
                {item.id === "expertise" ? (
                  <ul className="mx-3 space-y-1 border-s border-slate-800 ps-3">
                    {EXPERTISE_NAV_ITEMS.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-400 hover:bg-white/10 hover:text-white"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
