import Testimonial from "@/components/Home/Testimonial";
import Banner from "@/components/Home/Banner";

import FAQ from "@/components/Home/FAQ";

import RecentVlog from "@/components/RecentVlog/RecentVlog";
import ContactUs from "@/components/ContactUs/ContactUs";

import WhyUs from "@/components/WhyUs/WhyUs";

import ServicesPage from "@/components/Services/Services";
import BottomBanner from "@/components/Home/BottomBanner";
import HowCanWeHelp from "@/components/Home/HowCanWeHelp";
import Enquiry from "@/components/Enquiry/Enquiry";

const HomePage = () => {
  return (
    <div className="">
      <Banner />
      <BottomBanner />
      <HowCanWeHelp />
      <Enquiry />
      <RecentVlog />
      <FAQ />
    </div>
  );
};

export default HomePage;
