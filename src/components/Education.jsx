import React from 'react'

const Education = () => {
    const education = [
        {
            id: 1,
            level: "SSC (10th)",
            institution: "Vidya Mandir, Sangola",
            score: "80%",
            year: "2019"
        },
        {
            id: 2,
            level: "Diploma in Computer Engineering",
            institution: "Shivaji Polytechnic, Jath",
            score: "81%",
            year: "2022"
        },
        {
            id: 3,
            level: "B.Tech in Computer Engineering",
            institution: "Fabtech College of Engineering",
            score: "CGPA: 8.50",
            year: "2025 (expected)"
        }
    ];

    return (
        <div id='education' className='px-4 sm:px-20'>
            <h1 className='max-sm:text-2xl text-4xl inline border-b-4 border-pink-500'>Education</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8 align-center py-3 mt-10 '>


                {education.map((edu, id) => (
                    <div key={id} className='border border-pink-500 rounded-2xl px-2 py-2 text-sm leading-8  shadow-md hover:scale-105 transition-all duration-500 max-sm:self-center'>
                        <p className='text-bold text-2xl'> <span>{edu.level}</span> </p>
                        <p>Institution: <span>{edu.institution}</span> </p>
                        <p> Percentage: <span>{edu.score}</span></p>
                        <p>Passout year: <span>{edu.year}</span></p>
                    </div>
                ))}

            </div>
        </div>
    )
}

export default Education