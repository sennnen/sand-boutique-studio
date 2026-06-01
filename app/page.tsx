import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import ScrollReset from "./components/ScrollReset";

export default function Home() {
  return (
    <>
      <ScrollReset />
      <main className="overflow-x-hidden">
        <Hero />
        <Journey />
        <Footer />
      </main>
    </>
  );
}
