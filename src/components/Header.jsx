import React from "react";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <header className="relative h-screen w-full">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/background.avif')`,
        }}
      ></div>

      {/* Optional overlay for better contrast */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Navbar and content above background */}
      <div className="relative z-20">
        <Navbar />
        {/* Hero Content */}
        <div className="h-screen flex flex-col items-center justify-center text-center text-white px-4">
          <h1 className="text-5xl font-bold drop-shadow-lg">
            Welcome to Estate
          </h1>
          <p className="mt-4 text-lg drop-shadow-md">
            Find your dream home today
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
