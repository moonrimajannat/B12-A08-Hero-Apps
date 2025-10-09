import React from "react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#001B33] text-gray-300 py-2 border-t border-blue-500 mt-14">
      <div className="container mx-auto px-14 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-2 mb-2 md:mb-0">
          <img src="/src/assets/logo.png" alt="Hero Logo" className="w-8 h-8" />
          <h1 className="text-white font-semibold text-xs">HERO.IO</h1>
        </div>

        {/* Right Side */}
        <div className=" mt-2">
          <h2 className="text-white text-sm font-medium text-left mb-3">Social Links</h2>
          <div className="flex justify-end space-x-4">
            <a
              href="#"
              className="w-4 h-4 flex items-center justify-center rounded-full bg-white text-black hover:bg-blue-500 hover:text-white transition"
            >
              <FaXTwitter />
            </a>
            <a
              href="#"
              className="w-4 h-4 flex items-center justify-center rounded-full bg-white text-black hover:bg-blue-600 hover:text-white transition"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="w-4 h-4 flex items-center justify-center rounded-full bg-white text-black hover:bg-blue-700 hover:text-white transition"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-600 my-3 w-11/12 mx-auto"></div>

      {/* Bottom Text */}
      <p className="text-center text-sm text-gray-400">
        Copyright © 2025 - All right reserved
      </p>
    </footer>
  );
};

export default Footer;
