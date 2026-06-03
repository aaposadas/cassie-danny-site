"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {Menu, X} from "lucide-react";
import {useState} from "react";

const navLinks = [
  { href: "/about-us", label: "About Us" },
  { href: "/giving", label: "Giving" },
  { href: "/devotional", label: "Devotional" },
  { href: "/contact", label: "Contact Us" },
];

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="section-pad absolute top-0 left-0 z-50 w-full bg-linear-to-b from-black/80 from-0% via-black/30 via-40% to-transparent to-75% py-5 text-white md:py-6">
      <div className="flex items-start justify-between gap-4">
        <Link
          href="/"
          className="opacity-90"
          onClick={() => setIsOpen(false)}
        >
          <div className="flex flex-col">
            <span className="font-sans text-lg leading-none font-small-caps md:text-xl">
              Danny and Cassie
            </span>
            <span className="font-sans text-2xl leading-none font-semibold uppercase tracking-wider md:text-3xl">
              Posadas
            </span>
            <span className="font-sans text-xs leading-none tracking-wide font-small-caps md:text-sm">
              Chi Alpha Missionaries
            </span>
          </div>
        </Link>

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
          className="rounded-lg border border-white/30 bg-black/20 p-2 text-white backdrop-blur-sm md:hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="hidden gap-4 md:flex">
          {navLinks.map((link) => {
            const isActive = isActiveRoute(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`border-b-2 font-sans font-small-caps transition-colors ${
                  isActive
                    ? "border-white text-white"
                    : "border-transparent text-white/75 hover:text-white/90"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>

      {isOpen && (
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/15 bg-onyx/90 p-4 shadow-xl/20 backdrop-blur-md md:hidden">
          {navLinks.map((link) => {
            const isActive = isActiveRoute(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-3 py-2 font-sans font-small-caps transition-colors ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
