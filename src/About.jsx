import React from "react";
import dnk from "./assets/Narendra.jpg";

function About() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f0f4f8", // Background color
        display: "flex",
        justifyContent: "center",
        padding: "40px 0",
      }}
    >
      <div
        style={{
          width: "80%",
          maxWidth: "800px",
          backgroundColor: "#ffffff", // Card color
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <div
          className="d-flex flex-column align-items-center"
          style={{ textAlign: "center" }}
        >
          <h1 style={{ fontWeight: "700" }}>Narendra Jonnalagadda</h1>
          <p>
            <b>CONTACT NUMBER:</b>{" "}
            <span style={{ color: "#0077cc" }}>9059076730</span>
          </p>
          <p>
            <b>EMAIL:</b>{" "}
            <span style={{ color: "#0077cc" }}>
              narendrajonnalagadda2003@gmail.com
            </span>
          </p>

          <img
            src={dnk}
            alt="profile"
            style={{
              height: "250px",
              width: "250px",
              borderRadius: "50%",
              objectFit: "cover",
              marginTop: "15px",
              border: "5px solid #0077cc",
            }}
          />
        </div>

        <div style={{ marginTop: "30px" }}>
          <h2 style={{ fontWeight: "600" }}>About</h2>
          <p style={{ lineHeight: "1.7", marginTop: "10px" }}>
            I am an adaptable and motivated developer with strong skills in
            frontend technologies, SQL, and Core Java. My passion lies in
            building responsive user interfaces, solving logical challenges, and
            working with databases to create efficient applications. I enjoy
            blending creativity with problem-solving in all my projects.
          </p>

          <p style={{ lineHeight: "1.7" }}>
            Beyond coding, I enjoy sports like cricket and kabaddi, which teach
            teamwork and discipline. Music keeps me creative and refreshed, and
            staying updated with daily news helps broaden my perspective.
            Blending logic, creativity, and resilience, I continuously strive to
            grow as both a developer and an individual.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
