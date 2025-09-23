import React from "react";

const Achievements = () => {
  return (
    <section className=" bg-bg1 flex flex-col items-center  md:flex-row md:items-center md:justify-around md:px-8 lg:px-24 xl:px-36 px-4 py-16  mt-10 gap-8 md:gap-0  ">
      <div className="">
        <h2 className="text-4xl font-semibold text-heading text-center sm:text-left ">
          Helping a local <br />
          <span className="text-primary">business reinvent itself</span>
        </h2>
        <p className="text-base text-para font-normal text-center sm:text-left">
          We reached here with our hard work and dedication
        </p>
      </div>
      <div className="flex flex-col gap-10   ">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-4">
            <img src="./heads.png" alt="" className="w-12 h-12" />
            <div>
              <h3 className="text-[28px] text-heading font-bold ">2,245,321</h3>
              <p className="text-base">Members</p>
            </div>
          </div>

          <div className="flex items-center gap-4 ">
            <img src="./Group 2.png" className="w-12 h-12" alt="" />
            <div>
              <h3 className="text-[28px] text-heading font-bold ">2,245,321</h3>
              <p className="text-base">Members</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row  gap-4 ">
          <div className="flex   items-center gap-4">
            <img src="./finger.png" className="w-12 h-12" alt=""  />
            <div>
              <h3 className="text-[28px] text-heading font-bold ">2,245,321</h3>
              <p className="text-base">Members</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <img src="./card.png" alt="" className="w-12 h-12" />
            <div>
              <h3 className="text-[28px] text-heading font-bold ">2,245,321</h3>
              <p className="text-base">Members</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
