import React from "react";
import logo from "../assets/lws-logo-en.svg";

const Header = () => {
  return (
    <nav className="!bg-[#191D26] top-0 z-50 w-full fixed py-6 md:py-8">
      <div className="container flex items-center justify-between mx-auto gap-x-6">
        <a href="/" className="h-[45px]">
          <img src={logo} alt="lws" />
        </a>
      </div>
    </nav>
  );
};

export default Header;
