import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";

export const metadata: Metadata = {
  title: "Terms of use | Eshwarachary Thatikonda",
  description:
    "Terms of use for the personal portfolio website of Eshwarachary Thatikonda.",
};

export default function TermsPage(): React.JSX.Element {
  return (
    <main className="min-h-screen bg-[#000000] text-white px-4 md:px-6 py-24">
      <div className="container mx-auto max-w-3xl flex flex-col gap-8">
        <Link
          href="/"
          className="w-fit inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#181818] hover:bg-[#272727] active:scale-[0.98] border border-[#272727] button-sm text-white transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <ArrowLeft size={14} weight="bold" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <div className="bg-[#181818] border border-[#272727] rounded-2xl p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2 max-w-[680px]">
            <p className="caption-1 text-[#9B9B9B]">Portfolio legal information</p>
            <h1 className="heading-3 md:heading-2 text-white">Terms of use</h1>
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-white">Informational use</h2>
            <p className="body-6 text-[#9B9B9B]">
              All work history, educational records, certification references, and
              repository summaries published on this site are provided for
              informational and career verification purposes by Eshwarachary
              Thatikonda.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-white">Open source code and external links</h2>
            <p className="body-6 text-[#9B9B9B]">
              Public software repositories linked from this portfolio remain governed
              by the individual licenses specified inside each repository on GitHub.
              Third party credential issuers maintain their own verification pages.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-white">Contact</h2>
            <p className="body-6 text-[#9B9B9B]">
              For inquiries or direct communication, contact
              thatikondaeshwarachary@gmail.com.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
