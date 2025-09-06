import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Header = () => {
  return (
    <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4">

      <div className="flex justify-center">
        <Image
          src={assets.profile_imag}
          alt="Profile"
          className="rounded-full w-32 sm:w-40 md:w-48 shadow-lg"
        />
      </div>

      {/* Intro Heading */}
      <h3 className="flex justify-center items-center gap-2 text-xl md:text-2xl mt-5 mb-3 font-Ovo">
        Hii! I'm Deepa
        <Image src={assets.hand_icon} alt="Hand Icon" className="w-6" />
      </h3>

      {/* Main Heading */}
      <h1 className="text-3xl sm:text-5xl lg:text-[66px] font-Ovo font-bold leading-tight">
        A Passionate Web Developer
      </h1>

      {/* Short Description */}
      <p className="max-w-2xl mx-auto mt-4 text-gray-700 font-Ovo">
        A web developer builds and maintains websites, creating responsive,
        user-friendly, and dynamic designs using modern technologies to enhance
        online experiences.
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6">
        {/* Contact Button */}
        <a
          href="#contact"
          className="bg-black text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-gray-800 transition duration-300"
        >
          Contact Me
          <Image
            src={assets.right_arrow_white}
            alt="Arrow"
            className="w-4"
          />
        </a>

        {/* Resume Download Button */}
        <a
          href="/sample-resume.pdf"
          download
          className="px-8 py-3 border rounded-full border-gray-500 flex items-center gap-2 hover:bg-gray-100 transition duration-300"
        >
          My Resume
          <Image
            src={assets.download_icon}
            alt="Download Icon"
            className="w-4"
          />
        </a>
      </div>
    </div>
  );
};

export default Header;
