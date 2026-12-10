export default function SectionHead({
  en,
  fa,
  desc,
}: {
  en: string;
  fa: string;
  desc?: string;
}) {
  return (
    <div className="mb-8">
      <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-brand-light">
        <span className="h-1.5 w-1.5 rounded-full bg-energy" aria-hidden="true" />
        {en}
      </p>
      <h2 className="mt-2 text-3xl font-extrabold text-white md:text-4xl">{fa}</h2>
      {desc ? <p className="mt-3 max-w-3xl leading-8 text-slate-300">{desc}</p> : null}
    </div>
  );
}
