import Link from "next/link";
import { Terminal } from "lucide-react";

/**
 * Swap this placeholder with your real logo once you add it to /public/images/
 * Example:
 * import Image from "next/image";
 * <Image src="/images/logo.svg" alt="Freefall IDE" width={28} height={28} />
 */
export function BrandLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600/20 border border-brand-500/40 text-brand-400">
        <Terminal className="h-4 w-4" />
      </span>
      <span className="font-semibold tracking-tight text-base">
        Freefall <span className="text-brand-400">IDE</span>
      </span>
    </Link>
  );
}
