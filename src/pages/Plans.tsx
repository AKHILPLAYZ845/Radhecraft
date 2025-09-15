import { HostingPlans } from "../components/HostingPlans";
import { Footer } from "../components/Footer";

export function Plans() {
  return (
    <div className="min-h-screen bg-black pt-20">
      <HostingPlans />
      <Footer />
    </div>
  );
}