import { useRef } from "react";
import { LangProvider } from "./i18n";
import { ThemeProvider } from "./theme";
import Header from "./components/Header";
import Spine from "./components/Spine";
import Hero from "./components/Hero";
import About from "./components/About";
import Agents from "./components/Agents";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Footer from "./components/Footer";

export default function App() {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <ThemeProvider>
      <LangProvider>
        <div className="layout">
          <Header />
          <div className="main-col">
            <div className="content-col" ref={contentRef}>
              <Spine containerRef={contentRef} />
              <Hero />
              <About />
              <Agents />
              <Projects />
              <Stack />
              <Footer />
            </div>
          </div>
        </div>
      </LangProvider>
    </ThemeProvider>
  );
}
