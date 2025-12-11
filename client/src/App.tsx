import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [status, setStatus] = useState("Connecting...");

  useEffect(() => {
    // Try to talk to the backend
    fetch('http://localhost:3000/')
      .then(res => res.json())
      .then(data => setStatus(data.message))
      .catch(() => setStatus("Error: Backend not found"));
  }, []);

  return (
    <div className="game-wrapper">
      <h1>Everfall v2</h1>
      <p>System Status: <span style={{ color: '#00ff00' }}>{status}</span></p>
      {/* We will put the Game Engine here shortly */}
    </div>
  );
}

export default App;