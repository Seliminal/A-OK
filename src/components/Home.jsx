import React from "react";
import './Home.css';
import rainbow_wave from '../assets/rainbow_wave.png';

function Home() {


    return (
        <div>
            <div className="Home">
                <h1 >A-OK</h1>
                <p style={{ color: "white" }}>Your emotions, one day at a time.</p>
                <div className="rainbow-chart">
                    <img src={rainbow_wave} alt="Rainbow Waves"/>
                </div>
            </div>
        </div>
    );
}

export default Home;