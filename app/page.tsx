import Header from "./components/Header";
import Banner from "./components/Banner";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import About from "./components/About";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import Footer from "./components/Footer";

export default function Home(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-[#090710] text-zinc-100 overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-violet-600 focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Banner />
        <Experience />
        <Projects />
        <About />
        <Certifications />
        <Education />
      </main>
      <Footer />
    </div>
  );
}
