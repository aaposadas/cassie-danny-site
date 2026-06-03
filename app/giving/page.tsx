import Link from "next/link";
import {HeartHandshake} from "lucide-react";
import PageHero from "@/components/PageHero";

const givingUrl =
  "https://giving.ag.org/donate/700001-29A321?utm_source=direct_link";

const steps = [
  {
    title: "Open the giving portal",
    description:
      "Giving is handled through the secure Assemblies of God giving portal.",
  },
  {
    title: "Confirm the missionary account",
    description:
      "Make sure the page is connected to Danny and Cassie Posadas before entering your gift.",
  },
  {
    title: "Choose amount and frequency",
    description:
      "Select a one-time gift or set up recurring monthly partnership.",
  },
  {
    title: "Submit securely",
    description:
      "Complete your information and submit your gift directly through the portal.",
  },
];

export default async function Giving() {
  return (
    <div className="bg-cream">
      <PageHero
        title="Partner with Us"
        image="/teamwork.jpg"
        accent="steelblue"
        wave="swell"
      />

      <section className="section-pad section-y flex flex-col gap-10 font-sans">
        <div className="max-w-3xl">
          <h2>How to Give</h2>
          <p className="mt-4 text-lg leading-8 text-onyx/75">
            Your partnership helps us reach college students in Arkansas through
            Chi Alpha. Follow these steps to give through the secure Assemblies
            of God portal.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {steps.map((step, index) => (
            <div key={step.title} className="site-card flex flex-col gap-5 p-6 sm:flex-row">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-plum text-white">
                <span className="font-sans text-lg font-semibold">
                  {index + 1}
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="card-title">{step.title}</h3>
                <p className="card-copy">{step.description}</p>
                {index === 0 && (
                  <Link
                    href={givingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary mt-2 w-fit"
                  >
                    Open Giving Portal
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-plum/15 bg-plum p-8 text-white shadow-xl/20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-3xl flex-col gap-5 sm:flex-row">
              <HeartHandshake className="shrink-0" size={42} />
              <div>
                <h2>Thank You for Partnering With Us</h2>
                <p className="mt-3 leading-7 text-white/85">
                  Monthly partnership helps create steady support for ministry
                  on campus. Every gift helps us be present with students. If
                  you have questions before giving, we would be glad to help.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:items-center">
              <Link
                href={givingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-on-dark w-fit"
              >
                Give Online
              </Link>
              <Link
                href="/contact"
                className="w-fit rounded-lg border border-white/40 px-5 py-3 font-sans font-semibold text-white transition-colors hover:bg-white/10"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
