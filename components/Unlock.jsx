import React from "react";

const Unlock = () => {
  return (
    <section className="flex flex-col items-center px-4  md:flex-row md:items-center md:justify-around  lg:px-36 mt-10  ">
      <img className="" src="./Frame 35.png"  alt="" />
      <div className="md:flex md:flex-col md:items-start flex flex-col items-center   gap-8  ">
        <div className="flex flex-col text-center md:text-left  gap-4">
          <h2 className="text-4xl font-semibold text-heading">
            The unseen of spending three <br /> years at Pixelgrade
          </h2>
          <p className="text-sm  text-para">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
            amet justo ipsum. Sed <br className="lg:flex hidden" /> accumsan quam vitae est varius
            fringilla. Pellentesque placerat vestibulum lorem sed <br className="lg:flex hidden" /> porta.
            Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus
            pretium auctor. Etiam <br className="lg:flex hidden" /> quis massa pulvinar, aliquam quam
            vitae, tempus sem. Donec elementum pulvinar odio.
          </p>
        </div>
        <button className="bg-primary px-6 py-3 text-white">Learn More</button>
      </div>
    </section>
  );
};

export default Unlock;
