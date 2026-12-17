import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SkillsStrip from "@/components/SkillsStrip";
import About from "@/components/About";
import Services from "@/components/Services";
import SampleAd from "@/components/SampleAd";
import Quote from "@/components/Quote";
import CampaignSteps from "@/components/CampaignSteps";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <SkillsStrip />
        <About />
        <Services />
        <SampleAd />
        <Quote />
        <CampaignSteps />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
