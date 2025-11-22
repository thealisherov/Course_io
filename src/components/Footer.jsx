import React from "react";

const Footer = () => {
  return (
    <footer id="about" className="bg-gray-900 text-white py-6 mt-10">
      <div className="container mx-auto text-center">
        <p className="text-lg font-semibold">MyWebsite</p>
        <p className="text-sm mt-2 text-gray-400">
          © {new Date().getFullYear()} All rights reserved.
        </p>

        <div className="flex justify-center gap-6 mt-4 text-gray-300">
          <a href="#" className="hover:text-white">About</a>
          <a href="#" className="hover:text-white">Contact</a>
          <a href="#" className="hover:text-white">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
