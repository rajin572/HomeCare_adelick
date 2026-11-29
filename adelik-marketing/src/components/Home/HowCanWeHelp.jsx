import React from "react";
import Revel from "../ui/Animation/Revel";
import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";
import Link from "next/link";
import { ourOfferingData } from "../../../public/data/ServicesData";

const HowCanWeHelp = () => {
  return (
    <div className=" bg-[#050a30] mb-10">
      <div className="grid grid-cols-1 lg:grid-cols-8 gap-5">
        <div className="lg:col-span-3 py-20 px-5 text-primary-color lg:flex lg:justify-center lg:items-center lg:flex-col">
          <Revel className="py-1 " delay={0}>
            <h1 className="text-3xl sm:text-4xl md:text-4xl xl:text-5xl  bg-[#050a30] text-primary-color mb-5 font-hanken">
              How can we help?
            </h1>
          </Revel>
          <Revel className="py-1 " delay={0}>
            <p className="text-lg sm:text-xl  xl:text-2xl 	text-primary-color/80 ">
              We know that everyone’s needs are unique, and that’s why we’ve
              designed our services to be flexible and tailored to you or your
              loved one. Whether it’s a little extra help with daily tasks,
              managing medications, or providing companionship, our goal is to
              offer the right level of support to ensure comfort, safety, and
              peace of mind.
            </p>
          </Revel>
        </div>
        <div className="lg:col-span-5  py-20 px-5 bg-[#69a8e0] ">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ourOfferingData.map((item) => (
              <Link key={item.id} href={`/services/${item.id}`}>
                <div className="relative w-fit md:w-full h-full sm:h-[400px] mx-auto md:h-fit rounded-xl shadow-[0px_0px_40px_0px_rgba(0,0,0,0.08)] overflow-hidden">
                  <div>
                    <Image
                      alt="our-offering1 ronded-xl"
                      src={item.images}
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="w-full sm:w-auto md:w-full h-[300px] sm:h-[400px] mx-auto md:h-[600px] aspect-square object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-black/60 rounded-xl "></div>
                  </div>
                  <div className="absolute inset-0 h-full flex flex-col justify-center items-center gap-2 p-[5%]">
                    <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-semibold  tracking-wider text-primary-color">
                      {item.title}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowCanWeHelp;
