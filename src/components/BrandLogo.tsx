import Link from "next/link";
import Image from "next/image";
import { BRAND } from "@/config/brand";

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity"
    >
      <picture>
        <source media="(prefers-color-scheme: dark)" srcSet={BRAND.logoDarkSrc} />
        <Image
          src={BRAND.logoSrc}
          alt={BRAND.name}
          width={32}
          height={32}
          className="h-8 w-8"
        />
      </picture>
      <span className="font-semibold tracking-tight text-base">
        Freefall <span className="text-brand-400">IDE</span>
      </span>
    </Link>
  );
}
