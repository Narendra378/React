import React from "react";

function Skills() {
  const skills = [
    {
      category: "Programming Languages",
      items: ["Java", "JavaScript"],
    },
    {
      category: "Web Technologies",
      items: ["HTML5", "CSS3", "React", "Node.js"],
    },
    {
      category: "Tools",
      items: ["Git", "VS Code"],
    },
    {
      category: "Databases",
      items: ["MySQL", "MongoDB"],
    },
    {
      category: "Others",
      items: ["Machine Learning"],
    },
  ];

  return (
    <div className="container py-5">
      <h2 className="text-center text-primary mb-4 fw-bold display-6">My Skills</h2>

      <div className="row g-4 justify-content-center">
        {skills.map((c, i) => (
          <div key={i} className="col-md-5 col-lg-4">
            <div className="p-4 rounded-4 shadow-lg bg-white border border-2 border-primary skill-card transition-all" style={{ transition: "0.3s", cursor: "pointer" }}>
              <h4 className="text-center text-dark fw-bold mb-3">{c.category}</h4>

              <div className="d-flex flex-wrap justify-content-center gap-3">
                {c.items.map((n, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-primary bg-gradient text-light rounded-pill fs-6 shadow"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;