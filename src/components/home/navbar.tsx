import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BrandLogo } from "@/components/brand-logo";

// Links to sections on the same page. Each href matches the id of a <section>.
const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-gym-black/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <BrandLogo />

        {/* Desktop navigation – hidden on small screens */}
        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/85 transition-colors hover:text-gym-red-light"
            >
              {link.label}
            </a>
          ))}
          <Button
            asChild
            className="h-10 rounded-full bg-gym-red px-6 font-semibold text-white hover:bg-gym-red-light"
          >
            <Link href="/login">
              Login
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </nav>

        {/* Mobile navigation – a menu button that opens a slide-out panel */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className="text-white hover:bg-white/10 hover:text-white md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="border-white/10 bg-gym-charcoal text-white">
            <SheetHeader>
              <SheetTitle className="text-lg font-bold text-white">Menu</SheetTitle>
              <SheetDescription className="sr-only">
                Go to a section of the homepage or log in.
              </SheetDescription>
            </SheetHeader>

            <nav className="flex flex-col px-4">
              {NAV_LINKS.map((link) => (
                // SheetClose closes the panel after a link is tapped
                <SheetClose asChild key={link.href}>
                  <a
                    href={link.href}
                    className="border-b border-white/10 py-3 text-base font-medium text-white/90 hover:text-gym-red-light"
                  >
                    {link.label}
                  </a>
                </SheetClose>
              ))}
              <Button
                asChild
                className="mt-6 h-11 rounded-full bg-gym-red text-base font-semibold text-white hover:bg-gym-red-light"
              >
                <Link href="/login">
                  Login
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
