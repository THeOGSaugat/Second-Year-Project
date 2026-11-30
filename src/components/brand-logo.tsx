import Link from "next/link";
import { InfinityIcon } from "lucide-react";

// Infinity Fitness logo for the dark homepage and login page.
// (The dashboards use the separate Logo component in logo.tsx.)
export function BrandLogo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Infinity Fitness home">
      <InfinityIcon className="size-10 text-gym-red" strokeWidth={3} />
      <span className="flex flex-col text-lg leading-none font-bold text-white">
        <span>Infinity</span>
        <span>Fitness</span>
      </span>
    </Link>
  );
}
