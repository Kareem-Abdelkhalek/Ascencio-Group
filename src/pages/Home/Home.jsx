import React from "react";
import Hero from "./sections/Hero/Hero";
import Services from "./sections/Services/Services";
import Stats from "./sections/Stats/Stats";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <Services />
      <Stats />
    </div>
  );
};

export default Home;
