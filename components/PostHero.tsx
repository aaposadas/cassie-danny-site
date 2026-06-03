import Image from "next/image";
import Link from "next/link";
import {formatDate} from "@/lib/posts";

type PostHeroProps = {
  title: string;
  imageUrl?: string;
  imageAlt: string;
  fallbackImage: string;
  label?: string;
  date?: string;
  excerpt?: string;
  cta?: {
    href: string;
    label: string;
  };
  backLink?: {
    href: string;
    label: string;
  };
  tone?: "devotional" | "update";
  wave?: "swell" | "arc" | "drift" | "ripple";
};

const wavePaths = {
  swell: "M0,40 C360,100 1080,100 1440,40 L1440,120 L0,120 Z",
  arc: "M0,0 C360,96 1080,96 1440,0 L1440,120 L0,120 Z",
  drift:
    "M0,72 C240,20 480,20 720,72 C960,124 1200,124 1440,72 L1440,120 L0,120 Z",
  ripple:
    "M0,84 C180,44 360,44 540,84 C720,124 900,124 1080,84 C1260,44 1350,52 1440,72 L1440,120 L0,120 Z",
};

export default function PostHero({
  title,
  imageUrl,
  imageAlt,
  fallbackImage,
  label,
  date,
  excerpt,
  cta,
  backLink,
  tone = "devotional",
  wave = "drift",
}: PostHeroProps) {
  const gradient =
    tone === "update"
      ? "from-onyx/85 via-plum/65 to-steelblue/45"
      : "from-onyx/85 via-plum/65 to-olive/45";

  return (
    <section className="section-pad relative flex min-h-[560px] items-end overflow-hidden pt-44 pb-28 text-white md:min-h-[640px] md:pt-40">
      {imageUrl ? (
        <Image
          src={imageUrl}
          fill
          priority
          className="object-cover"
          alt={imageAlt}
        />
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{backgroundImage: `url(${fallbackImage})`}}
        />
      )}
      <div className={`absolute inset-0 bg-linear-to-r ${gradient}`} />

      <div className="relative z-10 flex max-w-4xl flex-col gap-4 md:gap-5">
        {backLink && (
          <Link
            href={backLink.href}
            className="w-fit font-sans text-sm font-semibold uppercase tracking-wider text-white/80 transition-colors hover:text-white"
          >
            {backLink.label}
          </Link>
        )}
        {label && (
          <span className="w-fit rounded-full border border-white/35 bg-white/10 px-4 py-2 font-sans text-sm font-semibold uppercase tracking-wider">
            {label}
          </span>
        )}
        <div className="flex flex-col gap-3">
          <h1>{title}</h1>
          {formatDate(date) && (
            <time className="font-sans text-sm font-semibold text-white/80">
              {formatDate(date)}
            </time>
          )}
        </div>
        {excerpt && (
          <p className="max-w-2xl font-sans text-base leading-7 text-white/90 md:text-lg md:leading-8">
            {excerpt}
          </p>
        )}
        {cta && (
          <Link
            href={cta.href}
            className="btn-primary-on-dark w-fit"
          >
            {cta.label}
          </Link>
        )}
      </div>

      <svg
        className="absolute -bottom-px left-0 w-full translate-y-px"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path
          d={wavePaths[wave]}
          fill="var(--color-cream)"
        />
      </svg>
    </section>
  );
}
