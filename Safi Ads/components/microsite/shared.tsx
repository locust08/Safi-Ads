import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { SAFI_LOGO, SAFI_PRODUCT_IMAGE } from "@/lib/brand";

export function SafiLogo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      alt="Safi logo"
      className={cn("h-11 w-auto", className)}
      height={72}
      priority={priority}
      src={SAFI_LOGO}
      width={120}
    />
  );
}

export function SafiLogoLink({ priority = false }: { priority?: boolean }) {
  return (
    <Link
      aria-label="Safi home"
      className="inline-flex items-center transition-transform duration-200 hover:scale-[1.01]"
      href="/"
    >
      <SafiLogo priority={priority} />
    </Link>
  );
}

export function SafiProductCard({
  badge,
  className,
  imageAlt = "Safi Acne Solutions Soothing Gel Moisturiser",
  imageSrc = SAFI_PRODUCT_IMAGE,
  imageClassName,
  priority = false,
}: {
  badge?: string;
  className?: string;
  imageAlt?: string;
  imageSrc?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "microsite-panel relative overflow-hidden rounded-[1.5rem]",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(246,163,74,0.16),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.34),transparent_42%)]" />
      {badge ? (
        <div className="absolute left-4 top-4 z-10 rounded-full bg-slate-900/82 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white shadow-[0_14px_28px_-18px_rgba(15,23,42,0.65)] backdrop-blur-md">
          {badge}
        </div>
      ) : null}
      <div className="aspect-square w-full">
        <Image
          alt={imageAlt}
          className={cn("h-full w-full object-cover", imageClassName)}
          height={800}
          priority={priority}
          src={imageSrc}
          width={800}
        />
      </div>
    </div>
  );
}

export function RemoteImageBlock({
  alt,
  className,
  image,
  children,
}: {
  alt: string;
  className?: string;
  image: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      aria-label={alt}
      className={className}
      style={{
        backgroundImage: `url("${image}")`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {children}
    </div>
  );
}
