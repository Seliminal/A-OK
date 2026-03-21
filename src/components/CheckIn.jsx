import { useState } from "react";
import './CheckIn.css';

function CheckIn( {moods, setMoods} ) {
    const [inputMood, setInputMood] = useState("");
    const [inputWhatYouDid, setInputWhatYouDid] = useState("");
    const [inputSomethingGood, setInputSomethingGood] = useState("");
    const [inputSomethingLearned, setInputSomethingLearned] = useState("");
    const [inputSelfCare, setInputSelfCare] = useState("");

  const handleAddMood = () => {
    if (!inputMood) return;

    const newEntry = {
      id: Date.now(),
      date: new Date().toISOString().slice(0, 10),
      inputMood,
      inputWhatYouDid,
      inputSomethingGood,
      inputSomethingLearned,
      inputSelfCare,
    };

    setMoods([newEntry, ...moods]);
    setInputMood("");
    setInputWhatYouDid("");
    setInputSomethingGood("");
    setInputSomethingLearned("");
    setInputSelfCare("");
  };
    return (
        <div className="CheckIn" style={{ padding: "2rem" }}>
            <div>
                <input
                type="text"
                placeholder="How are you feeling today?"
                value={inputMood}
                onChange={(e) => setInputMood(e.target.value)}
                style={{ marginRight: "1rem" }}
            />  
            </div>
            <input
                type="text"
                placeholder="What did you do today?"
                value={inputWhatYouDid}
                onChange={(e) => setInputWhatYouDid(e.target.value)}
            />
            <div>
            <input
                type="text"
                placeholder="Something good that happened today?"
                value={inputSomethingGood}
                onChange={(e) => setInputSomethingGood(e.target.value)}
            />
            </div>
            <div>
            <input
                type="text"
                placeholder="Something you learned today?"
                value={inputSomethingLearned}
                onChange={(e) => setInputSomethingLearned(e.target.value)}
            />
            </div>
            <div>
            <input
                type="text"
                placeholder="Did you practice any self-care today?"
                value={inputSelfCare}
                onChange={(e) => setInputSelfCare(e.target.value)}
            />
            </div>
            <button onClick={handleAddMood} style={{ marginLeft: "1rem" }}>
                Add Check-In
            </button>
        </div>
    );
}
export default CheckIn;