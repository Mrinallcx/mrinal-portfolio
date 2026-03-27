import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SelectedWorks from "@/components/SelectedWorks";
import WorkExperience from "@/components/WorkExperience";
import Services from "@/components/Services";
import SimplePricing from "@/components/SimplePricing";
import TechStack from "@/components/TechStack";
import Progress from "@/components/Progress";
import Testimonials from "@/components/Testimonials";
import LatestInsights from "@/components/LatestInsights";
import FAQs from "@/components/FAQs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col items-center min-h-screen">
      <Navbar />
      <Hero />
      <SelectedWorks />
      <WorkExperience />
      <Services />
      <SimplePricing />
      <TechStack />
      <Progress />
      <Testimonials />
      <LatestInsights />
      <FAQs />
      <Contact />
      <Footer />
    </main>
  );
}
