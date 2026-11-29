import AboutUsBanner from "@/components/AbouUs/AboutUsBanner";

import ContactUs from "@/components/ContactUs/ContactUs";
import OurTeams from "@/components/WhyUs/OurTeams";
import OurValues from "@/components/WhyUs/OurValues";
import QualityAssurance from "@/components/WhyUs/QualityAssurance";

import WhyUs from "@/components/WhyUs/WhyUs";

import React from "react";

export const metadata = {
  title: "About Adelik",
};
const page = () => {
  return (
    <div className="min-h-screen mb-10 md:mb-16">
      <AboutUsBanner />
      <OurValues />
      <QualityAssurance />
      {/* <OurTeams /> */}
    </div>
  );
};

export default page;
