import Link from "next/link";
import { InfinityIcon } from "lucide-react";

// The Infinity Fitness logo. Clicking it goes back to the homepage.
// Used by the homepage, the login page and the dashboard top bar.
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
