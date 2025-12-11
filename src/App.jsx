// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
// import About from "./About";
// import Education from "./Education";
// import Skills from "./Skills";
// import Projects from "./Projects";



// function App() {

//   const navStyle = {
//     backgroundColor: "#0d1117",      // Dark background
//     padding: "15px 0",
//     display: "flex",
//     justifyContent: "center",
//     gap: "40px",
//     borderBottom: "2px solid #30363d",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000
//   };

//   const linkStyle = {
//     color: "white",
//     textDecoration: "none",
//     fontSize: "20px",
//     fontWeight: "bold",
//     padding: "8px 16px",
//     borderRadius: "8px",
//     transition: "0.3s"
//   };

//   const hoverStyle = {
//     backgroundColor: "#238636",
//     color: "white"
//   };

//   return (
//     <>
//       <BrowserRouter>

//         {/* NAVBAR */}
//         <nav style={navStyle}>
//           <Link
//             to="/"
//             style={linkStyle}
//             onMouseOver={e => Object.assign(e.target.style, hoverStyle)}
//             onMouseOut={e => Object.assign(e.target.style, linkStyle)}
//           >
//             About
//           </Link>

//           <Link
//             to="/Education"
//             style={linkStyle}
//             onMouseOver={e => Object.assign(e.target.style, hoverStyle)}
//             onMouseOut={e => Object.assign(e.target.style, linkStyle)}
//           >
//             Education
//           </Link>

//           <Link
//             to="/Projects"
//             style={linkStyle}
//             onMouseOver={e => Object.assign(e.target.style, hoverStyle)}
//             onMouseOut={e => Object.assign(e.target.style, linkStyle)}
//           >
//             Projects
//           </Link>

//           <Link
//             to="/Skills"
//             style={linkStyle}
//             onMouseOver={e => Object.assign(e.target.style, hoverStyle)}
//             onMouseOut={e => Object.assign(e.target.style, linkStyle)}
//           >
//             Skills
//           </Link>
//         </nav>

//         {/* ROUTES */}
//         <Routes>
//           <Route path="/" element={<About />} />
//           <Route path="/Education" element={<Education />} />
//           <Route path="/Projects" element={<Projects />} />
//           <Route path="/Skills" element={<Skills />} />
//         </Routes>

//       </BrowserRouter>
//     </>
//   );
// }

// export default App;

import React from 'react'
import UseEffectExample from './UseEffectExample'
import FetchUseEffect from './FetchUseEffect'
import Formik from './Formik'
import Parent from './Parent'
import REf from './REf'
import Task from './Task'
import Yup from './Yup'
import Form from './Form'

function App() {
  return (
    <div>
      {/* <UseEffectExample></UseEffectExample>
      <FetchUseEffect></FetchUseEffect> */}
      {/* <Formik></Formik> */}
      {/* <Parent></Parent> */}
     {/* <REf> </REf> */}
     {/* <Task></Task> */}
     {/* <Yup></Yup> */}
     <Form></Form>

    </div>
  )
}

export default App