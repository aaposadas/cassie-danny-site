"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!email) {
      setMessage("Please enter an email address");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        body: JSON.stringify({ email }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage("Thanks for subscribing!");
        setEmail(""); // Clear input
      } else {
        setStatus("error");
        setMessage(data.error || "Subscription failed");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="pt-12 z-10">
      <div className="relative px-32 flex text-white gap-6 py-24 items-center">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('/team_1.jpg')] bg-center bg-cover"></div>
        {/* Colored Overlay */}
        <div className="absolute inset-0 bg-plum/90"></div>

        {/* Content */}
        <div className="relative z-10 py-8 w-full flex justify-around items-center">
          <div className="flex flex-col">
            <div className="flex">
              <Send size={38} />
              <h2>Subscribe</h2>
            </div>
            <div className="ml-24">
              <h2>to our newsletter</h2>
            </div>
          </div>

          <div>
            <form
              onSubmit={handleSubmit}
              className="flex rounded-lg shadow-xl/20
             transition-all

             focus-within:ring-1
             focus-within:ring-inset
             focus-within:ring-[#7C616C]/30
             focus-within:shadow-[0_0_0_2px_rgba(124,97,108,0.08)]"
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="p-3 w-80
              bg-[#FDFEF7]
              border border-[#5B4850]/20
              text-[#151515]
              placeholder:text-[#5B4850]/60
              italic
              rounded-l-lg
              focus:outline-none
              focus:border-[#7C616C]/50"
              />

              <button
                type="submit"
                disabled={status === "loading"}
                className="
      bg-[#5B4850]
      text-white
      px-6 py-3
      rounded-r-lg
      -ml-px
      transition-all duration-150 ease-out

      hover:bg-[#6B555F]
      hover:shadow-md

      active:bg-[#4A3A41]
      active:translate-y-px

      focus-visible:outline-none
      focus-visible:ring-2
      focus-visible:ring-[#7C616C]/50
      cursor-pointer
    "
              >
                {status === "loading" ? "Subscribing..." : "Subscribe"}
              </button>
            </form>

            {message && (
              <p
                className={`mt-2 text-sm ${
                  status === "success" ? "text-green-600" : "text-red-600"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </div>

        {/* SVG Wave */}
        <svg
          className="w-full block absolute bottom-0 left-0"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C360,100 1080,100 1440,40 L1440,120 L0,120 Z"
            fill="#7c616c"
          />
        </svg>
      </div>
    </div>
  );
}
