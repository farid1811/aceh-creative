import { AcehPattern } from "@/components/AcehPattern";
import { BrandLogo } from "@/components/BrandLogo";
import { OrderButton } from "@/components/OrderButton";
import { navLinks, site } from "@/config/site";

export function FinalCta() {
  return (
    <section className="on-emerald relative overflow-hidden border-y-2 border-gold bg-emerald text-white">
      <AcehPattern variant="background" />
      <div
        data-reveal
        className="container-page relative flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20"
      >
        <div>
          <h2 className="section-title">Ceritakan dulu kebutuhannya.</h2>
          <p className="mt-3 max-w-xl text-lg text-emerald-tint">
            Belum tahu paket mana yang cocok juga tidak apa-apa. Kirim pesan,
            kita cari yang paling pas dengan anggaran Anda.
          </p>
        </div>
        <OrderButton className="btn btn-light shrink-0">
          Chat WhatsApp Sekarang
        </OrderButton>
      </div>
    </section>
  );
}

export function Footer() {
  const hasInstagram = /^[\w.]+$/.test(site.instagramHandle);
  const linkClass =
    "flex min-h-11 items-center font-medium text-muted decoration-gold decoration-2 underline-offset-8 transition-colors hover:text-ink hover:underline active:text-emerald";

  return (
    <footer className="container-page py-10">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {site.tagline}
          </p>
        </div>
        <nav aria-label="Navigasi footer">
          <ul className="flex flex-wrap gap-x-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
            {hasInstagram && (
              <li>
                <a
                  href={`https://www.instagram.com/${site.instagramHandle}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Instagram @{site.instagramHandle}
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
      <p className="mt-8 border-t border-line pt-6 text-sm tabular-nums text-muted">
        © 2026 {site.businessName}
      </p>
    </footer>
  );
}
