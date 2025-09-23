import React, { useState } from "react";
import ToursList from "./ToursList";

export default function Chatbot() {
  const [input, setInput] = useState("");
  const [country, setCountry] = useState<string | null>(null);

  const handleSend = () => {
    // Very simple NLP → look for country in user input
    if (input.toLowerCase().includes("italy")) {
      setCountry("Italy");
    } else if (input.toLowerCase().includes("france")) {
      setCountry("France");
    } else {
      setCountry(null);
    }
    setInput("");
  };

  return (
    <div className="p-4 border rounded shadow">
      <h2 className="text-lg font-bold">Travel Chatbot</h2>
      <div className="flex gap-2 my-2">
        <input
          className="border p-2 flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me about tours..."
        />
        <button className="bg-blue-500 text-white px-4 rounded" onClick={handleSend}>
          Send
        </button>
      </div>
      {country ? <ToursList country={country} /> : <p>Try asking about Italy or France!</p>}
    </div>
  );
}
