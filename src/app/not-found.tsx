import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-luxe py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-5xl sm:text-6xl">This page has wandered off</h1>
      <p className="mt-6 text-ink/70">The piece you&rsquo;re looking for may no longer be available.</p>
      <Link href="/" className="btn-dark mt-10">Return Home</Link>
    </div>
  );
}
