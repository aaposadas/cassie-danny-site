type PageHeroProps = {
  title: string;
  image: string;
  accent?: "olive" | "plum" | "steelblue" | "none";
  wave?: "swell" | "arc" | "drift" | "ripple";
};

const accentOverlayClasses = {
  olive: "bg-olive/22",
  plum: "bg-plum/35",
  steelblue: "bg-steelblue/35",
  none: "",
};

const wavePaths = {
  swell: "M0,40 C360,100 1080,100 1440,40 L1440,120 L0,120 Z",
  arc: "M0,0 C360,96 1080,96 1440,0 L1440,120 L0,120 Z",
  drift:
    "M0,72 C240,20 480,20 720,72 C960,124 1200,124 1440,72 L1440,120 L0,120 Z",
  ripple:
    "M0,84 C180,44 360,44 540,84 C720,124 900,124 1080,84 C1260,44 1350,52 1440,72 L1440,120 L0,120 Z",
};

export default function PageHero({
  title,
  image,
  accent = "plum",
  wave = "swell",
}: PageHeroProps) {
  return (
    <section
      className="section-pad relative flex min-h-[420px] items-center justify-center overflow-hidden bg-cover bg-center pt-40 pb-20 text-center text-white md:min-h-[460px] md:pt-32"
      style={{backgroundImage: `url(${image})`}}
    >
      <div className="absolute inset-0 bg-onyx/62" />
      {accent !== "none" && (
        <div className={`absolute inset-0 ${accentOverlayClasses[accent]}`} />
      )}
      <h1 className="relative z-10">{title}</h1>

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
