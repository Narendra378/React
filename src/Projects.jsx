import React from "react";

function Projects() {
  const Projects = [
    {
      title: "Portfolio Using React",
      description:
        "A fully responsive personal portfolio website built with React, showcasing skills, education, and projects with clean UI components and smooth navigation."
    },
    {
      title: "Predicting T20 Match Innings Score Using Machine Learning",
      description:
        "A data-driven cricket analytics project that uses machine learning algorithms to predict first-innings scores in T20 matches based on real match datasets and statistical features."
    },
    {
      title: "Smart Alarm Clock Using Arduino (IoT)",
      description:
        "An IoT-based smart alarm system built using Arduino, integrating sensors and real-time clock modules to create a customizable and intelligent wake-up experience."
    }
  ];

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {Projects.map((b, i) => (
        <div
          key={i}
          className="bg-white shadow-lg rounded-2xl p-5 border hover:shadow-2xl transition duration-300"
        >
          <h3 className="text-xl font-semibold mb-2 text-blue-600">{b.title}</h3>
          <p className="text-gray-700 leading-relaxed">{b.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Projects;
