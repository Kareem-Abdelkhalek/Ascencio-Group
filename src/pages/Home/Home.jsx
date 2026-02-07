import React from "react";
import Hero from "./sections/Hero/Hero";
import Services from "./sections/Services/Services";
import Stats from "./sections/Stats/Stats";
import Why from "./sections/Why/Why";
import Testimonials from "./sections/Testimonials/Testimonials";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <Services />
      <Stats />
      <Why />
      <Testimonials />
    </div>
  );
};

export default Home;
