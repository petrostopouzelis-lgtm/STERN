"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

/* Sidebar links; the current area gets the grey pill (aria-current). */
export default function NavLinks({ items }) {
  const pathname = usePathname();
  return (
    <ul className="ad-nav-list">
      {items.map(({ href, label, icon, exact }) => {
        const current = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link href={href} className="ad-nav-link" aria-current={current ? "page" : undefined}>
              <Icon name={icon} size={18} />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
