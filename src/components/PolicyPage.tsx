import PageHeading from "./PageHeading";

export default function PolicyPage({
  title,
  updated = "December 2026",
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="container-luxe max-w-3xl py-16 sm:py-24">
      <PageHeading eyebrow="Client Care" title={title} subtitle={`Last updated ${updated}`} />
      <div className="prose-luxe mt-14">
        <p className="border-l-2 border-gold bg-cream px-5 py-4 text-sm italic">
          This page is a placeholder. Replace this text with your final policy before launch.
        </p>
        {children}
      </div>
    </div>
  );
}
