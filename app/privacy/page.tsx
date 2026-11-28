import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";

export const metadata: Metadata = {
  title: "Privacy policy | Eshwarachary Thatikonda",
  description:
    "Privacy policy for Eshwarachary Thatikonda portfolio and EHBVS Solutions inquiry form.",
};

export default function PrivacyPage(): React.JSX.Element {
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
          <h1 className="heading-3 text-white">Privacy policy</h1>
          <p className="body-3 text-[#9B9B9B]">
            This portfolio belongs to Eshwarachary Thatikonda, Founder of EHBVS
            Solutions. Information entered into the inquiry form is processed
            strictly inside your browser to compose a direct email draft to
            thatikondaeshwarachary@gmail.com.
          </p>
          <p className="body-3 text-[#9B9B9B]">
            Basic aggregate page view metrics may be recorded through Vercel
            Analytics without storing personal contact form submissions on a
            database server.
          </p>
          <p className="body-6 text-[#9B9B9B]">
            For privacy questions or removal requests, write directly to{" "}
            <a
              href="mailto:thatikondaeshwarachary@gmail.com"
              className="text-white underline"
            >
              thatikondaeshwarachary@gmail.com
            </a>
            .
          </p>
        </article>
      </div>
    </main>
  );
}
