import React from "react";
import heroimage from "../../../assets/hero.png"; // Uploaded hero image

const Banner = () => {
  return (
    <div className="bg-base-100 flex flex-col items-center justify-center px-6 lg:px-14 py-10 text-center">
      
      {/* Hero Heading */}
      <div>
        <div className="text-3xl lg:text-6xl font-bold leading-tight">
          <h1>We Build </h1>
          <h1><span className="text-purple-600">Productive</span> Apps</h1>
        </div>
        <p className="text-gray-600 mt-4">
          At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.
        </p>
        <p className="text-gray-600 mt-0">
          Our goal is to turn your ideas into digital experiences that truly make an impact.
        </p>
      </div>

      {/* App Store Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary shadow-none flex items-center gap-2 bg-white text-gray-800"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Play_Arrow_logo.svg"
            alt="Google Play"
            className="h-6"
          />
          Google Play
        </a>

        <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary shadow-none flex items-center gap-2 bg-white text-gray-800"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/67/App_Store_%28iOS%29.svg"
            alt="App Store"
            className="h-6"
          />
          App Store
        </a>
      </div>   
      <div className="flex justify-center mt-8 w-full">
        <img
          src={heroimage}
          alt="Hero"
          className="w-full max-w-md lg:max-w-lg object-contain drop-shadow-2xl"
        />
      </div>
      <div className="w-screen bg-gradient-to-r from-purple-700 to-indigo-700 text-white mt-0 py-12 px-6 lg:px-95">
        <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-center">
          Trusted By Millions, Built For You
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 text-center">
          <div>
            <p className="uppercase text-sm tracking-wide mt-0">Total Downloads</p>
            <p className="text-3xl lg:text-5xl font-extrabold mt-2">29.6M+</p>      
            <p className="text-sm opacity-80 mt-2">21% More Than Last Month</p>
          </div>

          <div>
            <p className="uppercase text-sm tracking-wide mt-0">Total Reviews</p>
            <p className="text-3xl lg:text-5xl font-extrabold mt-2">906K+</p>
            <p className="text-sm opacity-80 mt-2">46% More Than Last Month</p>
          </div>

          <div>
            <p className="uppercase text-sm tracking-wide mt-0">Active Apps</p>
            <p className="text-3xl lg:text-5xl font-extrabold mt-2">132+</p>
            <p className="text-sm opacity-80 mt-2">31 More Will Launch</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Banner;
