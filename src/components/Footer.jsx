import React from "react";

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-gray-300 py-6 mt-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center">
        {/* Logo / Name */}
        {/* <h2 className="text-xl font-bold text-white mb-4 md:mb-0">Python Course</h2> */}

        {/* Links */}
        {/* <div className="flex space-x-6 mb-4 md:mb-0">
          <a href="/" className="hover:text-white transition">Home</a>
          <a href="/about" className="hover:text-white transition">About</a>
          <a href="/courses" className="hover:text-white transition">Courses</a>
          <a href="/contact" className="hover:text-white transition">Contact</a>
        </div> */}

        {/* Copyright */}
        <p className="text-sm text-white">
          © {new Date().getFullYear()} Abhi Naam Nahi Rakha. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
