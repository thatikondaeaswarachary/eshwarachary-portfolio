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
    <div className="min-h-screen bg-[#000000] text-white overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] py-2 px-3 rounded-lg bg-[#313131] text-white button-sm"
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
