/* eslint-disable react/no-unescaped-entities */
"use client";
import Container from "../ui/Container";
import { Form, Input, Radio, Typography } from "antd";
import { buttonVariants } from "@/lib/variants";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiPhoneCall } from "react-icons/fi";
import AnimatedUnderline from "../ui/AnimatedUnderline";
import Revel from "../ui/Animation/Revel";
import { usePathname } from "next/navigation";
import { CgMail } from "react-icons/cg";
import { toast } from "sonner";
import { enquiryAction } from "@/app/actions/enquiryAction";

const Enquiry = ({ service = "" }) => {
  const path = usePathname();
  const ref = useRef(null);
  const isInView = useInView(ref);
  const [form] = Form.useForm();
  const [selectValue, setSelectValue] = useState(null);

  const onFinish = async (values) => {
    const toastId = toast.loading("Wait a moment...");
    const formData = { ...values, service };
    try {
      const data = await enquiryAction(formData);

      if (data.success) {
        toast.success(data?.message, {
          id: toastId,
          duration: 2000,
        });
        form.resetFields();
        setSelectValue(null);
      }
    } catch (error) {
      toast.error(data?.error, {
        id: toastId,
        duration: 2000,
      });
    }
  };
  return (
    <motion.div id="enquiry" ref={ref} className="py-20 overflow-hidden">
      <div>
        <div className="mb-16">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[45px] font-semibold text-base-color mb-2 text-center">
            Enquire Now
          </h1>
          <AnimatedUnderline className="mx-auto" />
        </div>
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-3 items-start">
          <motion.div
            initial={{ x: -200, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: -200, opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full h-full flex mt-10 mb-10 lg:mb-0 "
          >
            <div>
              <Revel className="py-1 " delay={0}>
                {/* <h1 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl text-base-color mb-5">
                  Enquire Now
                </h1> */}
              </Revel>
              <Revel className="py-1 " delay={0}>
                <p className="text-base sm:text-lg lg:text-xl	text-base-color">
                  Whatever your situation, Adelik Healthcare can provide quality
                  care to enable your loved one to stay where they belong: at
                  home. Share your details here and one of our friendly advisors
                  will reach out to answer your questions.
                </p>
              </Revel>
              <Revel className="py-1 " delay={0}>
                <p className="text-base sm:text-lg lg:text-xl	text-base-color mt-10">
                  Wondering what care options you have? We're here to help.
                </p>
              </Revel>
              <div className="flex items-center gap-3 mt-5">
                <FiPhoneCall className="text-secondary-color text-lg  sm:text-xl lg:text-3xl" />
                <p className="text-base-color sm:text-lg lg:text-xl">
                  01730 859 583
                </p>
              </div>
              <div className="flex items-center gap-3 mt-5">
                <CgMail className="text-secondary-color text-lg  sm:text-xl lg:text-3xl" />
                <p className="text-base-color sm:text-lg lg:text-xl">
                  info@adelikhealthcare.co.uk
                </p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ x: 200, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: 200, opacity: 0 }}
            transition={{ duration: 1 }}
            className=""
          >
            <Form
              form={form}
              layout="vertical"
              className=""
              onFinish={onFinish}
            >
              {/* Full Name Input */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Full Name
                </Typography.Title>
                <Form.Item
                  name="name"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Full Name is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your full name"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                  />
                </Form.Item>
              </div>
              {/* Email Input */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Email
                </Typography.Title>
                <Form.Item
                  name="email"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Email is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your email"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                  />
                </Form.Item>
              </div>
              {/* Phone Number Input */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Phone Number
                </Typography.Title>
                <Form.Item
                  name="phoneNumber"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Phone Number is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter your Phone Number"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                  />
                </Form.Item>
              </div>
              {/* Are you looking for care for yourself or a loved one? */}
              <div>
                <Typography.Title level={4} style={{ color: "#222222" }}>
                  Are you looking for care for yourself or a loved one?
                </Typography.Title>
                <Form.Item
                  name="careFor"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Care is Required",
                    },
                  ]}
                >
                  <Radio.Group onChange={(e) => setSelectValue(e.target.value)}>
                    <Radio value="mySelf">Yourself</Radio>
                    <Radio value="lovedOne">Loved One</Radio>
                  </Radio.Group>
                </Form.Item>
              </div>
              {/* Phone Number Input */}
              <div>
                <Typography.Title level={5} style={{ color: "#222222" }}>
                  Your Enquiry
                </Typography.Title>
                <Form.Item
                  name="whatAreYourCareNeeds"
                  className="text-base-color"
                  rules={[
                    {
                      required: true,
                      message: "Your Enquiry is Required",
                    },
                  ]}
                >
                  <Input
                    placeholder="What are your care needs?"
                    className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                  />
                </Form.Item>
              </div>{" "}
              {selectValue === "lovedOne" ? (
                <div>
                  <Typography.Title level={5} style={{ color: "#222222" }}>
                    Name of Loved One
                  </Typography.Title>
                  <Form.Item
                    name="nameOfLovedOne"
                    className="text-base-color"
                    rules={[
                      {
                        required: true,
                        message: "Name of Loved One is Required",
                      },
                    ]}
                  >
                    <Input
                      placeholder="Enter your Loved One Name"
                      className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                    />
                  </Form.Item>
                  <Typography.Title level={5} style={{ color: "#222222" }}>
                    A little information about your loved one and their care
                    needs
                  </Typography.Title>
                  <Form.Item
                    name="lovedOneInfo"
                    className="text-base-color"
                    rules={[
                      {
                        required: true,
                        message: "Loved One Information is Required",
                      },
                    ]}
                  >
                    <Input.TextArea
                      rows={5}
                      placeholder="Enter your loved one information"
                      className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                    />
                  </Form.Item>
                  <Typography.Title level={5} style={{ color: "#222222" }}>
                    Please enter the postcode of where care is needed*
                  </Typography.Title>
                  <Form.Item
                    name="postcode"
                    className="text-base-color"
                    rules={[
                      {
                        required: true,
                        message: "Postcode is Required",
                      },
                    ]}
                  >
                    <Input
                      placeholder="Enter your postcode"
                      className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                    />
                  </Form.Item>
                </div>
              ) : selectValue === "mySelf" ? (
                <div>
                  <Typography.Title level={5} style={{ color: "#222222" }}>
                    A little information about you and your care needs
                  </Typography.Title>
                  <Form.Item
                    name="myInfo"
                    className="text-base-color"
                    rules={[
                      {
                        required: true,
                        message: "Your Information is Required",
                      },
                    ]}
                  >
                    <Input.TextArea
                      rows={5}
                      placeholder="Enter your information"
                      className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                    />
                  </Form.Item>
                  <Typography.Title level={5} style={{ color: "#222222" }}>
                    Please enter the postcode of where care is needed*
                  </Typography.Title>
                  <Form.Item
                    name="postcode"
                    className="text-base-color"
                    rules={[
                      {
                        required: true,
                        message: "Postcode is Required",
                      },
                    ]}
                  >
                    <Input
                      placeholder="Enter your postcode"
                      className="py-2 px-3 text-lg bg-[#F7F8F8] border-2 border-[#E6E7E6] text-base-color "
                    />
                  </Form.Item>
                </div>
              ) : null}
              <Form.Item className="lg:col-span-2">
                <motion.button
                  variants={buttonVariants}
                  whileTap="tap"
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 7,
                  }}
                  className="w-full mt-5 py-3 border border-secondary-color hover:border-secondary-color text-xl text-primary-color bg-secondary-color font-semibold rounded-lg"
                  htmltype="submit"
                >
                  Submit
                </motion.button>
              </Form.Item>
            </Form>
          </motion.div>
        </div>
      </Container>
    </motion.div>
  );
};

export default Enquiry;
