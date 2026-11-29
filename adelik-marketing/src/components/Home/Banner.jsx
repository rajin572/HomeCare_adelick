"use client";
import React, { Suspense } from "react";
import Container from "../ui/Container";
import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";
import { FaArrowRight } from "react-icons/fa6";
import { motion } from "framer-motion";
import { buttonVariants } from "@/lib/variants";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

// import required modules
import { EffectFade, Autoplay } from "swiper/modules";
import Revel from "../ui/Animation/Revel";
import Link from "next/link";

const icon = {
  hidden: {
    opacity: 0,
    pathLength: 0,
    fill: "rgba(255, 255, 255, 0)",
  },
  visible: {
    opacity: 1,
    pathLength: 1,
  },
};
const icon2 = {
  hidden: {
    opacity: 0,
    pathLength: 0,
    fill: "rgba(255, 255, 255, 0)",
  },
  visible: {
    opacity: 1,
    pathLength: 1,
    fill: "#19363D",
  },
};

export default function Banner() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0 }}
      className="relative h-[90vh] flex items-center justify-center "
    >
      <Suspense fallback={<div>Loading</div>}>
        <video autoPlay muted loop className="w-full h-[90vh] object-cover">
          <source src="/video/promo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </Suspense>

      <div className="absolute inset-0 bg-gradient-to-b from-[#0000008A] via-[#0000008A] to-[#000000AA]"></div>
      <div className="absolute w-full h-[90vh] z-10 text-base-color text-center flex justify-center items-end">
        <Container>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center w-full mb-20">
            <div>
              <motion.div className="text-start">
                <h1 className=" font-arsenal text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl leading-10	text-primary-color ">
                  <Revel className="py-1 " delay={0}>
                    <p>Compassionate </p>
                  </Revel>
                  <Revel className=" py-0 md:py-2 " delay={0.1}>
                    <p className="mt-0  text-secondary-color">
                      <span className="text-primary-color">Care</span> - Right
                      At <br /> Home
                    </p>
                  </Revel>
                </h1>

                {/* <h3 className="text-xl lg:text-2xl xl:text-4xl  font-semibold mb-6 flex items-center flex-wrap justify-center lg:justify-start">
                Easy way to navigate your healthcare
              </h3> */}
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 200 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                bounce: 0.4,

                duration: 1.5,
                delay: 0.8,
              }}
            >
              <Link href="/#enquiry">
                <motion.button
                  variants={buttonVariants}
                  initial="initial"
                  whileTap="tap"
                  transition={{
                    type: "spring",
                    stiffness: 200,

                    damping: 7,
                  }}
                  type="primary"
                  className="isolate mx-auto w-full sm:w-fit  flex justify-center items-center border border-secondary-color bg-secondary-color backdrop-filter  backdrop-blur-3xl shadow-lg ring-1 ring-primary-color/5 text-primary-color mt-10 font-medium px-10 md:px-16 py-5 text-sm lg:text-lg rounded-full"
                >
                  ENQUIRE NOW
                  <FaArrowRight className="text-lg lg:text-lg xl:text-xl ml-3 mt-1" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </Container>
      </div>
    </motion.section>
  );
}
