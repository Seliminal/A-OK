import React from "react";
import './Timeline.css';

function Timeline( {moods, } ) {
    if (!moods) return <p>Loading...</p>;

    const sortedMoods = [...moods].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
  );

    return (
           <div >
      <h2>Timeline</h2>
        {sortedMoods.map((entry) => (
        <div
          key={entry.id}
          style={{
            padding: "1rem",
            marginBottom: "1rem",
            borderRadius: "8px",
            backgroundColor: "#f0f0f0",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
        >
            <h3>{entry.date}</h3>
            <p><strong>Mood:</strong> {entry.inputMood}</p>
            <p><strong>What you did:</strong> {entry.inputWhatYouDid}</p>
            <p><strong>Something good:</strong> {entry.inputSomethingGood}</p>
            <p><strong>Something learned:</strong> {entry.inputSomethingLearned}</p>
            <p><strong>Self-care:</strong> {entry.inputSelfCare}</p>
        </div>
        ))}
    </div>
    );
}
export default Timeline;