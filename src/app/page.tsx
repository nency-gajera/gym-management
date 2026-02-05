import Footer from "@/components/Footer";
import HeroSlider from "@/components/HeroSlider";
import MembershipPlan from "@/components/MembershipPlan";
import StartJourney from "@/components/StartJourney";
import TestimonialCard from "@/components/TestimonialCard";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
        <HeroSlider />
        <WhyChooseUs />
        <MembershipPlan />
        <TestimonialCard />
        <StartJourney />
        <Footer />
      </main>
    </>
  );
}
