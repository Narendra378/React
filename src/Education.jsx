import React from 'react'

function Education() {
  const Data = [
    {
      educationLevel: "10th Class",
      instituteName: "Montessori High School",
      course: "General",
      cgpa: 9.7,
      passedOutYear: "2018-2019"
    },
    {
      educationLevel: "Intermediate",
      instituteName: "Sri Saraswathi Junior College",
      course: "MPC",
      cgpa: 9.4,
      passedOutYear: "2019-2021"
    },
    {
      educationLevel: "B.E",
      instituteName: "Saveetha University",
      course: "CSE",
      cgpa: 8.5,
      passedOutYear: "2021-2025"
    }
  ];

  return (
    <div 
      style={{
        backgroundColor: "#f0f4ff",
        minHeight: "100vh",
        padding: "30px"
      }}
    >
      <h1 className="text-center mb-4">Educational Details</h1>

      <div className="container">
        <div className="row">

          {Data.map((a, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div 
                className="p-3 rounded"
                style={{
                  backgroundColor: "#ffffff",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
                  borderLeft: "5px solid #4e73df"
                }}
              >
                <h4 className="text-primary">{a.educationLevel}</h4>
                <p><b>Institute:</b> {a.instituteName}</p>
                <p><b>Course:</b> {a.course}</p>
                <p><b>CGPA:</b> {a.cgpa}</p>
                <p><b>Passed Out:</b> {a.passedOutYear}</p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}

export default Education
