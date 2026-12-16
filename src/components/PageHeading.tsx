export default function PageHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="animate-fadeUp text-center">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="mt-4 text-5xl sm:text-6xl">{title}</h1>
      {subtitle && <p className="mt-4 text-xs uppercase tracking-[0.2em] text-stone-450">{subtitle}</p>}
      <div className="mx-auto mt-8 h-px w-12 bg-gold" />
    </div>
  );
}
