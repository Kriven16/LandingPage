import React from "react";

const Nav = () => {
  return ( 
    <nav className="bg-bg1 py-6 lg:flex lg:items-center lg:justify-around flex  items-center justify-around   ">
      <div>
        <img src="./logo.png" alt="" />
      </div>
      <ul className="lg:flex lg:gap-12    hidden ">
        <li >
          <a href="">Home</a>
        </li>
        <li>
          <a href="">Service</a>
        </li>
        <li>
          <a href="">Features</a>
        </li>
        <li>
          <a href="">Testimonials</a>
        </li>
      </ul>
      <div className=" text-lg flex gap-6 items-center">
        <a className="text-primary" href="">Login</a>
        <a className="bg-primary text-white px-6 py-2 rounded-md" href="">Sign Up</a>
      </div>
    </nav>
  );
};

export default Nav;
