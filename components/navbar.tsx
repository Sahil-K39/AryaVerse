import Link from "next/link";

import { BrandLogo } from "@/components/BrandLogo";
import { NavbarAuthActions } from "@/components/NavbarAuthActions";

const navItems = [
  { href: "/#workspace", label: "Workspace" },
  { href: "/#outputs", label: "Outputs" },
  { href: "/#automation", label: "Automation" },
  { href: "/#results", label: "Results" },
];

export function Navbar() {
  return (
    <header className="shell sticky top-0 z-40 pt-4">
      <div className="v2-navbar-shell flex items-center justify-between gap-4">
        <Link href="/" className="min-w-0">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100/80 hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <NavbarAuthActions />
      </div>
    </header>
  );
}
