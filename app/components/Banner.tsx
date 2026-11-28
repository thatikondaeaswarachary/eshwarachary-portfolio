import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react/ssr";

export default function Banner(): React.JSX.Element {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-24 md:pt-24 pb-16 md:pb-24 px-4 md:px-6 bg-[#000000]"
    >
      <div className="container mx-auto max-w-5xl pt-8 md:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <p className="caption-1 text-[#9B9B9B]">
              Eshwarachary Thatikonda · Founder of EHBVS Solutions
            </p>

            <h1
              id="hero-heading"
              className="heading-3 md:heading-1 max-w-[680px] bg-gradient-to-r from-[#FFFFFF] to-[#9B9B9B] bg-clip-text text-transparent"
            >
              Ship AI and web products
              <br />
              built for real delivery
            </h1>

            <p className="body-3 md:title-2 text-[#9B9B9B] max-w-[680px]">
              Partner with Eshwarachary Thatikonda in Tallada, Telangana to
              build Python machine learning systems, full stack web software,
              SQL pipelines, and Android applications.
            </p>

            <div className="pt-2">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] border border-[#313131] button-md text-white transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <span>Start project inquiry</span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex items-start gap-2 pt-2">
              <CheckCircle
                size={18}
                weight="fill"
                className="text-white shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="caption-2 text-[#9B9B9B]">
                15 engineering roles, 9 public GitHub repositories, and 64 verified
                credentials across Google Cloud, MongoDB, and Infosys Springboard.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-[#181818] border border-[#272727] rounded-2xl p-2">
              <div className="bg-[#1F1F1F] rounded-lg p-4 flex flex-col items-center gap-4">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg bg-[#181818] border border-[#272727] p-2">
                  <Image
                    src="/assets/me.png"
                    alt="Eshwarachary Thatikonda portrait"
                    width={160}
                    height={160}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
                <div className="w-full flex flex-col gap-1 text-center">
                  <p className="title-3 text-white">Eshwarachary Thatikonda</p>
                  <p className="caption-2 text-[#9B9B9B]">
                    Founder and CEO, EHBVS Solutions
                  </p>
                  <p className="caption-4 text-[#9B9B9B] font-mono">
                    SQL · Machine Learning · Full Stack
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
