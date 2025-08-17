import React from "react";
import icon1 from "../../assets/icon-name.png";
import icon2 from "../../assets/icon-location.png";
import icon3 from "../../assets/icon-phone.png";
import icon4 from "../../assets/icon-email.png";
import Header from "../Header/Header";

const Contact = () => {
  return (
    <div className="bg-[#101010]">
      <Header></Header>
      <div className="container mx-auto">
        <div className="flex flex-col items-center">
          <h2 className=" text-[#f5f5f5] font-raleway  text-[45px]">
            Contact
            <span className="text-[#c70039] font-raleway"> Me</span>
          </h2>
          <p className="text-[#f5f5f5] text-[20px] font-raleway">
            {""} <span className="text-[#c70039] font-raleway">Get </span>In
            Touch.
          </p>
        </div>
        <div className="flex justify-between gap-44">
          <div className="w-1/2">
            <div className="flex justify-center mt-16">
              <h2 className="text-[24px] font-poppins text-[#f5f5f5] font-medium">
                Message Me
              </h2>
            </div>
            <div className="flex justify-center mt-10">
              <div className="">
                <input
                  className="py-3 bg-[#050505] w-[596px] pl-5 rounded-lg font-semibold font-poppins text-[#f5f5f5]"
                  type="text"
                  placeholder="Name"
                />
                <br />
                <input
                  className="py-3 bg-[#050505] w-[596px] pl-5 rounded-lg my-8 font-semibold font-poppins text-[#f5f5f5]"
                  type="text"
                  placeholder="Email"
                />
                <br />
                <input
                  className="py-3 bg-[#050505] w-[596px] pl-5 rounded-lg font-semibold font-poppins text-[#f5f5f5]"
                  type="text"
                  placeholder="subject"
                />
                <br />
                <textarea
                  className="py-3 bg-[#050505] w-[596px] pl-5 rounded-lg font-semibold font-poppins text-[#f5f5f5] my-8"
                  name=""
                  id=""
                  cols="30"
                  rows="5"
                  placeholder="message"
                ></textarea>
                <div className="flex justify-center">
                  <button
                    className="bg-[#BB0035] hover:bg-[#c70039] py-2 px-6 font-poppins font-medium text-xl rounded-lg text-[#c8c7c7] hover:text-[#f5f5f5] hover:transition duration-1000"
                    type="submit"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/2">
            <div className="bg-contactBg bg-cover bg-center opacity-65 mb-12 rounded-2xl mt-14">
              <div className="flex justify-center">
                <h2 className="p-8 font-poppins text-[24px] text-[#f5f5f5] font-semibold">
                  Contact Info
                </h2>
              </div>
              <div>
                <div className="flex ml-24 p-3">
                  <img className="" src={icon1} alt="" />
                  <div className="pl-4 font-poppins text-[#f5f5f5] font-semibold">
                    <h2 className="text-[15px]">Name</h2>
                    <p className="text-[14px]">Rubel Shaikh</p>
                  </div>
                </div>
                <div className="flex ml-24 p-3 py-12">
                  <img className="" src={icon2} alt="" />
                  <div className="pl-4 font-poppins text-[#f5f5f5] font-semibold opacity-70">
                    <h2 className="text-[15px]">Location</h2>
                    <p className="text-[14px]">Dhaka, Mirpur</p>
                  </div>
                </div>
                <div className="flex ml-24 p-3">
                  <img className="" src={icon3} alt="" />
                  <div className="pl-4 font-poppins text-[#f5f5f5] font-semibold opacity-70">
                    <h2 className="text-[15px]">Call</h2>
                    <p className="text-[14px]">+8801624818048</p>
                  </div>
                </div>
                <div className="flex ml-24 p-3 py-12 pb-24">
                  <img className="" src={icon4} alt="" />
                  <div className="pl-4 font-poppins text-[#f5f5f5] font-semibold opacity-70">
                    <h2 className="text-[15px]">Email</h2>
                    <p className="text-[14px]">skrubeljob@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#080808] p-5 mt-24">
        <h2 className="text-[18px] font-poppins text-[#f5f5f5] text-center font-medium">
          &copy; Rubel Shaikh
        </h2>
      </div>
    </div>
  );
};

export default Contact;
