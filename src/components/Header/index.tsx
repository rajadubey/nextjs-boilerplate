"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PATH } from "@/commons/constants/routes";

const navLinks = [
  { href: PATH.HOME, label: "Home" },
  { href: PATH.ABOUT, label: "About" },
  { href: PATH.CONTACT, label: "Contact" },
  { href: PATH.DASHBOARD, label: "Dashboard" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-foreground/10 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <nav className="mx-auto max-w-5xl flex items-center justify-between px-6 py-4">
        <Link href={PATH.HOME} className="text-xl font-bold tracking-tight">
          Boilerplate
        </Link>

        <ul className="flex items-center gap-6">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`text-sm transition-colors hover:text-foreground ${pathname === href
                    ? "text-foreground font-semibold"
                    : "text-foreground/60"
                  }`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={PATH.LOGIN}
              className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Login
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

