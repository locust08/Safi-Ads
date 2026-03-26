import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { SafiLogoLink } from "@/components/microsite/shared";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const micrositeRoutes = [
  { href: "/", label: "Home" },
  { href: "/product-details", label: "Product Details" },
  { href: "/science", label: "Science" },
  { href: "/routine", label: "Routine" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/reviews-results", label: "Reviews & Results" },
  { href: "/shop", label: "Shop" },
];

export function MicrositeHeader({
  currentPath,
  className,
}: {
  currentPath: string;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-primary/10 bg-background-light/70 px-6 py-4 shadow-[0_16px_40px_-34px_rgba(15,23,42,0.45)] backdrop-blur-xl md:px-20",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <SafiLogoLink priority={currentPath === "/"} />

        <nav className="hidden flex-1 justify-center gap-8 lg:flex">
          {micrositeRoutes.map((route) => {
            const isActive = currentPath === route.href;

            return (
              <Link
                key={route.href}
                className={cn(
                  "font-brand relative text-sm font-semibold transition-colors after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform",
                  isActive
                    ? "text-primary after:scale-x-100"
                    : "text-slate-700 hover:text-primary hover:after:scale-x-100",
                )}
                href={route.href}
              >
                {route.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild className="shadow-none" size="icon" variant="ghost">
            <Link aria-label="Go to shop" href="/shop">
              <ShoppingBag className="size-5" />
            </Link>
          </Button>
          <Button
            asChild
            className="font-brand hidden px-6 md:inline-flex"
            size="default"
          >
            <Link href="/product-details">View Product</Link>
          </Button>
        </div>
      </div>

      <nav className="-mx-6 mt-4 flex gap-2 overflow-x-auto px-6 pb-1 lg:hidden">
        {micrositeRoutes.map((route) => {
          const isActive = currentPath === route.href;

          return (
            <Link
              key={route.href}
              className={cn(
                "font-brand whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                isActive
                  ? "border-primary bg-primary text-white"
                  : "border-primary/15 bg-white text-slate-700 hover:border-primary/30 hover:text-primary",
              )}
              href={route.href}
            >
              {route.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
