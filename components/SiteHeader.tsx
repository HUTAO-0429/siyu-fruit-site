"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, Menu, ShoppingBasket, X } from "lucide-react";
import clsx from "clsx";
import { brand, navItems } from "@/data/site";
import { ButtonLink } from "@/components/ButtonLink";
import { useState } from "react";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-leaf/10 bg-[#fffdf8]/92 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-leaf text-xs font-bold text-white">
            思雨
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-bold text-ink">{brand.name}</span>
            <span className="hidden truncate text-xs text-ink/58 sm:block">
              思雨帮你挑，少踩一点坑
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "rounded-lg px-3 py-2 text-sm font-medium transition",
                pathname === "/" && item.href === "/"
                  ? "bg-rind text-leaf"
                  : "text-ink/68 hover:bg-rind/70 hover:text-leaf"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <ButtonLink href="/#weekly" icon={ShoppingBasket} variant="ghost">
            看看水果
          </ButtonLink>
          <ButtonLink href="/#contact" icon={ClipboardList}>
            找思雨
          </ButtonLink>
        </div>
        <button
          type="button"
          aria-label={open ? "关闭导航" : "打开导航"}
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-leaf/15 bg-white text-ink md:hidden"
        >
          {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-leaf/10 bg-[#fffdf8] px-4 pb-5 pt-3 md:hidden">
          <nav className="grid gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "rounded-lg px-3 py-3 text-sm font-medium",
                  pathname === "/" && item.href === "/" ? "bg-rind text-leaf" : "text-ink/76"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <ButtonLink href="/#weekly" icon={ShoppingBasket} variant="ghost">
              看水果
            </ButtonLink>
            <ButtonLink href="/#contact" icon={ClipboardList}>
              找思雨
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
