"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { OrderButton } from "@/components/OrderButton";
import { useOrder } from "@/components/OrderProvider";
import { navLinks, site } from "@/config/site";

export function Navbar({ logo }: { logo: React.ReactNode }) {
  const drawerRef = useRef<HTMLDialogElement>(null);
  const { openOrder } = useOrder();
  const [active, setActive] = useState("");

  useEffect(() => {
    // Section aktif adalah yang melewati garis di sepertiga atas layar.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const href = `#${target.id}`;
          setActive((current) =>
            isIntersecting ? href : current === href ? "" : current,
          );
        }
      },
      { rootMargin: "-33% 0px -66% 0px" },
    );
    for (const { href } of navLinks) {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  const closeDrawer = () => drawerRef.current?.close();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory">
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <a href="#beranda" aria-label={`${site.businessName}, ke atas halaman`}>
          {logo}
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex lg:gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  className="nav-link flex min-h-11 items-center whitespace-nowrap px-3 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink active:text-emerald aria-[current]:text-emerald"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <OrderButton className="btn btn-primary hidden! min-h-11! py-2! md:inline-flex!">
          Konsultasi via WA
        </OrderButton>

        <button
          type="button"
          aria-label="Buka menu"
          aria-haspopup="dialog"
          className="-mr-2 grid size-11 place-items-center rounded-md hover:bg-emerald-tint active:bg-emerald-line md:hidden"
          onClick={() => drawerRef.current?.showModal()}
        >
          <Menu size={24} aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={drawerRef}
        aria-label="Menu"
        className="drawer mb-0 ml-auto mr-0 mt-0 h-dvh max-h-none w-[min(20rem,85vw)] border-l border-line bg-ivory text-ink backdrop:bg-ink/60"
        onClick={(e) => e.target === e.currentTarget && closeDrawer()}
      >
        <div className="flex h-full flex-col p-5">
          <button
            type="button"
            aria-label="Tutup menu"
            className="spin-icon -mr-1 -mt-1 grid size-11 place-items-center self-end rounded-md hover:bg-emerald-tint active:bg-emerald-line"
            onClick={closeDrawer}
          >
            <X size={24} aria-hidden="true" />
          </button>
          <nav aria-label="Navigasi menu HP" className="mt-4">
            <ul className="divide-y divide-line border-y border-line">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={active === link.href ? "location" : undefined}
                    className="flex min-h-14 items-center text-lg font-medium transition-[color,padding] duration-300 hover:pl-2 aria-[current]:text-emerald hover:text-emerald active:bg-emerald-tint"
                    onClick={closeDrawer}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="btn btn-primary mt-6"
            onClick={() => {
              closeDrawer();
              openOrder();
            }}
          >
            Konsultasi via WA
          </button>
        </div>
      </dialog>
    </header>
  );
}
