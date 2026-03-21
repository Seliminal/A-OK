import './App.css';
import { useState } from 'react';
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from './components/Home.jsx';
import CheckIn from './components/CheckIn.jsx';
import Timeline from './components/Timeline.jsx';

function App() {

   const handleClick = () => {
    alert("Button clicked!"); // Replace with  animation
  };

  const [moods, setMoods] = useState([]);

  return (
    //Using Router to navigate between pages
    <BrowserRouter>
      <nav>
          <Link to="/">Home</Link> 
          <Link to="/checkin">Check In</Link>
          <Link to="/timeline">Timeline</Link>
          <button
    onClick={() => alert("Clicked!")}
    style={{ padding: "0.5rem 1rem", fontSize: "1.5rem", backgroundColor: "yellow", color: "black", border: "none", borderRadius: "8px" }}
  >
    🎉
  </button>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkin" element={<CheckIn moods={moods} setMoods={setMoods} />} />
        <Route path="/timeline" element={<Timeline moods={moods} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
