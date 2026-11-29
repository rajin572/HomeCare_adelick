// import Image from "next/image";
// import React from "react";
// import { FaStar } from "react-icons/fa6";

// const TestimonialCard = ({ item }) => {
//   return (
//     <div className="flex flex-col justify-stretch items-center xl:gap-10 bg-transparent overflow-hidden">
//       <div className="flex flex-col items-center md:items-start md:px-5 xl:px-10 py-5 text-center">
//         <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-3xl font-medium mb-1 md:mb-4 tracking-wide">
//           {item.message}
//         </h1>
//         <Image
//           src={item.image}
//           alt="Testimonial"
//           width={0}
//           height={0}
//           sizes="100vw"
//           className=" h-20 w-20 rounded-full object-cover mx-auto mt-5"
//         />
//         <p className="w-full text-lg sm:text-xl lg:text-2xl mt-5  text-center mb-1 ">
//           {item.name}
//         </p>{" "}
//         <p className="  lg:text-lg w-full font-medium text-center mb-3">
//           {item.role}
//         </p>
//         <div className="w-fit mx-auto flex items-center justify-center">
//           <div className="w-fit mx-auto text-center flex gap-2 items-center justify-center">
//             <FaStar className="size-5 text-secondary-color" />
//             <FaStar className="size-5 text-secondary-color" />
//             <FaStar className="size-5 text-secondary-color" />
//             <FaStar className="size-5 text-secondary-color" />
//             <FaStar className="size-5 text-secondary-color" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TestimonialCard;

import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa6";

const TestimonialCard = ({ item }) => {
  return (
    <div className="flex flex-col md:flex-row justify-stretch items-center md:gap-5 xl:gap-10 bg-[#FFF4F3] md:bg-white p-7 md:p-0 ">
      <Image
        src={item.image}
        alt="Testimonial"
        width={0}
        height={0}
        sizes="100vw"
        className=" h-20 w-20 rounded-full md:rounded-none md:w-auto md:h-[400px] md:max-w-[250px] lg:h-[450px] lg:max-w-[300px] object-cover"
      />
      <div className="flex flex-col items-center md:items-start md:px-5 xl:px-10 py-5">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl font-bold mb-1 md:mb-4">
          {item.name}
        </h1>
        <p className="sm:text-lg lg:text-xl mb-1 md:mb-4">{item.role}</p>
        <div className="flex gap-2 items-center">
          <FaStar className="size-5 text-[#050A30]" />
          <FaStar className="size-5 text-[#050A30]" />
          <FaStar className="size-5 text-[#050A30]" />
          <FaStar className="size-5 text-[#050A30]" />
          <FaStar className="size-5 text-[#050A30]" />
        </div>
        <p className="mt-5 md:mt-10 font-medium text-center md:text-start">
          {item.message}
        </p>
      </div>
    </div>
  );
};

export default TestimonialCard;
