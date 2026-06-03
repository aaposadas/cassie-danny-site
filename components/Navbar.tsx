"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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

  return (
    <nav className="bg-linear-to-b from-black/80 from-0% via-black/30 via-40% to-transparent to-75% absolute top-0 left-0 z-50 flex w-full items-center justify-between gap-4 px-32 py-6 text-white">
      <Link href="/" className="opacity-90">
        <div className="flex flex-col">
          <span className="font-sans text-xl leading-none font-small-caps">
            Danny and Cassie
          </span>
          <span className="font-sans text-3xl leading-none font-semibold uppercase tracking-wider">
            Posadas
          </span>
          <span className="font-sans text-sm leading-none tracking-wide font-small-caps">
            Chi Alpha Missionaries
          </span>
        </div>
      </Link>
      <div className="flex gap-4">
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
    </nav>
  );
}
