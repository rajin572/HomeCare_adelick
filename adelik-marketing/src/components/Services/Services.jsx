// services.js (or similar component)

import React from "react";
import { ServiceCard } from "./ServiceCard";
import Container from "../ui/Container";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import ServiceTitle from "./ServiceTitle";
import Revel from "../ui/Animation/Revel";
import { AllImages } from "../../../public/assets/AllImages";
import { ourOfferingData } from "../../../public/data/ServicesData";

const services = ourOfferingData[0].services;
const ServicesPage = () => {
  return (
    <div className="pt-16 sm:pt-20 lg:pt-24 xl:pt-28 pb-16 overflow-hidden">
      <Container>
        <ServiceTitle />
        <div className="grid lg:grid-cols-2 items-stretch justify-items-stretch gap-8">
          {services.map((service, index) => (
            <Revel key={index} duration={1.5} className="w-full p-2">
              <ServiceCard service={service} />
            </Revel>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default ServicesPage;
