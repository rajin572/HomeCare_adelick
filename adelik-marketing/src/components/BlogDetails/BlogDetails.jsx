"use client";
import React, { use, useEffect, useState } from "react";
import Container from "../ui/Container";
import Image from "next/image";
import { BlogData } from "../../../public/data/BlogData";

const BlogDetails = ({ id }) => {
  const [data, setData] = useState(null);

  const blogs = BlogData;

  useEffect(() => {
    const foundItem = blogs.find((item) => item.id === parseInt(id, 10));

    setData(foundItem);
  }, [blogs, id]);
  return (
    <div className="py-20 mb-10">
      <Container>
        {data ? (
          <div>
            <div>
              {data?.image2 ? (
                <h1 className=""></h1>
              ) : (
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-color text-center mb-10">
                  {data.title}
                </h1>
              )}
            </div>
            <div className="">
              {data?.image2 ? (
                <div className="flex flex-col lg:flex-row">
                  <Image
                    src={data.image}
                    alt="blog_img"
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="w-full md:w-[90%] lg:w-full md:mx-auto max-h-[600px] rounded-lg object-cover"
                  />
                  <Image
                    src={data.image2}
                    alt="blog_img"
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="w-full md:w-[90%] lg:w-full md:mx-auto max-h-[600px] rounded-lg object-cover"
                  />
                </div>
              ) : (
                <Image
                  src={data.image}
                  alt="blog_img"
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="w-full md:w-[90%] lg:w-full md:mx-auto max-h-[600px] rounded-lg object-cover"
                />
              )}
              <div>
                {data?.image2 ? (
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-secondary-color text-start my-10">
                    {data.title}
                  </h1>
                ) : (
                  <h1 className=""></h1>
                )}
              </div>
              <div
                className={
                  data?.image2
                    ? "flex items-center text-base-color text-base my-5"
                    : "flex items-center text-base-color text-xl my-10"
                }
              >
                {/* <GoClock className="mr-2 text-secondary-color size-5" /> */}
                <span>{data?.description}</span>
              </div>
              <div>{data.details}</div>
            </div>
          </div>
        ) : null}
      </Container>
    </div>
  );
};

export default BlogDetails;
