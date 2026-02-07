import React from "react";
import Hero from "./sections/Hero/Hero";
import Services from "./sections/Services/Services";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <Services />
    </div>
  );
};

export default Home;
