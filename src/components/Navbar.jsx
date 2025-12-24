import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-neutral-primary/60 backdrop-blur border-b border-default">
      <div className="max-w-xl mx-auto flex items-center justify-between px-4 py-3">

        {/* LEFT - LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <img src={assets.pic1} alt="Estate Logo" className="h-7" />
          <span className="text-xl font-semibold text-white">Estate</span>
        </Link>

        {/* CENTER - NAV LINKS */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-white">
          <li>
            <Link to="/" className="hover:text-fg-brand">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-fg-brand">
              About
            </Link>
          </li>
          <li>
            <Link to="/projects" className="hover:text-fg-brand">
              Projects
            </Link>
          </li>
          <li>
            <Link to="/testimonials" className="hover:text-fg-brand">
              Testimonials
            </Link>
          </li>
        </ul>

        {/* RIGHT - SIGN UP */}
        <Link
          to="/signup"
          className="bg-brand hover:bg-brand-strong text-black text-sm font-medium px-4 py-2 rounded-base shadow-xs"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
