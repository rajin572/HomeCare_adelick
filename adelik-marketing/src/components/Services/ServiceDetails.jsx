"use client";
import React, { use, useEffect, useState } from "react";
import Container from "../ui/Container";
import Image from "next/image";
import { ourOfferingData } from "../../../public/data/ServicesData";
import Enquiry from "../Enquiry/Enquiry";
import ServiceTitle from "./ServiceTitle";
import Revel from "../ui/Animation/Revel";
import { ServiceCard } from "./ServiceCard";
import AnimatedUnderline from "../ui/AnimatedUnderline";

const ServiceDetails = ({ id }) => {
  const [data, setData] = useState(null);

  const services = ourOfferingData;

  useEffect(() => {
    const foundItem = services.find((item) => item.id === id);

    setData(foundItem);
  }, [services, id]);

  return (
    <div className="py-10 mb-10">
      <Container>
        {data ? (
          <div>
            <div className="">
              <Image
                src={data.images2}
                alt="blog_img"
                width={0}
                height={0}
                sizes="100vw"
                className="w-full md:w-[90%] lg:w-full max-h-[700px] md:mx-auto rounded-lg object-cover"
              />
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-base-color text-center mt-10 mb-1">
                  {data.title}
                </h1>
                <AnimatedUnderline className="mx-auto " />
              </div>

              <div className="mt-10 text-base sm:text-lg lg:text-xl">
                {data.description}
              </div>
              <div className="mt-10">
                <p className="text-base sm:text-lg lg:text-xl">Features:</p>
                <ul className="mt-3 text-base sm:text-lg lg:text-xl list-disc pl-5">
                  {data.bulletPoints.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-20">
              <ServiceTitle title={data.title} />
              <div className="grid lg:grid-cols-2 items-stretch justify-items-stretch gap-8">
                {data.services.map((service, index) => (
                  <Revel key={index} duration={1.5} className="w-full p-2">
                    <ServiceCard service={service} />
                  </Revel>
                ))}
              </div>
            </div>
            <Enquiry service={data.title} />
          </div>
        ) : null}
      </Container>
    </div>
  );
};

export default ServiceDetails;
