"use client";
import AnimatedUnderline from "../ui/AnimatedUnderline";

const ServiceTitle = ({ title }) => {
  return (
    <div className="mb-14 ">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[45px] font-semibold text-base-color mb-2 text-center capitalize">
        {title} Services
      </h1>
      <AnimatedUnderline className="mx-auto" />
    </div>
  );
};

export default ServiceTitle;
