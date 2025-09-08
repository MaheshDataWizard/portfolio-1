import React from 'react'

const Skills = () => {
    const skills = [
        {
            category: "Frontend",
            technologies: [
                "HTML",
                "CSS",
                "JavaScript",
                "Tailwind CSS",
                "Bootstrap",
                "React.js"
            ],
            tools: ["VS Code", "Chrome DevTools", "Figma (basic)"]
        },
        {
            category: "Backend",
            technologies: [
                "Node.js",
                "Express.js",
                "Hibernate",
                "Spring",
                "Spring Boot",
                "JavaServer Pages (JSP)"
            ],
            tools: ["Postman", "MongoDB Compass", "MySQL Workbench"]
        },
        {
            category: "Data & AI",
            technologies: [
                "Data Analytics",
                "Machine Learning",
                "Deep Learning"
            ],
            tools: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-learn", "TensorFlow"]
        },
        {
            category: "Programming & Core",
            technologies: ["Java", "Python", "SQL"],
            tools: ["Git", "GitHub", "Eclipse", "IntelliJ IDEA"]
        }
    ];

    return (
        <div id='skills' className='px-4 py-10 sm:px-20'>
        <h1 className='text-4xl inline border-b-4 border-pink-400 w-20'>Skills</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10 '>
            {skills.map((stack, index)=>(
                <div key={index} className='p-6 shadow-lg rounded-2xl border border-pink-500 hover:scale-105 transition-all duration-500'>
                    <h3 className='text-xl font-bold text-pink-700 mb-2'>{stack.category}</h3>
                    <p className='text-gray-800 max-sm:text-sm'><span className='font-semibold'>Technologies: </span>{" "}{stack.technologies.join(', ')}</p>
                    <p className='text-gray-600 mt-2 max-sm:text-sm'><span className='font-semibold'>Tools:</span>{" "}{stack.tools.join(", ")}</p>
                </div>
            ))}
        </div>



        </div>
    )
}

export default Skills