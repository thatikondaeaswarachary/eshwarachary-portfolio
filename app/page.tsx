import Header from "./components/Header";
import SpaceBackground from "./components/SpaceBackground";
import Banner from "./components/Banner";
import Highlights from "./components/Highlights";
import TaglineReveal from "./components/TaglineReveal";
import Workflow from "./components/Workflow";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import About from "./components/About";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import AiChat from "./components/AiChat";

export default function Home(): React.JSX.Element {
  return (
    <div className="relative min-h-screen bg-[#000000] text-white overflow-x-clip">
      <SpaceBackground />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] py-2 px-3 rounded-lg bg-[#313131] text-white button-sm"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        <Banner />
        <Highlights />
        <TaglineReveal />
        <Workflow />
        <Experience />
        <Projects />
        <About />
        <Certifications />
        <Education />
        <FAQ />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <AiChat />
    </div>
  );
}
