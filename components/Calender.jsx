import React from "react";

const Calender = () => {
  return (
    <section className="flex flex-col items-center md:flex-row md:items-center md:justify-around px-4 lg:px-12 xl:px-24 2xl:px-36 mt-10 gap-4 md:gap-0 ">
      <img src="/pana.png" alt="" />
      <div className="md:flex md:flex-col md:items-start flex flex-col items-center gap-8">
        <div className="flex flex-col sm:items-center sm:text-center md:items-start md:text-left gap-4">
          <h2 className="text-4xl font-semibold text-heading text-center md:text-left">
            How to design your site footer like <br className="sm:flex hidden xl:flex" /> we did
          </h2>
          <p className="text-sm text-para text-center md:text-left">
            Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
            augue nec tincidunt <br className=" hidden xl:flex" />
            molestie, massa nunc varius arcu, at scelerisque elit erat a magna.
            Donec quis erat at <br className=" hidden xl:flex"/>
            libero ultrices mollis. In hac habitasse platea dictumst. Vivamus
            vehicula leo dui, at <br className=" hidden xl:flex" />
            porta nisi facilisis finibus. In euismod augue vitae nisi ultricies,
            non aliquet urna tincidunt.Integer <br className=" hidden xl:flex"/>
            in nisi eget nulla commodo faucibus efficitur quis massa. Praesent
            felis est, finibus et nisi <br className=" hidden xl:flex" />
            ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id
            gravida.
          </p>
        </div>
        <button className="bg-primary px-6 py-3 text-white">Learn More</button>
      </div>
    </section>
  );
};

export default Calender;
