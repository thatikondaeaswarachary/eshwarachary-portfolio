import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";

export default function NotFound(): React.JSX.Element {
  return (
    <main className="min-h-screen bg-[#000000] text-white px-4 md:px-6 py-24 flex items-center justify-center">
      <div className="w-full max-w-[680px] bg-[#181818] border border-[#272727] rounded-2xl p-8 flex flex-col items-start gap-6">
        <p className="caption-1 text-[#9B9B9B] font-mono">Error 404</p>
        <h1 className="heading-3 md:heading-2 text-white">
          This page could not be found
        </h1>
        <p className="body-3 text-[#9B9B9B]">
          The route you requested does not exist on Eshwarachary Thatikonda&apos;s
          portfolio. Return to the main page to view experience, projects,
          certifications, and contact details.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] button-md text-white transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
          <span>Back to portfolio</span>
        </Link>
      </div>
    </main>
  );
}
