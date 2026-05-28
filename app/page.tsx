"use client";

import Banner from "../sections/Banner";
import Feature from "../sections/Feature";
import QualityService from "../sections/QualityService";
import Services from "../components/Services";
import ClinicalFacts from "../sections/ClinicalFacts";

export default function Home() {
  return (
    <>
      <Banner />
      <Feature />
      <QualityService />
      <Services home={true} />
      <ClinicalFacts />
    </>
  );
}
