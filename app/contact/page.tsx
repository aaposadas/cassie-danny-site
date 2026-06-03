import Image from "next/image";

export default async function Contact() {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative flex justify-center items-center py-42 text-white bg-[url('/connect.jpg')] bg-center bg-cover">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-olive/80"></div>

        {/* Content */}
        <h1 className="relative">Let&apos;s Connect!</h1>

        {/* Curved bottom SVG */}
        <svg
          className="absolute -bottom-px w-full translate-y-px"
          viewBox="0 0 1440 320"
        >
          <path
            fill="white"
            d="M0,233L48,219.7C96,207,192,179.5,288,182.4C384,185,480,217,576,225C672,233,768,217,864,206.4C960,195.5,1056,190.5,1152,195.7C1248,201,1344,217,1392,225L1440,233L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      <div className="px-32 pt-4 pb-24 flex gap-24 font-sans">
        <div className="w-1/2 flex flex-col gap-4">
          <Image
            src="/contact_us.jpg"
            alt="Contact Us"
            width={400}
            height={200}
            className="rounded-xl shadow-lg"
          />
          <span>
            To schedule an observational tour, please fill out the contact form.
            We will be in touch within two business days.  For all other
            questions, you can reach us through the contact form, by phone at
            (651) 450-6993, or by email at info@mvmontessori.org.  1575 Charlton
            Street West Saint Paul, MN 55118
          </span>
        </div>
        <div className="w-1/2 flex flex-col gap-4 items-end">
          <h2>We’d love to hear from you!</h2>

          <form
            className="rounded-xl
  space-y-4 w-3/4"
          >
            {/* Row 1 */}
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="First Name" required className="input" />
              <input placeholder="Last Name" required className="input" />
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="Email" required className="input" />
              <input placeholder="Phone Number" required className="input" />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-2 px-6 py-2 rounded-lg
      bg-[#7C616C] text-white
      hover:bg-[#6b535d]
      transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
