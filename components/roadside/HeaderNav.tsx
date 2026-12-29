"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems } from "@/lib/roadside-content";

export default function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav className="gripaid-nav" aria-label="Primary navigation">
      {navItems.map((item) => {
        const pathOnly = item.href.split("#")[0] || "/";
        const isHashLink = item.href.includes("#");
        const isActive = isHashLink
          ? false
          : pathOnly === "/"
            ? pathname === "/"
            : pathname.startsWith(pathOnly);

        return (
          <Link className={isActive ? "is-active" : undefined} key={item.href} href={item.href}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
