import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import VideoSection from "@/components/VideoSection";
import AssessmentSection from "@/components/AssessmentSection";
import SocialProofSection from "@/components/SocialProofSection";
import AuthoritySection from "@/components/AuthoritySection";
import ScarcitySection from "@/components/ScarcitySection";
import FAQSection from "@/components/FAQSection";
import ProcessSection from "@/components/ProcessSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <VideoSection />
        <AssessmentSection />
        <SocialProofSection />
        <AuthoritySection />
        <ScarcitySection />
        <FAQSection />
        <ProcessSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
