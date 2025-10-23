import React from "react";
import banner from "../assets/banner.png";

import "./style.css";

const Banner = () => {
  return (
    <section className="banner">
      <img src={banner} alt="Shop Banner" className="banner-image" />
      <div className="banner-text">
        <h1>Welcome to MyShop</h1>
        <p>Discover the best deals on your favorite products!</p>
      </div>
    </section>
  );
};

export default Banner;