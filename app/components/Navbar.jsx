"use client";

import { assets } from "@/assets/assets";
import Image from "next/image";
import React, { useRef } from "react";

const Navbar = () => {
  const sideMenuRef = useRef(null);

  const openMenu = () => {
    if (!sideMenuRef.current) return;
    // slide in from right
    sideMenuRef.current.style.right = "0";
  };

  const closeMenu = () => {
    if (!sideMenuRef.current) return;
    // hide off-screen to the right (64 = 16rem)
    sideMenuRef.current.style.right = "-16rem";
  };

  return (
    <>
      {/* Background Color */}
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%]">
        <Image src={assets.header_bg_color} alt="" className="w-full" />
      </div>

      {/* Navbar */}
      <nav className="flex items-center justify-between w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 z-50">
        {/* Logo */}
        <a href="#">
          <Image src={assets.logo} alt="Logo" className="w-28 cursor-pointer mr-14" />
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white shadow-sm bg-opacity-50">
          <li><a className="font-Ovo" href="#top">Home</a></li>
          <li><a className="font-Ovo" href="#about">About me</a></li>
          <li><a className="font-Ovo" href="#services">Services</a></li>
          <li><a className="font-Ovo" href="#contact">Contact me</a></li>
          <li><a className="font-Ovo" href="#work">My Work</a></li>
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          <button aria-label="toggle theme">
            <Image src={assets.moon_icon} alt="" className="w-6" />
          </button>

          <a
            href="#contact"
            className="hidden lg:flex items-center gap-3 px-10 py-2.5 border border-black rounded-full ml-4 font-Ovo transition-colors duration-300 hover:bg-black hover:text-white group"
          >
            Contact
            <Image
              src={assets.arrow_icon}
              alt="Arrow Icon"
              className="w-3 invert-0 group-hover:invert"
            />
          </a>

          {/* Mobile menu button */}
          <button className="block md:hidden ml-3" onClick={openMenu} aria-label="open menu">
            <Image src={assets.menu_black} alt="" className="w-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        <ul
          ref={sideMenuRef}
          className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-[60] h-screen bg-rose-50 transition-all duration-500"
        >
          <button
            className="absolute right-6 top-6 cursor-pointer"
            onClick={closeMenu}
            aria-label="close menu"
          >
            <Image src={assets.close_black} alt="" className="w-5" />
          </button>

          <li><a className="font-Ovo" onClick={closeMenu} href="#top">Home</a></li>
          <li><a className="font-Ovo" onClick={closeMenu} href="#about">About me</a></li>
          <li><a className="font-Ovo" onClick={closeMenu} href="#contact">Contact me</a></li>
          <li><a className="font-Ovo" onClick={closeMenu} href="#work">My Work</a></li>
          <li><a className="font-Ovo" onClick={closeMenu} href="#services">Services</a></li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
