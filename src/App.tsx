import { LangProvider } from "./i18n";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Stack from "./components/Stack";
import Footer from "./components/Footer";

export default function App() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <Impact />
        <Experience />
        <Projects />
        <Stack />
      </main>
      <Footer />
    </LangProvider>
  );
}
