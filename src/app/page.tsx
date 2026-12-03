import Hero from "@/components/Hero";
import SelectedWorks from "@/components/SelectedWorks";
import Skills from "@/components/Skills";
import WorkExperience from "@/components/WorkExperience";
import TechStack from "@/components/TechStack";
import GitHubActivity from "@/components/GitHubActivity";
import FAQs from "@/components/FAQs";
import Footer from "@/components/Footer";
import AgentProfile from "@/components/AgentProfile";
import { ModeProvider, SiteView } from "@/components/SiteMode";

export default function Home() {
  return (
    <ModeProvider>
      <main className="flex min-h-screen flex-col items-center">
        <SiteView
          human={
            <>
              <Hero />
              <WorkExperience />
              <SelectedWorks />
              <Skills />
              <TechStack />
              <GitHubActivity />
              <FAQs />
              <Footer />
            </>
          }
          agent={<AgentProfile />}
        />
      </main>
    </ModeProvider>
  );
}
