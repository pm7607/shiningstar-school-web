import type { Metadata } from "next";
import { HomeHero } from "@/components/hero/HomeHero";
import { QuickLinks } from "@/components/home/QuickLinks";
import { Welcome } from "@/components/home/Welcome";
import { InsideSchool } from "@/components/home/InsideSchool";
import { WhyChoose } from "@/components/home/WhyChoose";
import { AcademicExcellence } from "@/components/home/AcademicExcellence";
import { Courses } from "@/components/home/Courses";
import { FacilitiesPreview } from "@/components/home/FacilitiesPreview";
import { ActivitiesPreview } from "@/components/home/ActivitiesPreview";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <QuickLinks />
      <Welcome />
      <InsideSchool />
      <WhyChoose />
      <AcademicExcellence />
      <Courses />
      <FacilitiesPreview />
      <ActivitiesPreview />
      <GalleryPreview />
      <Testimonials />
      <AdmissionCTA />
    </>
  );
}
