import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { SiMinutemailer } from "react-icons/si";
import { BsFillTelephoneFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import { ReactTyped } from "react-typed";

const Home = () => {
  return (
    <div className="bg-[#0f172a]">
      <div className="container mx-auto">
        <div className="flex">
          <div className="w-1/4 flex items-center">
            <div className="flex flex-col gap-4">
              <a className="" href="https://www.facebook.com/">
                <FaFacebook className="text-[#a2a2a2] hover:text-[#f5f5f5]  text-3xl transform hover:scale-105 duration-500" />
              </a>
              <a className="" href="https://www.facebook.com/">
                <FaInstagram className="text-[#a2a2a2] hover:text-[#f5f5f5]  text-3xl transform hover:scale-105 duration-500" />
              </a>
              <a className="" href="https://www.facebook.com/">
                <FaLinkedin className="text-[#a2a2a2] hover:text-[#f5f5f5] text-3xl transform hover:scale-105 duration-500" />
              </a>
              <a className="" href="https://github.com/rubel444">
                <FaSquareXTwitter className="text-[#a2a2a2] hover:text-[#f5f5f5] text-3xl transform hover:scale-105 duration-500" />
              </a>
            </div>
          </div>
          <div className="w-1/2">
            <div className="flex flex-col items-center justify-center h-dvh">
              <h1 className="text-[#c70039] text-[65px] font-bold font-poppins">
                Rubel <span className="text-[#f5f5f5]">Shaikh</span>
              </h1>
              <div>
                <h1 className="text-[#B4B4B4] text-[30px]">
                  I'm a{" "}
                  <ReactTyped
                    className="text-[#c70039] text-[30px]"
                    strings={["Designer.", "Developer.", "Freelancer."]}
                    typeSpeed={100}
                    loop
                    backSpeed={50}
                    cursorChar=""
                    showCursor={true}
                  />
                  {" I"}
                </h1>
              </div>
            </div>
          </div>
          <div className="w-1/4 flex items-center justify-end">
            <div className="flex flex-col gap-8">
              <span>
                <Link to="https://www.facebook.com">
                  {" "}
                  <SiMinutemailer className="text-[#a2a2a2] hover:text-[#f5f5f5]  text-4xl transform hover:scale-105 duration-500" />
                </Link>
              </span>
              <span>
                <Link to="https://www.facebook.com">
                  {" "}
                  <BsFillTelephoneFill className="text-[#a2a2a2] hover:text-[#f5f5f5]  text-4xl transform hover:scale-105 duration-500 rotate-90" />
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
