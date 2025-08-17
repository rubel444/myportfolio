import { Link } from "react-router-dom";
import logo from "../../assets/logo1.png";
import { useState } from "react";
import NavSlider from "../NavSlider/NavSlider";
import { CgMenuGridO } from "react-icons/cg";

const Header = () => {
  const [navOpen, setNavOpen] = useState(false);

  const navMenu = ()=>{
    setNavOpen(((prev) => !prev))
  }
 
  return (
    <div className="bg-[#000000]">
      <div className="container mx-auto">
        <div className="flex justify-between relative">
          <div className="w-1/2 absolute top-5 left-0">
            <div className="h-16 w-16 relative">
              <div className="absolute inset-0 bg-white opacity-25 rounded-lg shadow-2xl"></div>
              <div className=" transform hover:rotate-45 transition duration-300 h-full">
                <div className="h-full bg-[#d7d7d7] hover:bg-white transform hover:scale-105 duration-500  rounded-lg shadow-2xl">
                  <Link to="/">
                    <img className="w-full h-full" src={logo} alt="" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="w-1/2 flex justify-end absolute top-5 right-0">
            
            <div className="absolute top-3 right-0 hover:scale-105 duration-500 transform hover:rotate-90 transition">
            <Link  to="/menu">
                <CgMenuGridO onClick={navMenu} className="text-[40px] text-[#a2a2a2] hover:text-white" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
