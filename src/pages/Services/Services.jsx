import React from "react";
import ServicesHero from "./sections/ServicesHero/ServicesHero";
import ServicesDetailed from "./sections/ServicesDetailed/ServicesDetailed";
// import ServicesCTA from "./sections/ServicesCTA/ServicesCTA";
import "./Services.css";

const Services = () => {
  return (
    <div className="services-page">
      <ServicesHero />
      <ServicesDetailed />
      {/* <ServicesCTA /> */}
    </div>
  );
};

export default Services;
