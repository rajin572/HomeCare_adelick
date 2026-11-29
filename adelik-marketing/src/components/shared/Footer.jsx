/* eslint-disable react/no-unescaped-entities */
"use client";
import Image from "next/image";
import { allIcons, AllImages } from "../../../public/assets/AllImages";
import Link from "next/link";
import Container from "../ui/Container";
import { AiOutlineYoutube } from "react-icons/ai";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <div
      className="relative  lg:h-[550px]"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <div className="lg:fixed lg:bottom-0 h-auto w-full">
        <footer className="pt-16 pb-5 bg-secondary-color/10">
          <Container>
            <div className="flex flex-col lg:flex-row justify-between items-start  mx-auto mb-12">
              {/* 1st */}
              <div className="mb-10 lg:mb-0 lg:w-2/3 flex flex-col ">
                <Image
                  src={AllImages.logo}
                  alt="logo"
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="w-[150px] md:w-[150px] lg:w-[150px]"
                />
                <p className="font-semibold text-xl my-5 text-secondary-color ">
                  Committed to Your Wellbeing
                </p>
              </div>

              {/* 2nd */}
              <div className="lg:w-1/3 flex flex-col gap-6 ">
                <p className="font-semibold text-xl mb-2 text-secondary-color">
                  What We Do
                </p>
                <div className="flex flex-col gap-6">
                  <div>
                    <Link href="/services/home-care">Home Care</Link>
                  </div>
                  <div>
                    <Link href="/services/live-in-care">Live in Care</Link>
                  </div>
                  <div>
                    <Link href="/services/complex-care">Complex Care</Link>
                  </div>
                </div>
              </div>
              {/* 3rd */}
              <div className="lg:w-1/3 flex flex-col gap-6 mt-6 lg:mt-0">
                <p className="font-semibold text-xl mb-2 text-secondary-color">
                  Why Us
                </p>
                <div className="flex flex-col gap-6">
                  <div>
                    <Link href="/about-us/#our-values">Our values</Link>
                  </div>
                  <div>
                    <Link href="/about-us/#quality-assurance">
                      Quality Assurance
                    </Link>
                  </div>
                  <div>
                    <Link href="/about-us/#meet-the-team">Meet the Team</Link>
                  </div>
                </div>
              </div>
              {/* 4th */}
              <div className="lg:w-1/3 flex flex-col gap-6 mt-6 lg:mt-0">
                <p className="font-semibold text-xl mb-2 text-secondary-color">
                  Other Links
                </p>
                <div className="flex flex-col gap-6">
                  <div>
                    <Link href="/contact-us">Contact Us</Link>
                  </div>
                  <div>
                    <Link href="/testimonial">Testimonials</Link>
                  </div>
                  <div>
                    <Link href="/blogs">Blog</Link>
                  </div>
                </div>
              </div>

              {/* 5th */}
              <div className="lg:w-1/3 flex flex-col gap-6 justify-start mt-6 lg:mt-0">
                <div>
                  <p className="font-semibold text-xl mb-2 text-secondary-color">
                    Follow us
                  </p>
                  <div className="flex flex-wrap gap-3 mb-4">
                    <div className="p-2 rounded-full ">
                      <Link href="https://www.facebook.com/AdelikHealthcare">
                        <Image
                          src={allIcons.facebook}
                          alt="play_store"
                          width={0}
                          height={0}
                          sizes="100vw"
                          className="h-[24px] w-[24px]"
                        />
                      </Link>
                    </div>
                    <div className="pl-0 p-2 rounded-full ">
                      <Link
                        target="_blank"
                        href="https://www.instagram.com/adelikhealthcare?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                      >
                        <Image
                          src={allIcons.insta}
                          alt="play_store"
                          width={0}
                          height={0}
                          sizes="100vw"
                          className="h-[24px] w-[24px]"
                        />
                      </Link>
                    </div>
                    <div className="p-2 rounded-full ">
                      <Link href="https://uk.linkedin.com/company/adelik-healthcare-ltd?trk=public_profile_topcard-current-company">
                        <Image
                          src={allIcons.linkedIn}
                          alt="play_store"
                          width={0}
                          height={0}
                          sizes="100vw"
                          className="h-[24px] w-[24px]"
                        />
                      </Link>
                    </div>
                    <div className="p-1">
                      <Link href="https://youtube.com/@adelikhealthcare?feature=shared">
                        <AiOutlineYoutube className="size-8 text-base-color" />
                      </Link>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-xl mb-2 text-secondary-color">
                    Call us
                  </p>
                  <p className=" text-xl mb-2 text-base-color">01730 859 583</p>
                </div>
                <div>
                  <p className="font-semibold text-xl mb-2 text-secondary-color">
                    Email us
                  </p>
                  <p className=" text-xl mb-2 text-base-color">
                    info@adelikhealthcare.co.uk
                  </p>
                </div>
              </div>
            </div>
            <div className="">
              <div className="border-t border-[#222222] mt-10"></div>
              <div className="flex flex-col lg:flex-row justify-between lg:items-center mt-10 gap-10 lg:gap-0 mb-10">
                <div>
                  <p className="text-center text-base-color/50 text-lg ">
                    &copy; {currentYear} Adelik. All Rights Reserved.
                  </p>
                </div>
                <div className="flex flex-col lg:flex-row justify-between gap-5 text-xl">
                  <Link href="/about-us">
                    <p className="text-base-color/60">About Us</p>
                  </Link>
                  <Link href="/faq">
                    <p className="text-base-color/60">FAQ</p>
                  </Link>
                  <Link href="/privacy-policy">
                    <p className="text-base-color/60">Privacy Policy</p>
                  </Link>
                  <Link href="/terms-of-use">
                    <p className="text-base-color/60">Terms of Use</p>
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </footer>
      </div>
    </div>
  );
}
