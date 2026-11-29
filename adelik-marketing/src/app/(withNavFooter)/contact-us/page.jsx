import ContactUs from "@/components/ContactUs/ContactUs";
import FAQ from "@/components/Home/FAQ";
import React from "react";

export const metadata = {
  title: "Contact Us",
};

const page = () => {
  return (
    <div>
      <FAQ />
      <ContactUs />
    </div>
  );
};

export default page;
