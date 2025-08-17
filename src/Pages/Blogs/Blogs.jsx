import React from "react";
import post1 from "../../assets/post-one.jpg";
import Header from "../Header/Header";
// import post2 from "../../src/assets/post-two.jpg";
// import post3 from "../../src/assets/post-three.jpg";
// import post4 from "../../src/assets/post-four.jpg";
// import post5 from "../../src/assets/post-five.jpg";
// import post6 from "../../src/assets/post-six.jpg";

const Blogs = () => {
  return (
    <div className="bg-[#101010]">
      <Header></Header>
      <div className="container mx-auto mt-16">
        <div className="flex flex-col items-center">
          <h2 className=" text-[#f5f5ee] font-raleway  text-[45px]">Blogs</h2>
          <p className="text-[#a2a2a2] text-[20px] font-raleway">
            My Latest {""}{" "}
            <span className="text-[#c70039] font-raleway">blog posts.</span>
          </p>
        </div>
        <div>
          <div className="w-1/3">
            <div className="">
              <div className="relative pt-24">
                <img className="rounded-lg" src={post1} alt="" />
                <div className="absolute bottom-0 left-0 w-full">
                  <p className="text-[18px] bg-[#c70039] text-[#f5f5f5] font-poppins py-1 w-36 text-center font-medium">
                    8 June,2024
                  </p>
                  <h2 className="bg-[#050505] p-5 font-poppins text-[28px] text-[#f5f5f5] text-center font-semibold">
                    Harleys In Hawaai
                  </h2>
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

export default Blogs;
