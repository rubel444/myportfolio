import React from "react";
import { Link } from "react-router-dom";
import Header from "../Header/Header";

const NavSlider = () => {
  return (
    <div className="bg-[#020202]">
      <Header></Header>
      <div className="container mx-auto">
        <div className="flex">
          <div className="w-1/4"></div>
          <div className="w-1/2">
            <div className="text-[#b4b4b4] flex flex-col justify-center items-center text-[30px] font-poppins h-screen font-semibold uppercase gap-5 overflow-hidden ">
              <Link className="" to="/">
                Home
              </Link>
              <div className="hover:opacity-1 hover:text">
                <Link to="/about">About</Link>
              </div>
              <Link to="/blog">Blog</Link>
              <Link to="/protfolio">Protfolio</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
          <div className="w-1/4"></div>
        </div>
      </div>
    </div>
  );
};

export default NavSlider;
