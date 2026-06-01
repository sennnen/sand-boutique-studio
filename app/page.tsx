import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Journey from "./components/Journey";

export default function Home() {
  return (
    <main>
      <Hero />
      <div id="journey">
        <Journey />
      </div>
      <Footer />
    </main>
  );
}
