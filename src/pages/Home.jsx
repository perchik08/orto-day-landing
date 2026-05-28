import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import AnimatedSection from '../components/ui/AnimatedSection';
import Hero from '../components/sections/Hero';
import QuizSection from '../components/sections/QuizSection';
import HelpCases from '../components/sections/HelpCases';
import WhyUs from '../components/sections/WhyUs';
import FreeProsthetics from '../components/sections/FreeProsthetics';
import Products from '../components/sections/Products';
import Process from '../components/sections/Process';
import MobileService from '../components/sections/MobileService';
import WalkingSchool from '../components/sections/WalkingSchool';
import MtkDocuments from '../components/sections/MtkDocuments';
import Repair from '../components/sections/Repair';
import Pricing from '../components/sections/Pricing';
import Certification from '../components/sections/Certification';
import Reviews from '../components/sections/Reviews';
import LeadForm from '../components/sections/LeadForm';
import Contacts from '../components/sections/Contacts';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AnimatedSection variant="spotlight">
          <QuizSection />
        </AnimatedSection>
        <AnimatedSection>
          <HelpCases />
        </AnimatedSection>
        <AnimatedSection>
          <WhyUs />
        </AnimatedSection>
        <AnimatedSection variant="spotlight">
          <FreeProsthetics />
        </AnimatedSection>
        <AnimatedSection>
          <Products />
        </AnimatedSection>
        <AnimatedSection variant="spotlight">
          <Process />
        </AnimatedSection>
        <AnimatedSection>
          <MobileService />
        </AnimatedSection>
        <AnimatedSection>
          <WalkingSchool />
        </AnimatedSection>
        <AnimatedSection>
          <MtkDocuments />
        </AnimatedSection>
        <AnimatedSection>
          <Repair />
        </AnimatedSection>
        <AnimatedSection>
          <Pricing />
        </AnimatedSection>
        <AnimatedSection>
          <Certification />
        </AnimatedSection>
        <AnimatedSection>
          <Reviews />
        </AnimatedSection>
        <AnimatedSection variant="spotlight">
          <LeadForm />
        </AnimatedSection>
        <AnimatedSection>
          <Contacts />
        </AnimatedSection>
      </main>
      <Footer />
    </>
  );
}
