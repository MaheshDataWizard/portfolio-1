import React from "react";

const MyWork = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Website",
      description:
        "A full-stack e-commerce platform built with MERN Stack. Features include product management, cart, checkout, and Online Payment with Stripe.",
      stack: ["MERN", "TailwindCSS"],
      github: "https://github.com/MaheshDataWizard/green-cart",
      live: "https://green-cart-frontend-zeta.vercel.app/",
    },
    {
      id: 2,
      title: "MERN AUTHENTICATION",
      description:
        "A MERN Authentication Syatem built with React and Vite. we added authenticatin using email for provide the service we used nodemailer.",
      stack: ["React", "Vite", "Nodemailer"],
      github: "https://github.com/MaheshDataWizard/mern-authentication",
      live: "https://mern-authentication-frontend-yhep.vercel.app/",
    },
    {
      id: 3,
      title: "agni.ai",
      description:
        "A odern look website with motion and the interactive ui also a dark mode feature.",
      stack: ["React", "TailwindCSS"],
      github: "https://github.com/MaheshDataWizard/agni.ai",
      live: "https://agni-ai-sage.vercel.app/",
    },
    {
      id: 4,
      title: "Hotel Booking platform",
      description:
        "A Hotel Booking platform to manage users we used Clerk that provides user management tools.",
      stack: [ "React", "TailwindCSS", 'Clerk'],
      github: "https://github.com/MaheshDataWizard/hotel-booking-platform",
      live: "https://hotel-booking-platform-mauve.vercel.app/",
    }
  ];

  return (
    <div id="my-work" className="max-sm:px-4 px-20">
      <h1 className="max-sm:text-2xl text-4xl inline border-b-4 border-pink-500">My Work</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-10">
        {projects.map((project) => (
          <div
            key={project.id}
            className="border border-pink-500 rounded-2xl p-5 shadow-lg hover:scale-105 transition-all duration-500"
          >
            <h2 className="text-xl font-semibold text-pink-600">
              {project.title}
            </h2>
            <p className="mt-2 text-sm">{project.description}</p>
            <p className="mt-2 text-xs text-gray-600">
              <strong>Stack:</strong> {project.stack.join(", ")}
            </p>
            <div className="mt-3 flex gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white bg-pink-600 px-3 py-1 rounded-md text-sm hover:bg-pink-700"
              >
                GitHub
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white bg-blue-400 px-3 py-1 rounded-md text-sm hover:bg-blue-700"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyWork;
