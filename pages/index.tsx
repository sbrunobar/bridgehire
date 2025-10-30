import { NextPage } from "next";

import { Layout } from "../components/Layout";
import { HeroSection } from "../components/sections/HeroSection";
import { AboutSection } from "../components/sections/AboutSection";
import { HowItWorksSection } from "../components/sections/HowItWorksSection";
import { SectorsSection } from "../components/sections/SectorsSection";
import { WhyChooseSection } from "../components/sections/WhyChooseSection";
import { TestimonialsSection } from "../components/sections/TestimonialsSection";
import { ContactSection } from "../components/sections/ContactSection";

const Home: NextPage = () => {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <HowItWorksSection />
      <SectorsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <ContactSection />
    </Layout>
  );
};

export default Home;
