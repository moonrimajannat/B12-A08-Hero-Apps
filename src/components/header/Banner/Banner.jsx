import React from "react";
import heroimage from "../../../assets/hero.png";

const Banner = () => {
  return (
    <div className="flex-col lg:flex-row items-center justify-between px-8 lg:px-16 py-10 bg-base-100">
     <div className="text-center mt-8 lg:mt-2">
        <div className="text-3xl lg:text-6xl font-bold leading-tight">
          <h1>We Build{" "}</h1>
        <h1><span className="text-purple-600">Productive</span> Apps</h1>
        </div>
        <div className="text-gray-600 mt-2"><p>
          At HERO.IO, we craft innovative apps
          designed to make everyday life simpler, smarter, and more exciting.  
        </p>
        <p>
          Our goal is to turn your ideas into digital experiences that truly make an impact.
        </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-center mt-4">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-primary flex items-center gap-2"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Play Store"
              className="h-6"
            />
          </a>

          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary flex items-center gap-2"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/67/App_Store_%28iOS%29.svg"
              alt="App Store"
              className="h-6"
            />
            App Store
          </a>
        </div>
      </div>

      <div className="flex justify-center mt-10 lg:mt-6">
        <img
          src={heroimage}
          alt="Hero"
          className="w-full max-w-md lg:max-w-lg object-contain"
        />
      </div>
    </div>
  );
};

export default Banner;
