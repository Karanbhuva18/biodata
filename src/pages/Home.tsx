import { ScrollProgress } from '../components/ScrollProgress';
import { SavePdfButton } from '../components/SavePdfButton';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { MyWorld } from '../components/MyWorld';
import { About } from '../components/About';
import { PersonalDetails } from '../components/PersonalDetails';
import { WhatIDo } from '../components/WhatIDo';
import { EducationCareer } from '../components/EducationCareer';
import { PhotoGallery } from '../components/PhotoGallery';
import { Family } from '../components/Family';
import { FamilyAssets } from '../components/FamilyAssets';
import { Hobbies } from '../components/Hobbies';
import { PartnerExpectations } from '../components/PartnerExpectations';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export function Home() {
  return (
    <div className="min-h-screen bg-[#FFF8EE] pb-16 text-[#331B22] print:pb-0">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <MyWorld />
        <About />
        <PersonalDetails />
        <WhatIDo />
        <EducationCareer />
        <PhotoGallery />
        <Family />
        <FamilyAssets />
        <Hobbies />
        <PartnerExpectations />
        <Contact />
      </main>
      <Footer />
      <SavePdfButton />
    </div>
  );
}
