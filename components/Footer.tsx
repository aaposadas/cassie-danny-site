import Link from "next/link";

export default function Footer() {
  return (
    <footer className="section-pad flex flex-col gap-4 bg-plum py-6 text-white md:flex-row md:justify-between">
      <div className="flex flex-col py-6">
        <span className="font-sans leading-none font-small-caps text-xl">
          Danny and Cassie Posadas
        </span>
        <span className="font-sans leading-none font-small-caps tracking-wider">
          Conway, Arkansas
        </span>
        <span className="font-sans leading-none font-small-caps tracking-wider">
          info@email.com
        </span>
      </div>
      <div className="font-sans text-sm font-light md:py-6">
        Website built by{" "}
        <Link
          href="https://andrew-posadas.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/85 transition-colors hover:text-white"
        >
          andrew-posadas.dev
        </Link>
      </div>
    </footer>
  );
}
