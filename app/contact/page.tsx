import Image from "next/image";
import PageHero from "@/components/PageHero";
import {Mail, MapPin, MessageCircle} from "lucide-react";

export default async function Contact() {
  return (
    <div className="bg-cream">
      <PageHero
        title="Let's Connect!"
        image="/connect.jpg"
        accent="none"
        wave="ripple"
      />

      <section className="section-pad section-y flex flex-col gap-10 font-sans">
        <div className="max-w-3xl">
          <h2>We’d Love to Hear From You</h2>
          <p className="mt-4 text-lg leading-8 text-onyx/75">
            Send us a note, ask a question, or reach out about partnership,
            prayer, or connecting with Chi Alpha ministry in Arkansas.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
          <aside className="site-card">
            <div className="relative h-64 w-full">
              <Image
                src="/contact_us.jpg"
                alt="Contact Us"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-onyx/20" />
            </div>

            <div className="flex flex-col gap-6 p-8">
              <div>
                <h3 className="card-title">Contact Details</h3>
                <p className="mt-3 leading-7 text-onyx/75">
                  We would be glad to connect with you about giving,
                  newsletters, campus ministry, or prayer.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex gap-3">
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-olive/15 text-olive">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-onyx/70">info@email.com</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-olive/15 text-olive">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-onyx/70">Conway, Arkansas</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-olive/15 text-olive">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <p className="font-semibold">Response</p>
                    <p className="text-onyx/70">
                      We’ll follow up as soon as we can.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <div className="site-card p-6 md:p-8">
            <form className="flex flex-col gap-5">
              <div>
                <h2>Send a Message</h2>
                <p className="mt-2 text-onyx/70">
                  Share your contact information and what you’d like to connect
                  about.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <input placeholder="First Name" required className="input" />
                <input placeholder="Last Name" required className="input" />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="email"
                  placeholder="Email"
                  required
                  className="input"
                />
                <input placeholder="Phone Number" className="input" />
              </div>

              <textarea
                placeholder="Message"
                required
                rows={6}
                className="input resize-none"
              />

              <button type="submit" className="btn-primary w-full sm:w-fit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
