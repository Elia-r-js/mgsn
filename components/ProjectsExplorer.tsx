"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { PROJECTS, PROJECT_FILTERS } from "@/lib/data";

export default function ProjectsExplorer() {
  const [filter, setFilter] = useState("all");

  const visible = useMemo(
    () => PROJECTS.filter((p) => filter === "all" || p.cats.includes(filter)),
    [filter],
  );

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="فیلتر پروژه‌ها">
        {PROJECT_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              filter === f.key
                ? "bg-energy text-black"
                : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-brand"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <article
            key={p.title}
            className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-sm"
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={p.image}
                alt={p.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-bold text-brand-light">{p.tag}</p>
              <h3 className="mt-1 text-lg font-extrabold text-white">{p.title}</h3>
              <p className="mt-2 leading-7 text-slate-300">{p.desc}</p>
              <dl className="mt-3 space-y-1 border-t border-white/10 pt-3 text-sm">
                {p.details.map(([k, v]) => (
                  <div key={k} className="flex gap-2">
                    <dt className="shrink-0 font-bold text-white">{k}:</dt>
                    <dd className="text-slate-300">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
