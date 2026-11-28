import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";

export const metadata: Metadata = {
  title: "Privacy policy | Eshwarachary Thatikonda",
  description:
    "Privacy notice for the personal portfolio website of Eshwarachary Thatikonda.",
};

export default function PrivacyPage(): React.JSX.Element {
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
            <h1 className="heading-3 md:heading-2 text-white">Privacy policy</h1>
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-white">Static portfolio website</h2>
            <p className="body-6 text-[#9B9B9B]">
              This website presents the personal portfolio, experience, open source
              repositories, certifications, and education of Eshwarachary Thatikonda.
              No visitor account registration or login is required.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-white">Contact form behavior</h2>
            <p className="body-6 text-[#9B9B9B]">
              The message composer in the contact section runs in your browser and
              opens a draft email addressed to thatikondaeshwarachary@gmail.com in
              your default mail application. Form inputs are not stored in a database
              on this website.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-white">Analytics and hosting</h2>
            <p className="body-6 text-[#9B9B9B]">
              Static assets are hosted over HTTPS with standard aggregate page view
              analytics enabled via Vercel Analytics. External links to GitHub,
              LinkedIn, and credential verification portals follow their own policies.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-white">Contact for questions</h2>
            <p className="body-6 text-[#9B9B9B]">
              Email thatikondaeshwarachary@gmail.com or call 9494067204 for any
              questions regarding this portfolio.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
