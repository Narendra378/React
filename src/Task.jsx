import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'

function Task() {
  return (
    <div>
        <BrowserRouter>
        <Link to="/">Task</Link>
        <Link t0="/REf">REf</Link>
        <Routes>
            <Route path="/" element={<Task/>} ></Route>
            <Route path="/REf" element={<REf/>}> </Route>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Task