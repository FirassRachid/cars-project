import React, { useState } from "react";
import { PiSteeringWheelBold } from "react-icons/pi";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

function Header() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className="bg-zinc-800 fixed w-screen pr-4 py-3 text-slate-100 flex justify-between items-center z-10">
      <div className="flex items-center text-4xl font-bold gap-1">
        <PiSteeringWheelBold className="text-orange-400 text-5xl" />
        <a href="#home">WheelsDeal</a>
      </div>

      <div className="hidden md:block">
        <ul className="list-none flex gap-7 text-xl items-center">
          <li className="hover:text-orange-400 duration-300">
            <a href="#home">Home</a>
          </li>
          <li className="hover:text-orange-400 duration-300">
            <a href="#cars">Our Cars</a>
          </li>
          <li className="hover:text-orange-400 duration-300">
            <a href="#services">Services</a>
          </li>
          <li className="hover:text-orange-400 duration-300">
            <a href="#mission">About</a> Us
          </li>
          <li className="hover:text-orange-400 duration-300 rounded-md border-orange-400 border-2 px-2 py-1 text-base">
            <a href="#">Sign in</a>
          </li>
        </ul>
      </div>

      <button
        className="md:hidden text-4xl"
        onClick={() => setOpenMenu(!openMenu)}
      >
        {openMenu ? <IoClose /> : <GiHamburgerMenu />}
      </button>

      {openMenu && (
        <div className="absolute top-20 right-0 bg-zinc-900 w-full py-6 md:hidden shadow-lg">
          <ul className="flex flex-col gap-6 text-center text-2xl">
            <li className="hover:text-orange-400 duration-300">
              <a href="#home">Home</a>
            </li>
            <li className="hover:text-orange-400 duration-300">
              <a href="#cars">Our Cars</a>
            </li>{" "}
            <li className="hover:text-orange-400 duration-300">
              <a href="#services">Services</a>
            </li>
            <li className="hover:text-orange-400 duration-300">
              <a href="#mission">About Us</a>
            </li> 
            <li className="hover:text-orange-400 duration-300 rounded-md border-orange-400 border-2 px-2 py-1 text-base w-32 mx-auto">
              <a href="#">Sign in</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
