"use client";
import Image from "next/image";
import React, { Suspense, useEffect, useRef, useState } from "react";
import Container from "../ui/Container";
import { AllAboutUs } from "../../../public/assets/AllImages";
import { FaArrowRight, FaRegCirclePlay } from "react-icons/fa6";
import { FaRegPauseCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import Revel from "../ui/Animation/Revel";
import { buttonVariants } from "@/lib/variants";
import Link from "next/link";

const AboutUsBanner = () => {
  const [whoWeAreShowMore, setWhoWeAreShowMore] = useState(false);
  const [whatWeDoShowMore, setWhatWeDoShowMore] = useState(false);
  const [playVideo, setPlayVideo] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    if (playVideo) {
      videoRef.current?.play();
    } else {
      videoRef.current?.pause();
    }
  }, [playVideo]);

  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.25, ease: "easeInOut" }}
        className="relative  h-full lg:h-[75vh] object-cover flex items-center justify-center select-none"
      >
        <Image
          src={AllAboutUs.whoAreWeBanner}
          alt="banner-image"
          className="w-full h-full "
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0505AA] via-[#0F0505AA] to-[#0F0505DD]"></div>

        <div className="absolute w-full h-full z-10 flex items-center">
          <Container>
            <div className="flex justify-center  items-center gap-2 mb-5">
              <div className="text-center">
                <Revel className="w-full">
                  <h1 className="xl:text-6xl lg:text-5xl md:text-4xl sm:text-3xl text-2xl font-semibold text-primary-color text-center mb-5">
                    Who Are We?
                  </h1>
                </Revel>
                <Revel>
                  <h1 className=" text-lg sm:text-xl lg:text-2xl text-primary-color ">
                    We are a nurse-led care provider with over 20 years of
                    hands-on experience, committed to ensuring your well-being
                    every step of the way. Guided by our core values and a true
                    heart of care, we continually strive for excellence.
                  </h1>
                </Revel>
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
              </div>
            </div>
          </Container>
        </div>
      </motion.div>
      {/* <div className="overflow-hidden">
        <motion.div
          initial={{ y: 500, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="bg-secondary-color/10 py-5 sm:py-8 lg:py-12 "
        >
          <Container>
            <div>
              <h3 className="text-base-color xl:text-4xl sm:text-3xl text-2xl font-bold mb-5">
                AdelikCare: Compassion, Every Step
              </h3>
              <p className="text-base-color text-base sm:text-lg lg:text-xl">
                At Adelik,{" "}
                <span className="font-semibold">YOUR CARE IS OUR MISSION</span>{" "}
                means personalized home care, centered on your needs. Our
                promise to provide compassionate, professional carers who ensure
                you feel supported and comfortable. With dedicated AdelikCare
                Representatives (ACRs) by your side, we empower you and your
                loved ones to navigate care with{" "}
                <span className="font-semibold italic">
                  trust, dignity, and peace of mind.
                </span>
              </p>
            </div>
          </Container>
        </motion.div>
      </div> */}
    </div>
  );
};

export default AboutUsBanner;
