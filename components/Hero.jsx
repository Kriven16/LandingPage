import React from "react";

const Hero = () => {
  return (
    <div className=" bg-bg1 flex justify-around py-10 items-center">
      <div>
        <p className="text-6xl font-bold text-text1">Lessons and insights <span className="text-primary"> <br />from 8 years</span> </p>
        <p className="text-[10px] text-text2 py-4" >
          Where to grow your business as a photographer: site or social media?
        </p>
        <button className="bg-primary text-white px-6 py-2 rounded-sm">Register</button>
      </div>
      <img src="./illustration.png" alt="" />
    </div>
  );
};

export default Hero;
