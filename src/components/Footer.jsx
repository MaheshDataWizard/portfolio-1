import React from 'react'

const Footer = () => {
  return (
    <footer className="text-gray-800 max-sm:text-sm py-6 px-4 sm:px-20 text-center">
      <hr className='text-pink-500' />
      <div className="flex flex-col sm:flex-row justify-between items-center max-w-6xl mx-auto gap-4 mt-5">
        
        {/* Left - Copyright */}
        <p className="text-sm">
          © {new Date().getFullYear()} Mahesh Khatik. All rights reserved.
        </p>

        {/* Center - Links */}
        <div className="flex gap-6">
          <a href="#intro" className="hover:text-pink-400">About</a>
          <a href="#skills" className="hover:text-pink-400">Skills</a>
          <a href="#my-work" className="hover:text-pink-400">Projects</a>
          <a href="#contact" className="hover:text-pink-400">Contact</a>
        </div>

        {/* Right - Socials */}
        <div className="flex gap-5">
          <a href="https://github.com/MaheshDataWizard" target="_blank" rel="noreferrer" className="hover:text-pink-400">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/mahesh-k-b37922204/" target="_blank" rel="noreferrer" className="hover:text-pink-400">
            LinkedIn
          </a>
          <a href="mailto:maheshkhatikcareers@gmail.com" className="hover:text-pink-400">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
