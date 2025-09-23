import React from "react";

const Hero = () => {
  return (
    <div className=" bg-bg1 py-16 flex flex-col items-center  md:flex-row md:justify-around   md:items-center md:py-24  ">
      <div className="flex flex-col items-center mb-10 md:flex-none md:items-start mb:0">
        <p className="lg:text-6xl text-center md:text-left text-4xl font-bold text-text1">Lessons and insights <span className="text-primary"> <br />from 8 years</span> </p>
        <p className="text-[10px] text-text2 py-4 text-center sm:text-left" >
          Where to grow your business as a photographer: site or social media?
        </p>
        <button className="bg-primary text-white px-6 py-2 rounded-sm">Register</button>
      </div>
      <img className="w-60  lg:w-[391px] lg:h-[407px]" src="./illustration.png"  alt="" />
    </div>
  );
};

export default Hero;
