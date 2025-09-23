import React from 'react';
import logo from './logo.svg';
import './App.css';
import React from "react";
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
          
        > <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Chatbot />
    </div>
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
