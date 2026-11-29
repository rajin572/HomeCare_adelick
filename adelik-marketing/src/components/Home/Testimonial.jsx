/* eslint-disable react/no-unescaped-entities */
"use client";
import React, { Suspense, useRef } from "react";
import Container from "../ui/Container";
import { AllImages } from "../../../public/assets/AllImages";
import { FaStar } from "react-icons/fa6";
import { GoArrowRight } from "react-icons/go";
import { GoArrowLeft } from "react-icons/go";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import TestimonialCard from "../ui/Testimonial/TestimonialCard";
import { motion, useInView } from "framer-motion";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import Revel from "../ui/Animation/Revel";
import Enquiry from "../Enquiry/Enquiry";

const testimonials = [
  {
    id: 1,
    image: AllImages.testimonia1, // Replace with your actual image path
    name: "Review by Ron G",
    role: "Son of Client",
    message:
      "The carers we have had from Adelik Healthcare have all been excellent they are:- Well-trained, professional and efficient. They are kind and personable with a happy disposition. They are caring and treat my mother with total dignity. I am very pleased. Thank you.",
  },
  {
    id: 2,
    image: AllImages.testimonia1, // Replace with your actual image path
    name: "Review by GB ",
    role: "",
    message:
      "The overall service provided is satisfactory. Most of the staff is very competent and works very independently knowledge of my care needs. All staff has positive attitude and competent. I will recommend this agency.",
  },
  {
    id: 3,
    image: AllImages.testimonia1, // Replace with your actual image path
    name: "Review by DS",
    role: "",
    message:
      "Ever since you and your team started to provide support to us, I have been impressed by the kindness, attention and gentleness of all your team.",
  },
  {
    id: 4,
    image: AllImages.testimonia1, // Replace with your actual image path
    name: "Review by KD",
    role: "Son of client",
    message:
      "One thing that has made both my parents very happy over the last year was the Adelik personnel. There were all incredibly caring and looked after my mother beautifully. My mum always looked forward to their visits and told me numerous time what wonderful caring and delightful people they are. So I just want to thank you and the Adelik Team for all your help and assistance, provided over the period of my mother’s illness, they provided joy and laughter in difficult times.",
  },
];

const Testimonial = () => {
  const ref = useRef(null);
  const isInView = useInView(ref);
  const videoRefs = useRef([]);

  const handlePlay = (index) => {
    // Pause all other videos
    videoRefs.current.forEach((video, i) => {
      if (i !== index && video) {
        video.pause();
      }
    });
  };
  return (
    <motion.div ref={ref} className="py-16 select-none overflow-hidden">
      <div className="mb-20">
        <Container>
          <div>
            <Revel delay={0} className="w-full">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-bold text-base-color text-center">
                Testimonials
              </h1>
              <AnimatedUnderline className="mx-auto " />
            </Revel>
            <Revel delay={0.1}>
              <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-base-color w-full sm:w-[90%] lg:w-[80%]  xl:w-[80%] mt-7 text-center mx-auto">
                At Adelik Healthcare, we take pride in providing compassionate
                care that empowers individuals to live with dignity and
                independence. Your health, comfort, and happiness are at the
                heart of everything we do. Watch the testimonials from some of
                our clients
              </p>
            </Revel>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
            {[
              "/video/wayneTestimonial.mp4",
              "/video/andrewTestimonial.mp4",
            ].map((src, index) => (
              <Revel key={index} delay={0.1}>
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  controls
                  controlsList="nodownload"
                  className="w-full h-full rounded-lg"
                  onPlay={() => handlePlay(index)}
                >
                  <source src={src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </Revel>
            ))}
          </div>
        </Container>
      </div>
      <div>
        <div className="mb-14 sm:mb-16 lg:mb-20">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[45px] font-semibold text-base-color mb-2 text-center">
            What Our Clients Say
          </h1>
          <AnimatedUnderline className="mx-auto" />
        </div>
      </div>
      <Container>
        <div className="relative">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="hidden lg:block w-full lg:w-1/5 min-h-[687px] bg-[#68A7DE]"
          ></motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-[95%] mx-auto block lg:absolute lg:top-[50%] lg:left-[50%] lg:translate-x-[-50%] lg:translate-y-[-50%] lg:max-h-[450px]"
          >
            <Swiper
              slidesPerView={1}
              effect={"fade"}
              loop={true}
              navigation={{
                nextEl: ".custom-next",
                prevEl: ".custom-prev",
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 1,
                },
                1024: {
                  slidesPerView: 1,
                },
              }}
              modules={[EffectFade, Navigation]}
              className="mySwiper px-5 md:px-10"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id}>
                  <TestimonialCard item={item} />
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="custom-prev absolute top-[50%] left-4 z-10 cursor-pointer text-[#68A7DE] text-2xl bg-[#050A30] rounded py-1 px-2 -ml-3 md:ml-0">
              <GoArrowLeft />
            </div>
            <div className="custom-next absolute top-[50%] right-4 z-10 cursor-pointer text-[#68A7DE] text-2xl bg-[#050A30] rounded py-1 px-2 -mr-3 md:mr-0">
              <GoArrowRight />
            </div>
          </motion.div>
        </div>
      </Container>
      <Enquiry />
      {/* <div className="bg-secondary-color/20 py-20">
        <Container>
          <div className="relative ">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5 }}
              className=""
            >
              <Swiper
                slidesPerView={1}
                spaceBetween={50}
                loop={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                pagination={{
                  clickable: true,
                }}
                navigation={{
                  nextEl: ".custom-next",
                  prevEl: ".custom-prev",
                }}
                breakpoints={{
                  640: {
                    slidesPerView: 1,
                    spaceBetween: 50,
                  },
                  768: {
                    slidesPerView: 1,
                    spaceBetween: 50,
                  },
                  1024: {
                    slidesPerView: 1,
                    spaceBetween: 50,
                  },
                }}
                modules={[EffectFade, Navigation, Pagination, Autoplay]}
                className="mySwiper px-5 md:px-10 py-10"
              >
                {testimonials.map((item) => (
                  <SwiperSlide key={item.id}>
                    <TestimonialCard item={item} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </motion.div>
          </div>
        </Container>
      </div> */}
    </motion.div>
  );
};

export default Testimonial;
