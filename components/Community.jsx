import React from "react";

const Community = () => {
  return (
    <section className="flex flex-col items-center  gap-4 mt-10 ">
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-4xl text-heading font-semibold text-center ">
          Manage your entire community <br /> in a single system
        </h2>
        <p className="text-base text-para text-text2">
         Who is Nextcent suitable for?

        </p>
      </div>
      <div className="  lg:flex  lg:items-center lg:justify-around  lg:w-full  lg:pr-[144px] lg:pl-[144px]  ">
        <div className=" flex flex-col items-center py-6 px-8 gap-2 shadow-[0_2px_4px_rgba(171,190,209,0.2)]  ">
          <div className="bg-[#E8F5E9] w-13 h-13 rounded-tl-[18px] rounded-tr-[5px] rounded-br-[10px] rounded-bl-[5px] rotate-180 absolute"></div>
          <div className="flex flex-col items-center gap-4">
            <img
              src="./icon.png"
              alt=""
              className="relative bottom-[7px] right-[15px] "
            />

            <h3 className="text-heading text-[28px] font-bold text-center">
              Membership <br />
              Organisations
            </h3>
          </div>
          <p className="text-center text-para ">
            Our membership management <br /> software provides full automation
            of<br /> membership renewals and 
            payments
          </p>
        </div>
        <div className="flex flex-col items-center py-6 px-8 gap-2 shadow-[0_2px_4px_rgba(171,190,209,0.2)]  ">
          <div className="bg-[#E8F5E9] w-13 h-13 rounded-tl-[18px] rounded-tr-[5px] rounded-br-[10px] rounded-bl-[5px] rotate-180 absolute"></div>
          <div className="flex flex-col items-center gap-4">
            <img
              src="./iconTwo.png"
              alt=""
              className="relative bottom-[7px] right-[15px] "
            />

            <h3 className="text-[28px] text-heading font-bold text-center">
              National <br />
              Associations
            </h3>
          </div>
          <p className="text-center text-para ">
            Our membership management <br /> software provides full automation
            of<br /> membership renewals and <br />
            payments
          </p>
        </div>
        <div className="flex flex-col items-center py-6 px-8 gap-2 shadow-[0_2px_4px_rgba(171,190,209,0.2)]">
          <div className="bg-[#E8F5E9] w-13 h-13 rounded-tl-[18px] rounded-tr-[5px] rounded-br-[10px] rounded-bl-[5px] rotate-180 absolute"></div>
          <div className="flex flex-col items-center gap-4">
            <img
              src="./Group 2.png"
              alt=""
              className="relative  bottom-[7px] right-[15px] "
            />

            <h3 className="text-[28px] font-bold text-center text-heading">
              Clubs And <br />
              Groups
            </h3>
          </div>
          <p className="text-center text-para">
            Our membership management <br /> software provides full automation
            of<br /> membership renewals and 
            payments
          </p>
        </div>
     
      </div>
    </section>
  );
};

export default Community;
