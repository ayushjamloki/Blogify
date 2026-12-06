import React from "react";
import { NavLink } from "react-router-dom";
import images from "../assets/asset";

function Navbar() {
  return (
    <div className="bg-green-300 flex flex-row justify-between w-full  ">
      <div className="h-20 w-20 relative left-3 top-2">
        <img src={images.logo} alt="" />
      </div>
      <div className="gap-7 text-2xl flex flex-row relative top-3 right-10">
        <NavLink>Home</NavLink>
        <NavLink>Explore</NavLink>
        <NavLink>Categories</NavLink>
        <NavLink>About</NavLink>
      </div>
    </div>
  );
}

export default Navbar;
