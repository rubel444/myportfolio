import React from "react";
import about from "../../assets/about.jpeg";
import codingImg from "../../assets/coding.png";
import socialImg from "../../assets/instagram.png";
import bulbImg from "../../assets/bulb.png";
import Header from "../Header/Header";

const About = () => {
  return (
    <div className="bg-[#101010]">
      <Header></Header>
      <div className="container mx-auto">
        <div className="flex flex-col items-center">
          <h2 className=" text-[#f5f5ee] font-raleway  text-[45px] font-semibold">
            About <span className="text-[#c70039]">Me</span>
          </h2>
          <p className="text-[#a2a2a2] text-[20px] font-raleway">
            Get to know {""} <span className="text-[#c70039]">me.</span>
          </p>
          <div className="flex justify-between pt-28">
            <div className="w-3/5">
              <div className="flex flex-col">
                <h2 className="text-[#f5f5f5] font-poppins text-[45px] font-medium opacity-100">
                  I'm creative {""}
                  <span className="text-[#c70039] font-poppins text-[46px] opacity-100">
                    web developer {""}
                  </span>
                  based in Dhaka, Bangladesh
                </h2>
                <p className="text-[#f5f5f5] font-poppins text-[28px] opacity-80 pt-9 w-[845px]">
                  With 20 years of experience as a professional Web developer, I
                  have acquired the skills and knowledge necessary to make your
                  project a success. I enjoy every step while working.
                </p>
                <button className="text-[30px] text-[#f5f5f5] font-raleway pt-28">
                  Download CV
                </button>
              </div>
            </div>
            <div className="w-2/5 pt-20">
              <img className="rounded-3xl" src={about} alt="" />
            </div>
          </div>
        </div>
        <div className="flex justify-center pt-16">
          <h1 className="text-[45px] text-[#f5f5f5] font-poppins">
            {" "}
            <span className="text-[#c70039]">My</span> Services
          </h1>
        </div>
        <div className="container mx-auto">
          <div className="flex justify-evenly gap-16 my-24">
            <div className="w-1/3 bg-[#191919] h-96 rounded-md">
              <div className="flex flex-col items-center">
                <div className="bg-[#c70039] p-3 rounded-[30%] m-8 hover:bg-[#c70039] transit duration-1000 ">
                  <img src={codingImg} alt="" />
                </div>
                <div className="">
                  <h2 className="text-[32px] p-3 text-[#f5f5f5] font-poppins">
                    Web Designing
                  </h2>
                </div>
                <div>
                  <p className="text-[#f5f5f5] font-poppins text-[18px] text-center p-3">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Nemo, ipsum voluptatum?{" "}
                  </p>
                </div>
              </div>
            </div>
            <div className="w-1/3 bg-[#191919] h-96 rounded-md">
              <div className="flex flex-col items-center">
                <div className="bg-[#c70039] p-3 rounded-[30%] m-8 hover:bg-[#c70039] transit duration-1000 ">
                  <img src={socialImg} alt="" />
                </div>
                <div className="">
                  <h2 className="text-[32px] p-3 text-[#f5f5f5] font-poppins">
                    Social Media
                  </h2>
                </div>
                <div>
                  <p className="text-[#f5f5f5] font-poppins text-[18px] text-center p-3">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Nemo, ipsum voluptatum?{" "}
                  </p>
                </div>
              </div>
            </div>
            <div className="w-1/3 bg-[#191919] h-96 rounded-md">
              <div className="flex flex-col items-center">
                <div className="bg-[#c70039] p-3 rounded-[30%] m-8 hover:bg-[#c70039] transit duration-1000 ">
                  <img src={bulbImg} alt="" />
                </div>
                <div className="">
                  <h2 className="text-[32px] p-3 text-[#f5f5f5] font-poppins">
                    Creative Design
                  </h2>
                </div>
                <div>
                  <p className="text-[#f5f5f5] font-poppins text-[18px] text-center p-3">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Nemo, ipsum voluptatum?{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <h1 className="text-[45px] text-[#c70039] font-poppins">
            {" "}
            <span className="text-[#f5f5f5]">My</span> Skills
          </h1>
        </div>
        <div className="flex mt-16">
          <div className="w-1/2 text-[16px] text-[#f5f5f5] font-poppins pl-6 pb-3 font-semibold">
            <h2>HTML/CSS</h2>
          </div>
          <div className="w-1/2 text-[16px] text-[#f5f5f5] font-poppins pl-16 pb-3 font-semibold">
            <h2>JavaScript</h2>
          </div>
        </div>
        <div className="flex justify-between gap-20">
          <div className="w-1/2 bg-[#191919] rounded-lg p-1"><p className="bg-[#C70039] w-[650px] rounded-lg text-center p-[2px] text-[16px] text-[#f5f5f5] font-poppins">90%</p></div>
          <div className="w-1/2 bg-[#191919] rounded-lg p-1"><p className="bg-[#C70039] w-[550px] rounded-lg text-center p-[2px] text-[16px] text-[#f5f5f5] font-poppins">80%</p></div> 
        </div>
        <div className="flex mt-16">
          <div className="w-1/2 text-[16px] text-[#f5f5f5] font-poppins pl-6 pb-3 font-semibold">
            <h2>React JS</h2>
          </div>
          <div className="w-1/2 text-[16px] text-[#f5f5f5] font-poppins pl-16 pb-3 font-semibold">
            <h2>Node JS</h2>
          </div>
        </div>
        <div className="flex justify-between gap-20">
          <div className="w-1/2 bg-[#191919] rounded-lg p-1"><p className="bg-[#C70039] w-[650px] rounded-lg text-center p-[2px] text-[16px] text-[#f5f5f5] font-poppins">90%</p></div>
          <div className="w-1/2 bg-[#191919] rounded-lg p-1"><p className="bg-[#C70039] w-[550px] rounded-lg text-center p-[2px] text-[16px] text-[#f5f5f5] font-poppins">80%</p></div> 
        </div>
        <div className="flex mt-16">
          <div className="w-1/2 text-[16px] text-[#f5f5f5] font-poppins pl-6 pb-3 font-semibold">
            <h2>Next JS</h2>
          </div>
          <div className="w-1/2 text-[16px] text-[#f5f5f5] font-poppins pl-16 pb-3 font-semibold">
            <h2>TypeScript</h2>
          </div>
        </div>
        <div className="flex justify-between gap-20">
          <div className="w-1/2 bg-[#191919] rounded-lg p-1"><p className="bg-[#C70039] w-[650px] rounded-lg text-center p-[2px] text-[16px] text-[#f5f5f5] font-poppins">90%</p></div>
          <div className="w-1/2 bg-[#191919] rounded-lg p-1"><p className="bg-[#C70039] w-[550px] rounded-lg text-center p-[2px] text-[16px] text-[#f5f5f5] font-poppins">80%</p></div> 
        </div>
      </div>
      <div className="bg-[#080808] p-5 mt-24">
        <h2 className="text-[18px] font-poppins text-[#f5f5f5] text-center font-medium">&copy; Rubel Shaikh</h2>
        </div>
    </div>
  );
};

export default About;
