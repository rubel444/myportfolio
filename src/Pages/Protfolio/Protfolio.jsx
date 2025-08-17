import React from "react";
import protfolio1 from "../../assets/portfolio-first.jpg";
import protfolio2 from "../../assets/portfolio-second.jpg";
import protfolio3 from "../../assets/portfolio-third.jpg";
import protfolio4 from "../../assets/portfolio-fourth.jpg";
import Header from "../Header/Header";

const Protfolio = () => {
  return (
    <div className="bg-[#101010]">
      <Header></Header>
      <div className="container mx-auto">
        <div className="flex flex-col items-center">
          <h2 className=" text-[#f5f5ee] font-raleway  text-[45px]">
            <span className="text-[#c70039] font-raleway">My </span>Protfolio
          </h2>
          <p className="text-[#a2a2a2] text-[20px] font-raleway">
            Some Of My {""}{" "}
            <span className="text-[#c70039] font-raleway">Works</span>
          </p>
        </div>
        <div className="">
          <div className="flex">
            <div className="w-1/2">
              <div className="mt-20">
                <img className="h-[500px] w-full" src={protfolio1} alt="" />
              </div>
            </div>
            <div className="w-1/2">
              <div className="relative">
                <div className="">
                  <div className="absolute top-[267px] left-[-40px] bg-[#080808]">
                    <h2 className="text-[#c70039] text-[35px] font-poppins font-medium p-5">
                      App Idea
                    </h2>
                    <p className="text-[#f5f5f5] text-[16px] font-poppins p-5">
                      Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                      Corrupti ducimus consequatur nesciunt sit! Cumque incidunt
                      placeat enim, praesentium nisi quod assumenda, fugiat,
                      voluptas atque eligendi excepturi! Obcaecati corrupti
                      rerum modi.
                    </p>
                    <div className="flex justify-center">
                      <button className="py-[10px] px-5 border border-[#c70039] hover:bg-[#c70039] hover:text-[#f5f5f5] hover:font-medium text-[#c70039] hover:duration-1000 m-5">
                        View Project
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <div className="flex">
            <div className="w-1/2">
              <div className="mt-20">
                <img className="h-[500px] w-full" src={protfolio2} alt="" />
              </div>
            </div>
            <div className="w-1/2">
              <div className="relative">
                <div className="">
                  <div className="absolute top-[267px] left-[-40px] bg-[#080808]">
                    <h2 className="text-[#c70039] text-[35px] font-poppins font-medium p-5">
                      Web Designing
                    </h2>
                    <p className="text-[#f5f5f5] text-[16px] font-poppins p-5">
                      Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                      Corrupti ducimus consequatur nesciunt sit! Cumque incidunt
                      placeat enim, praesentium nisi quod assumenda, fugiat,
                      voluptas atque eligendi excepturi! Obcaecati corrupti
                      rerum modi.
                    </p>
                    <div className="flex justify-center">
                      <button className="py-[10px] px-5 border border-[#c70039] hover:bg-[#c70039] hover:text-[#f5f5f5] hover:font-medium text-[#c70039] hover:duration-1000 m-5">
                        View Project
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <div className="flex">
            <div className="w-1/2">
              <div className="mt-20">
                <img className="h-[500px] w-full" src={protfolio3} alt="" />
              </div>
            </div>
            <div className="w-1/2">
              <div className="relative">
                <div className="">
                  <div className="absolute top-[267px] left-[-40px] bg-[#080808]">
                    <h2 className="text-[#c70039] text-[35px] font-poppins font-medium p-5">
                      Web Designing
                    </h2>
                    <p className="text-[#f5f5f5] text-[16px] font-poppins p-5">
                      Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                      Corrupti ducimus consequatur nesciunt sit! Cumque incidunt
                      placeat enim, praesentium nisi quod assumenda, fugiat,
                      voluptas atque eligendi excepturi! Obcaecati corrupti
                      rerum modi.
                    </p>
                    <div className="flex justify-center">
                      <button className="py-[10px] px-5 border border-[#c70039] hover:bg-[#c70039] hover:text-[#f5f5f5] hover:font-medium text-[#c70039] hover:duration-1000 m-5">
                        View Project
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <div className="flex">
            <div className="w-1/2">
              <div className="mt-20">
                <img className="h-[500px] w-full" src={protfolio4} alt="" />
              </div>
            </div>
            <div className="w-1/2">
              <div className="relative">
                <div className="">
                  <div className="absolute top-[267px] left-[-40px] bg-[#080808]">
                    <h2 className="text-[#c70039] text-[35px] font-poppins font-medium p-5">
                      Web Designing
                    </h2>
                    <p className="text-[#f5f5f5] text-[16px] font-poppins p-5">
                      Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                      Corrupti ducimus consequatur nesciunt sit! Cumque incidunt
                      placeat enim, praesentium nisi quod assumenda, fugiat,
                      voluptas atque eligendi excepturi! Obcaecati corrupti
                      rerum modi.
                    </p>
                    <div className="flex justify-center">
                      <button className="py-[10px] px-5 border border-[#c70039] hover:bg-[#c70039] hover:text-[#f5f5f5] hover:font-medium text-[#c70039] hover:duration-1000 m-5">
                        View Project
                      </button>
                    </div>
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

export default Protfolio;
