import React from "react";

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      title: "Frontend Web Development with React",
      provider: "Great Learning Academy",
      year: "2021",


    },
    {
      id: 2,
      title: "Java Programming",
      provider: "Technolearn Trainings",
      year: "2022",

    },
    {
      id: 3,
      title: "Introduction to NodeJs",
      provider: "Great Learning Academy",
      year: "2023",

    },
    {
      id: 4,
      title: "ReactJs",
      provider: "Technolearn Trainings",
      year: "2023"
    },
    {
      id: 5,
      title: "Machine Learning Specialization",
      provider: "Great Learning Academy",
      year: "2024"
    },
    {
      id: 6,
      title: "Deep Learning with TensorFlow",
      provider: "Great Learning",
      year: "2024"
    },
    {
      id: 7,
      title: "Node.js and Express.js Development",
      provider: "Great Learning Academy",
      year: "2023"
    },
    {
      id: 8,
      title: "Full Stack Developer (Internship)",
      provider: "Technoworld Software pvt.ltd",
      year: "2023"
    }
  ];

  return (
    <section id="certificates" className="py-10 px-4 sm:px-20">
      <h1 className="max-sm:text-2xl text-4xl font-semibold text-center inline-block border-b-4 border-pink-500 pb-2">
        Certificates
      </h1>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="p-6 shadow-lg rounded-2xl border border-pink-600 hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-lg font-bold text-pink-700">{cert.title}</h3>
            <p className="text-gray-700 max-sm:text-sm">{cert.provider}</p>
            <p className="text-sm text-gray-500">{cert.year}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
