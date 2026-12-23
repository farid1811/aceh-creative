import Image from "next/image";
import { site } from "@/config/site";

export function BrandLogo() {
  return (
    <span className="group/logo flex items-center gap-3">
      <Image
        src="/images/logo-aceh-creative.png"
        alt=""
        width={408}
        height={480}
        sizes="48px"
        loading="eager"
        className="h-12 w-auto transition-transform duration-300 ease-out group-hover/logo:-translate-y-0.5"
      />
      <span className="whitespace-nowrap text-[0.9375rem] font-semibold uppercase tracking-tight text-ink">
        {site.businessName}
      </span>
    </span>
  );
}
