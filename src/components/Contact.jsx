import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Message sent successfully ✅");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div id="contact" className="max-sm:px-4 px-20 ">
      <h3 className="inline-block max-sm:text-2xl text-4xl font-semibold mb-10 border-b-4 border-pink-400 ">
        Contact Me
      </h3>

      <div className="border border-pink-500 sm:w-1/3 rounded-2xl shadow-lg p-8 max-w-2xl mx-auto hover:scale-105 transition-all duration-500">
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border border-pink-500 focus:ring-2 
                       focus:ring-pink-400 outline-none"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border border-pink-500 focus:ring-2 
                       focus:ring-pink-400 outline-none"
            required
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border border-pink-500 focus:ring-2 
                       focus:ring-pink-400 outline-none"
            required
          ></textarea>

          <button
            type="submit"
            className=" text-gray-600 border border-pink-500 px-2 
                       py-3 rounded-lg font-medium hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>

        {status && (
          <p className="text-green-600 text-center font-medium mt-4">{status}</p>
        )}
      </div>
    
    </div>
  );
};

export default Contact;
