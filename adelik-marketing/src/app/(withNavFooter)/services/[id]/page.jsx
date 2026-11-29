import ServiceDetails from "@/components/Services/ServiceDetails";
import React from "react";

const page = ({ params }) => {
  const id = params.id;
  return (
    <div>
      <ServiceDetails id={id} />
    </div>
  );
};

export default page;
