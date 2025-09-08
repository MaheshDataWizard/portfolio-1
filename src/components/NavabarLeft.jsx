import React from 'react'
import { AiOutlineHome, AiOutlineProject } from "react-icons/ai";
import { FiUser, FiMail } from "react-icons/fi";
import { HiLightBulb } from "react-icons/hi";
import { FaCertificate } from "react-icons/fa";
import { PiStudentBold } from "react-icons/pi";

const NavabarLeft = () => {
  const menuItems = [
    { id: "home", icon: <AiOutlineHome className="w-5 h-5" /> },
    { id: "intro", icon: <FiUser className="w-5 h-5" /> },
    { id: "education", icon: <PiStudentBold className="w-5 h-5" /> },
    { id: "skills", icon: <HiLightBulb className="w-5 h-5" /> },
    { id: "certificates", icon: <FaCertificate className="w-5 h-5" /> },
    { id: "my-work", icon: <AiOutlineProject className="w-5 h-5" /> },
    { id: "contact", icon: <FiMail className="w-5 h-5" /> },
  ];

  return (
    <div className="max-sm:hidden p-2 fixed left-1 top-16">
      <ul className="flex flex-col gap-4 text-pink-400 font-medium">
        {menuItems.map((item, index) => (
          <li
            key={index}
            className="flex items-center justify-center w-10 h-10 
              text-pink-500 bg-white rounded-full shadow-md 
              hover:bg-pink-500 hover:text-white 
              transition-all duration-300 ease-in-out 
              cursor-pointer hover:scale-105"
          >
            {/* Anchor link to section */}
            <a href={`#${item.id}`}>{item.icon}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavabarLeft;  