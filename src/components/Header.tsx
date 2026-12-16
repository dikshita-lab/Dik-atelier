"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon } from "./Icons";

// On wide screens the menu is split around the centred logo: "left" links sit
// before it, "right" links sit before the wishlist and bag icons.
const nav = [
  { href: "/traditional", label: "Traditional", side: "left" },
  { href: "/western", label: "Western", side: "left" },
  { href: "/about", label: "About", side: "right" },
  { href: "/founder", label: "Meet the Founder", side: "left" },
  { href: "/contact", label: "Contact", side: "right" },
] as const;

function DesktopLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`link-underline whitespace-nowrap text-[11px] uppercase tracking-luxe ${active ? "after:scale-x-100" : ""}`}
    >
      {label}
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { bagCount, wishlist, ready } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <div className="bg-ink py-2 text-center text-[10px] uppercase tracking-luxe text-ivory/80">
        Complimentary shipping across India on orders above ₹5,000
      </div>
      <header
        className={`sticky top-0 z-40 transition-colors duration-500 ${
          overHero
            ? "border-b border-transparent bg-transparent text-ivory"
            : "border-b border-ink/10 bg-ivory/95 text-ink backdrop-blur"
        } ${pathname === "/" ? "-mb-[73px]" : ""}`}
      >
        <div className="container-luxe flex h-[72px] items-center justify-between">
          <div className="flex flex-1 items-center">
            <button
              type="button"
              className="-ml-2 p-2 xl:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
            <nav className="hidden gap-9 xl:flex" aria-label="Main">
              {nav
                .filter((item) => item.side === "left")
                .map((item) => (
                  <DesktopLink key={item.href} href={item.href} label={item.label} active={pathname.startsWith(item.href)} />
                ))}
            </nav>
          </div>

          <Link href="/" className="text-center leading-none" aria-label="Dik Atelier home">
            <span className="block whitespace-nowrap font-serif text-xl tracking-[0.16em] sm:text-[28px] sm:tracking-[0.2em]">DIK ATELIER</span>
          </Link>

          <div className="flex flex-1 items-center justify-end gap-1 sm:gap-3">
            <nav className="mr-6 hidden gap-9 xl:flex" aria-label="More">
              {nav
                .filter((item) => item.side === "right")
                .map((item) => (
                  <DesktopLink key={item.href} href={item.href} label={item.label} active={pathname.startsWith(item.href)} />
                ))}
            </nav>
            <Link href="/wishlist" className="relative p-2" aria-label="Wishlist">
              <HeartIcon />
              {ready && wishlist.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] text-ivory">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link href="/bag" className="relative p-2" aria-label={`Shopping bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`}>
              <BagIcon />
              {ready && bagCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] text-ivory">
                  {bagCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-30 overflow-y-auto bg-ivory pt-[90px] transition-opacity duration-500 xl:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="container-luxe flex flex-col gap-7 pt-12" aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="font-serif text-4xl">
              {item.label}
            </Link>
          ))}
          <div className="mt-6 flex flex-col gap-4 border-t border-ink/10 pt-8 text-[11px] uppercase tracking-luxe">
            <Link href="/wishlist">Wishlist</Link>
            <Link href="/bag">Shopping Bag</Link>
          </div>
        </nav>
      </div>
    </>
  );
}
