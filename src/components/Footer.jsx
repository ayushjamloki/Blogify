import React from "react";
import images from "../assets/asset";

function Footer() {
  return (
    <div className="flex flex-col gap-1 bg-green-100">
      <div className="flex flex-row w-full gap-20">
        <div className="h-20 w-20">
          <img src={images.logo} alt="" />
          <h1>Write, Share, Grow</h1>
        </div>
        <div>
          <h1>Quick Links</h1>
          <h1>Home</h1>
          <h1>Explore</h1>
          <h1>About</h1>
        </div>
        <div>
          <h1>Categories</h1>
          <h1>Technology</h1>
          <h1>LifeStyle</h1>
          <h1>Travel</h1>
        </div>
        <div>
          <h1>Conncet With Us</h1>
          <h1>demo text</h1>
        </div>
      </div>
      <hr className="border-t border-gray-800 my-4" />

      <div>
        <p>c 2026 Panna. All rights are reserved </p>
      </div>
    </div>
  );
}

export default Footer;
