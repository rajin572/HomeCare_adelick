"use client";
import { useEffect, useRef, useState } from "react";
import { Button, Dropdown, ConfigProvider } from "antd";
import Image from "next/image";
import { IoChatbubbles, IoLogOut, IoMenu, IoPerson } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { AllImages } from "../../../public/assets/AllImages";
import Link from "next/link";
import Container from "../ui/Container";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { FaTimes } from "react-icons/fa";
import { FaBars } from "react-icons/fa6";
import { ourOfferingData } from "../../../public/data/ServicesData";

//* Animation Variants
const containerVariants = {
  hidden: {
    opacity: 0,
    transition: {
      staggerChildren: 0.2, // Stagger when hiding
      when: "afterChildren", // Wait until children are hidden
    },
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      when: "beforeChildren",
    },
  },
};

const childVariants = {
  hidden: {
    opacity: 0,
    y: -10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
    },
  },
};

const Navbar = () => {
  const path = usePathname();
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [hovered2, setHovered2] = useState(false);
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  //* Dropdown Start
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false); // New state for About Us dropdown
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false); // Separate state for mobile dropdown

  const aboutDropdownRef = useRef(null); // Ref for the dropdown
  const mobileDropdownRef = useRef(null); // Ref for mobile dropdown

  // Close the dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      // If clicked outside of the dropdown, close it
      if (
        aboutDropdownRef.current &&
        !aboutDropdownRef.current.contains(event.target)
      ) {
        setAboutDropdownOpen(false);
      }

      if (
        mobileDropdownRef.current &&
        !mobileDropdownRef.current.contains(event.target)
      ) {
        setMobileDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Toggle the dropdown
  const handleToggleDropdown = (e) => {
    e.stopPropagation(); // Prevent the click event from reaching the document
    setAboutDropdownOpen((prev) => !prev);
  };

  const [desktopHeight, setDesktopHeight] = useState(0);
  const desktopContentRef = useRef(null);

  useEffect(() => {
    // Calculate the height of the content when it opens or closes
    if (aboutDropdownOpen) {
      setDesktopHeight(desktopContentRef.current.scrollHeight); // Set to the content's height when open
    } else {
      setDesktopHeight(0); // Set to 0 when closed
    }
  }, [aboutDropdownOpen]);

  const [height, setHeight] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    // Calculate the height of the content when it opens or closes
    if (mobileDropdownOpen) {
      setHeight(contentRef.current.scrollHeight); // Set to the content's height when open
    } else {
      setHeight(0); // Set to 0 when closed
    }
  }, [mobileDropdownOpen]);

  //* Dropdown end
  const handleToggleMobileDropdown = (e) => {
    e.stopPropagation();
    setMobileDropdownOpen((prev) => !prev);
  };

  //* Dropdown End
  const { scrollY } = useScroll();

  // const [hidden, setHidden] = useState(false);

  // useMotionValueEvent(scrollY, "change", (latest) => {
  //   const previous = scrollY.getPrevious();
  //   if (latest > previous && latest > 150) {
  //     setHidden(true);
  //   } else {
  //     setHidden(false);
  //   }
  // });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleMobileMenuClick = () => {
    setMobileMenuVisible(!mobileMenuVisible);
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  const handleMouseEnter2 = () => {
    setHovered2(true);
  };

  const handleMouseLeave2 = () => {
    setHovered2(false);
  };

  const select = (index) => {
    setSelected(index);
    setMobileMenuVisible(false);
  };

  const dropdownMenu = [
    {
      name: "Home Care",
      link: "/services/home-care",
    },

    {
      name: "Live In Care",
      link: "/services/live-in-care",
    },
    {
      name: "Complex Care",
      link: "/services/complex-care",
    },
  ];
  const menu = [
    {
      name: "Home",
      link: "/",
    },

    {
      name: "About us",
      link: "/about-us",
    },
    {
      name: "Services",
      link: "/services",
    },
    {
      name: "Testimonial",
      link: "/testimonial",
    },
    {
      name: "Blog",
      link: "/blogs",
    },
  ];

  return (
    <motion.div className="z-50 bg-white shadow ">
      <Container>
        <div className="flex items-center justify-between py-2  ">
          <div className="flex justify-between w-full items-center">
            <Link href="/">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                <Image
                  src={AllImages.logo}
                  alt="logo"
                  className="w-auto h-12"
                />
              </motion.div>
            </Link>
            {/* Dasktop Version  */}
            <div className="flex w-[80%] xl:w-[70%] justify-between items-center">
              <motion.div
                variants={containerVariants}
                initial={"hidden"}
                animate={"visible"}
                className="ml-8 hidden lg:flex lg:justify-center space-x-4 "
              >
                {menu.map((item, index) =>
                  item.link === "/services" ? (
                    <motion.div key={index} className="" ref={aboutDropdownRef}>
                      <motion.button
                        variants={childVariants}
                        whileHover={{
                          scale: 1.1,
                          originZ: 0,
                          transition: {
                            type: "spring",
                            stiffness: 200,
                          },
                        }}
                        className={`flex flex-col items-center px-2 py-0 gap-0 cursor-pointer capitalize border-none font-medium xl:text-lg  shadow-none ${
                          item.link === path
                            ? "text-base-color rounded-none scale-105"
                            : "text-base-color "
                        }`}
                        style={{
                          backgroundColor: "transparent",
                          color: path === item.link ? "#ffe6b9" : "white",
                        }}
                        onClick={(e) => {
                          handleToggleDropdown(e);
                          select(index);
                        }}
                      >
                        <p className="flex items-center gap-1">
                          {item.name}{" "}
                          {aboutDropdownOpen ? (
                            <IoIosArrowUp />
                          ) : (
                            <IoIosArrowDown />
                          )}
                        </p>
                        {"/services/home-care" === path ||
                        "/services/live-in-care" === path ||
                        "/services/complex-care" === path ? (
                          <p className="h-[2px] w-3 rounded-full bg-secondary-color"></p>
                        ) : (
                          <p className="h-[2px] w-3 rounded-full bg-transparent"></p>
                        )}
                      </motion.button>

                      <div
                        ref={desktopContentRef}
                        style={{
                          height: `${desktopHeight}px`, // Dynamic height
                          overflow: "hidden",
                          transition: "height 0.5s ease", // Smooth transition effect for height
                        }}
                        className="absolute left-0 mt-4 w-full bg-primary-color z-50 shadow"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <Container>
                          <div className=" w-[70%] mx-auto grid grid-cols-3 gap-10 py-10">
                            {dropdownMenu.map((item, index) => (
                              <div key={index}>
                                <Link
                                  href={item.link}
                                  onClick={() =>
                                    setAboutDropdownOpen((prev) => !prev)
                                  }
                                >
                                  <div>
                                    <Image
                                      src={ourOfferingData[index].images}
                                      alt="dot"
                                      className=" w-full h-40 object-cover rounded"
                                    />
                                  </div>
                                  <motion.button
                                    className={` py-2 gap-0 cursor-pointer capitalize font-medium text-xl xl:text-2xl ${
                                      item.link === path
                                        ? "text-secondary-color rounded-none "
                                        : "text-base-color "
                                    }`}
                                    onClick={() => select(index)}
                                  >
                                    <p className="underline">{item.name}</p>
                                  </motion.button>
                                  <p className="text-slate-500">
                                    {ourOfferingData[index]?.description?.slice(
                                      0,
                                      50
                                    )}
                                  </p>
                                </Link>
                              </div>
                            ))}
                          </div>
                        </Container>
                      </div>
                    </motion.div>
                  ) : (
                    <Link href={item.link} key={index}>
                      <motion.button
                        variants={childVariants}
                        whileHover={{
                          scale: 1.1,
                          originZ: 0,
                          transition: {
                            type: "spring",
                            stiffness: 200,
                          },
                        }}
                        className={`flex flex-col items-center px-2 py-0 gap-0 cursor-pointer capitalize border-none font-medium xl:text-lg  shadow-none ${
                          item.link === path
                            ? "text-base-color rounded-none scale-105"
                            : "text-base-color "
                        }`}
                        style={{
                          backgroundColor: "transparent",
                          color: path === item.link ? "#ffe6b9" : "white",
                        }}
                        onClick={() => select(index)}
                      >
                        <p className="">{item.name}</p>
                        {item.link === path ? (
                          <p className="h-[2px] w-3 rounded-full bg-secondary-color"></p>
                        ) : (
                          <p className="h-[2px] w-3 rounded-full bg-transparent"></p>
                        )}
                      </motion.button>
                    </Link>
                  )
                )}
              </motion.div>
              <div className="lg:flex items-center hidden">
                <Link href="/contact-us">
                  <motion.button
                    initial={{ opacity: 0, x: 50, scale: 1 }}
                    animate={{ opacity: 1, x: 0, scale: 1.05 }}
                    transition={{
                      duration: 1,
                      delay: 0.3,
                      scale: {
                        duration: 1,
                        repeat: Infinity,
                        repeatType: "reverse",
                      },
                    }}
                    className="py-2 px-6  bg-[#050A30] text-white border-none text-site-color font-semibold rounded-lg"
                  >
                    Contact us
                  </motion.button>
                </Link>
              </div>
            </div>
            {/* mobile menu */}
            <nav
              className={`w-full flex justify-center items-center flex-col text-center lg:hidden absolute left-0 lg:bg-none bg-white text-black transition-all duration-1000 lg:-z-50  -z-10 ${
                mobileMenuOpen ? "top-[55px]" : "-top-[600px] -z-10"
              } lg:border-none border-b-2 border-secondary-color`}
            >
              <div className="block lg:hidden lg:text-sm xl:text-base w-full">
                <div className="flex flex-col gap-5 py-5">
                  {menu.map((item, index) =>
                    item.link === "/services" ? (
                      <div
                        key={index}
                        ref={mobileDropdownRef}
                        className=" flex flex-col gap-2"
                      >
                        <motion.button
                          variants={childVariants}
                          whileHover={{
                            scale: 1.1,
                            originZ: 0,
                            transition: {
                              type: "spring",
                              stiffness: 200,
                            },
                          }}
                          className={`flex pl-5 mx-auto text-center flex-col items-center px-2 py-0 gap-0 cursor-pointer capitalize border-none font-semibold xl:text-lg  shadow-none ${
                            item.link === path
                              ? "text-base-color rounded-none scale-105"
                              : "text-base-color "
                          }`}
                          style={{
                            backgroundColor: "transparent",
                            color: path === item.link ? "#ffe6b9" : "white",
                          }}
                          onClick={(e) => {
                            handleToggleMobileDropdown(e);
                          }}
                        >
                          <p className="flex items-center gap-1">
                            {item.name}{" "}
                            {aboutDropdownOpen ? (
                              <IoIosArrowUp />
                            ) : (
                              <IoIosArrowDown />
                            )}
                          </p>
                          {item.link === path ? (
                            <p className="h-[2px] w-3 rounded-full bg-secondary-color"></p>
                          ) : (
                            <p className="h-[2px] w-3 rounded-full bg-transparent"></p>
                          )}
                        </motion.button>

                        <div
                          ref={contentRef}
                          style={{
                            height: `${height}px`, // Dynamic height
                            overflow: "hidden",
                            transition: "height 0.5s ease", // Smooth transition effect for height
                          }}
                          className={`flex flex-col gap-3   ${
                            mobileDropdownOpen ? "bg-slate-50 " : "bg-slate-50 "
                          }`}
                        >
                          <div className="flex flex-col gap-3 p-5">
                            {dropdownMenu.map((item, index) => (
                              <Link key={index} href={item.link}>
                                <motion.button
                                  className={`flex w-full flex-col items-center px-2 py-0 gap-0 cursor-pointer capitalize border-none font-medium xl:text-lg  shadow-none ${
                                    item.link === path
                                      ? "text-secondary-color rounded-none scale-105"
                                      : "text-base-color "
                                  }`}
                                  style={{
                                    backgroundColor: "transparent",
                                    color:
                                      path === item.link ? "#ffe6b9" : "white",
                                  }}
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  <p className="text-center w-full">
                                    {item.name}
                                  </p>
                                </motion.button>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Link href={item.link} key={index}>
                        <motion.button
                          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                          variants={childVariants}
                          whileHover={{
                            scale: 1.1,
                            originZ: 0,
                            transition: {
                              type: "spring",
                              stiffness: 200,
                            },
                          }}
                          className={`flex mx-auto text-center flex-col items-center px-2 py-0 gap-0 cursor-pointer capitalize border-none font-medium xl:text-lg  shadow-none ${
                            item.link === path
                              ? "text-base-color rounded-none scale-105"
                              : "text-base-color "
                          }`}
                          style={{
                            backgroundColor: "transparent",
                            color: path === item.link ? "#ffe6b9" : "white",
                          }}
                        >
                          <p className="">{item.name}</p>
                          {item.link === path ? (
                            <p className="h-[2px] w-3 rounded-full bg-secondary-color"></p>
                          ) : (
                            <p className="h-[2px] w-3 rounded-full bg-transparent"></p>
                          )}
                        </motion.button>
                      </Link>
                    )
                  )}
                  <Link href="/contact-us">
                    <motion.button
                      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                      variants={childVariants}
                      whileHover={{
                        scale: 1.1,
                        originZ: 0,
                        transition: {
                          type: "spring",
                          stiffness: 200,
                        },
                      }}
                      className={`flex mx-auto text-center flex-col items-center px-2 py-0 gap-0 cursor-pointer capitalize border-none font-medium xl:text-lg  shadow-none ${
                        "/contact-us" === path
                          ? "text-base-color rounded-none scale-105"
                          : "text-base-color "
                      }`}
                      style={{
                        backgroundColor: "transparent",
                        color: path === "/contact-us" ? "#ffe6b9" : "white",
                      }}
                    >
                      <p className="">Contact Us</p>
                      {"/contact-us" === path ? (
                        <p className="h-[2px] w-3 rounded-full bg-secondary-color"></p>
                      ) : (
                        <p className="h-[2px] w-3 rounded-full bg-transparent"></p>
                      )}
                    </motion.button>
                  </Link>
                </div>
              </div>
            </nav>
            {/* Icons */}
            <div className="block lg:hidden">
              {mobileMenuOpen ? (
                <div onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                  <FaTimes className="size-5 hover:cursor-pointer" />
                </div>
              ) : (
                <div onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                  <FaBars className="size-5 hover:cursor-pointer" />
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </motion.div>
  );
};

export default Navbar;
