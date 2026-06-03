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
    <div className="z-10 pt-12">
      <div className="section-pad relative flex items-center gap-6 py-24 text-white">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('/team_1.jpg')] bg-center bg-cover"></div>
        {/* Colored Overlay */}
        <div className="absolute inset-0 bg-plum/90"></div>

        {/* Content */}
        <div className="relative z-10 flex w-full flex-col gap-8 py-8 lg:flex-row lg:items-center lg:justify-around">
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <Send size={38} />
              <h2>Subscribe</h2>
            </div>
            <div className="md:ml-24">
              <h2>to our newsletter</h2>
            </div>
          </div>

          <div className="w-full max-w-xl lg:w-auto">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col rounded-lg shadow-xl/20 sm:flex-row
             transition-all

             focus-within:ring-1
             focus-within:ring-inset
             focus-within:ring-plum/30
             focus-within:shadow-[0_0_0_2px_rgba(118,88,102,0.08)]"
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-3 sm:w-80
              bg-cream
              border border-plum/20
              text-onyx
              placeholder:text-plum/60
              italic
              rounded-t-lg sm:rounded-l-lg sm:rounded-tr-none
              focus:outline-none
              focus:border-plum/50"
              />

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary cursor-pointer rounded-t-none sm:-ml-px sm:rounded-l-none sm:rounded-t-lg"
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
            fill="var(--color-plum)"
          />
        </svg>
      </div>
    </div>
  );
}
