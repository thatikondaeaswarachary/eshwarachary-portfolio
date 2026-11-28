import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";

export const metadata: Metadata = {
  title: "Terms of use | Eshwarachary Thatikonda",
  description:
    "Terms of use for Eshwarachary Thatikonda portfolio, open source links, and project inquiries.",
};

export default function TermsPage(): React.JSX.Element {
  return (
    <main className="min-h-screen bg-[#000000] text-white px-4 md:px-6 py-24">
      <div className="container mx-auto max-w-3xl flex flex-col gap-8">
        <Link
          href="/"
          className="w-fit inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#181818] hover:bg-[#272727] border border-[#272727] button-sm text-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <ArrowLeft size={14} weight="bold" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>

        <article className="bg-[#181818] border border-[#272727] rounded-2xl p-6 md:p-8 flex flex-col gap-6">
          <h1 className="heading-3 text-white">Terms of use</h1>
          <p className="body-3 text-[#9B9B9B]">
            All portfolio materials, experience descriptions, and project links
            are provided for informational and collaboration purposes.
            Open source code linked on GitHub remains governed by each
            repository&apos;s respective license.
          </p>
          <p className="body-3 text-[#9B9B9B]">
            Submitting a project inquiry does not form a binding contract until
            written scope, timeline, and terms are mutually agreed upon with
            Eshwarachary Thatikonda or EHBVS Solutions.
          </p>
        </article>
      </div>
    </main>
  );
}
