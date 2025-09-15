import { Hero } from "../components/Hero";
import { Footer } from "../components/Footer";

export function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <Footer />
    </div>
  );
}