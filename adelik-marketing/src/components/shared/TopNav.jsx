"use client";
import Link from "next/link";
import React, { useState } from "react";
import { MdMail } from "react-icons/md";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Container from "../ui/Container";
import { BsFillTelephoneFill } from "react-icons/bs";

import { FaLinkedin, FaMobile, FaXTwitter } from "react-icons/fa6";
import { AiOutlineYoutube } from "react-icons/ai";

export default function TopNav() {
  const { scrollY } = useScroll();

  return (
    <motion.div
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      initial="hidden"
      animate={"visible"}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="hidden lg:block sticky top-0 left-0 w-full !z-50 bg-secondary-color text-primary-color shadow"
    >
      <Container>
        <div className=" flex items-center justify-between h-8">
          {" "}
          <div className="flex items-center gap-2 lg:gap-5">
            <div>
              <Link href="https://www.instagram.com/adelikhealthcare?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==">
                <FaInstagram />
              </Link>
            </div>

            <div>
              <Link href="https://www.facebook.com/AdelikHealthcare">
                <FaFacebookF />
              </Link>
            </div>

            <div>
              <Link href="https://uk.linkedin.com/company/adelik-healthcare-ltd?trk=public_profile_topcard-current-company">
                <FaLinkedin />
              </Link>
            </div>

            <div>
              <Link href="https://youtube.com/@adelikhealthcare?feature=shared">
                <AiOutlineYoutube className="size-5 text-white" />
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1">
              <BsFillTelephoneFill size={16} />
              <p>01730 859 583</p>
            </div>
            {/* <div className="flex items-center gap-1">
              <FaMobile size={16} />
              <p>07853132204</p>
            </div> */}
          </div>
        </div>
      </Container>
    </motion.div>
  );
}
