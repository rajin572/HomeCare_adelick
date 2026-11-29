"use client";
import React from "react";
import Container from "../ui/Container";
import { AllBlogs } from "../../../public/assets/AllImages";
import BlogCard from "../ui/Blog/BlogCard";
import { BlogData } from "../../../public/data/BlogData";
import Revel from "../ui/Animation/Revel";
import AnimatedUnderline from "../ui/AnimatedUnderline";

const Blog = () => {
  return (
    <div className="py-20 w-full">
      <div>
        <Revel delay={0} className="w-full">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-bold text-base-color text-center mb-1">
            Explore Our Blog
          </h1>
          <AnimatedUnderline className="mx-auto " />
        </Revel>
        <p className="xl:w-[70%] lg:w-[80%] sm:w-[90%] mx-auto text-lg sm:text-xl lg:text-2xl text-center text-base-color mt-10">
          Discover stories that highlight our commitment to compassionate care,
          the expertise of our caregivers, and how we prioritise{" "}
          <span className="font-semibold">YOUR WELLBEING</span> in every
          journey. Dive into inspiring client experiences, insightful tips, and
          the positive impact we create together.
        </p>
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 my-20">
          {BlogData.map((item, index) => (
            <BlogCard key={index} item={item} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Blog;
