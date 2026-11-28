"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  EnvelopeSimple,
  MapPin,
  Phone,
  WarningCircle,
} from "@phosphor-icons/react/ssr";

interface SocialLink {
  name: string;
  handle: string;
  href: string;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "LinkedIn",
    handle: "eshwarachary thatikonda",
    href: "https://www.linkedin.com/in/eshwarachary-thatikonda-66468a375",
  },
  {
    name: "GitHub",
    handle: "@thatikondaeaswarachary",
    href: "https://github.com/thatikondaeaswarachary",
  },
  {
    name: "X",
    handle: "@EThatikond94248",
    href: "https://x.com/EThatikond94248",
  },
  {
    name: "Instagram",
    handle: "@eshwarachary.official",
    href: "https://www.instagram.com/eshwarachary.official/",
  },
  {
    name: "Facebook",
    handle: "Profile",
    href: "https://www.facebook.com/share/1CyWoiNGZ5/",
  },
];

interface FormErrors {
  name?: string;
  email?: string;
  details?: string;
}

export default function Footer(): React.JSX.Element {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Enter your name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (details.trim().length < 10) {
      nextErrors.details =
        "Share at least 10 characters about your project or question.";
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("loading");
    setTimeout(() => {
      setStatus("sent");
    }, 350);
  };

  const mailtoHref = `mailto:thatikondaeshwarachary@gmail.com?subject=${encodeURIComponent(
    `Project inquiry from ${name.trim() || "Portfolio visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nDetails:\n${details.trim()}`
  )}`;

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-[#181818]"
    >
      <div className="container mx-auto max-w-5xl flex flex-col gap-12">
        {/* Final CTA + Risk Reversal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-3 max-w-[680px]">
              <p className="caption-1 text-[#9B9B9B]">Start project inquiry</p>
              <h2
                id="contact-heading"
                className="heading-3 md:heading-2 text-white"
              >
                Ready to build your next product
              </h2>
              <p className="body-3 text-[#9B9B9B]">
                No upfront commitment required for an initial project call.
                Clear scope and timeline agreed before work begins.
              </p>
            </div>

            <div className="bg-[#1F1F1F] border border-[#272727] rounded-2xl p-4 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <EnvelopeSimple
                  size={18}
                  weight="regular"
                  className="text-white shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:thatikondaeshwarachary@gmail.com"
                  className="body-5 text-white hover:opacity-80 [overflow-wrap:anywhere] transition-opacity duration-300"
                >
                  thatikondaeshwarachary@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  size={18}
                  weight="regular"
                  className="text-white shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:9494067204"
                  className="body-5 text-white hover:opacity-80 font-mono transition-opacity duration-300"
                >
                  +91 94940 67204
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  weight="regular"
                  className="text-white shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="body-6 text-[#9B9B9B]">
                  1 22/1, Kalakodima, Tallada, Khammam, Telangana, India
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-w-0 bg-[#1F1F1F] hover:bg-[#272727] active:scale-[0.98] border border-[#272727] rounded-xl p-3 flex items-center justify-between gap-2 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  <span className="title-4 text-white truncate">{item.name}</span>
                  <span className="inline-flex items-center gap-1 caption-4 text-[#9B9B9B] group-hover:text-white shrink-0">
                    <span className="truncate max-w-32">{item.handle}</span>
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Validated Inquiry Form */}
          <div className="lg:col-span-6 bg-[#1F1F1F] border border-[#272727] rounded-2xl p-6">
            {status === "loading" ? (
              <div
                aria-busy="true"
                aria-label="Preparing inquiry"
                className="flex flex-col gap-4 animate-pulse"
              >
                <div className="h-6 w-48 rounded bg-[#272727]" />
                <div className="h-4 w-full rounded bg-[#272727]" />
                <div className="h-10 w-full rounded-lg bg-[#272727]" />
                <div className="h-10 w-full rounded-lg bg-[#272727]" />
              </div>
            ) : status === "sent" ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 text-white">
                  <CheckCircle size={20} weight="fill" aria-hidden="true" />
                  <h3 className="title-2 text-white">
                    Inquiry prepared for Eshwarachary
                  </h3>
                </div>
                <p className="body-6 text-[#9B9B9B]">
                  Your message for Eshwarachary Thatikonda is ready. Open your
                  mail application to send directly.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] button-md text-white transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <span>Open email draft</span>
                    <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setName("");
                      setEmail("");
                      setDetails("");
                      setStatus("idle");
                    }}
                    className="py-2 px-3 rounded-lg bg-[#272727] hover:bg-[#313131] active:scale-[0.98] button-md text-[#9B9B9B] hover:text-white cursor-pointer transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <h3 className="title-2 text-white">Send a project brief</h3>

                <div className="flex flex-col gap-2">
                  <label htmlFor="inquiry-name" className="title-4 text-white">
                    Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-[#272727] body-6 text-white placeholder:text-[#9B9B9B] focus:border-white transition-colors duration-300"
                  />
                  {errors.name && (
                    <p className="caption-4 text-white flex items-center gap-1">
                      <WarningCircle size={14} weight="fill" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="inquiry-email" className="title-4 text-white">
                    Email
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-[#272727] body-6 text-white placeholder:text-[#9B9B9B] focus:border-white transition-colors duration-300"
                  />
                  {errors.email && (
                    <p className="caption-4 text-white flex items-center gap-1">
                      <WarningCircle size={14} weight="fill" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="inquiry-details" className="title-4 text-white">
                    Project details
                  </label>
                  <textarea
                    id="inquiry-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your goals, timeline, and stack requirements"
                    aria-invalid={Boolean(errors.details)}
                    className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-[#272727] body-6 text-white placeholder:text-[#9B9B9B] focus:border-white transition-colors duration-300 resize-y"
                  />
                  {errors.details && (
                    <p className="caption-4 text-white flex items-center gap-1">
                      <WarningCircle size={14} weight="fill" aria-hidden="true" />
                      <span>{errors.details}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] button-md text-white cursor-pointer transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  <span>Start project inquiry</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="bg-[#1F1F1F] border border-[#272727] rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="caption-2 text-[#9B9B9B] text-center md:text-left">
            © {new Date().getFullYear()} Eshwarachary Thatikonda · EHBVS Solutions
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="caption-1 text-[#9B9B9B] hover:text-white transition-colors duration-300"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms"
              className="caption-1 text-[#9B9B9B] hover:text-white transition-colors duration-300"
            >
              Terms of use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
