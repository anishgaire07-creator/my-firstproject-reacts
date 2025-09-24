import React from "react";
import Ok from "./what";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Hello from "./Nice";
function App(){
  return(
    <>
    <Router>
    <Routes>
      <Route path="/" element={<Ok/>}/>
      <Route path="/nice" element={<Hello/>} />
    </Routes>
    </Router>
    </>
  )
}
export default App;