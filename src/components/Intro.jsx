import React from "react";
import image from "../assets/image.png";


const Intro = () => {
  return (
    <section id="intro" className="flex flex-col-reverse md:flex-row items-center justify-between px-4 sm:px-10 md:px-20 py-16 bg-gradient-to-r from-pink-100 via-white to-pink-50 rounded-2xl">
      
      {/* Left Side - Text */}
      <div className="flex flex-col gap-6 text-center md:text-left max-w-xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
          Hi, I'm <span className="text-pink-500">Ranjit Kadam</span>
        </h1>
        <h2 className="text-xl md:text-2xl font-semibold text-gray-600">
          Full Stack Developer
        </h2>
        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          Passionate about building modern, responsive, and user-friendly web
          applications. I love exploring new technologies, solving real-world
          problems, and turning ideas into functional digital products.
        </p>
        <div className="flex gap-4 justify-center md:justify-start">
          <a
            href="#contact"
            className="bg-pink-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-pink-600 hover:scale-105 transition-transform duration-200"
          >
            Hire Me
          </a>
          <a
            href="#my-work"
            className="border-2 border-pink-500 text-pink-500 px-6 py-3 rounded-xl hover:bg-pink-50 hover:scale-105 transition-transform duration-200"
          >
            View Work
          </a>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="mb-10 md:mb-0 flex justify-center md:justify-end">
        <img
          src={image}
          alt="Profile"
          className="w-48 md:w-72 rounded-full border-4 border-pink-400 shadow-lg hover:scale-105 transition-transform duration-300"
        />
      </div>
    </section>
  );
};

export default Intro;
