import { useState, useEffect } from 'react';
import VisualNovel from './components/VisualNovel';
// 1. Import the Provider
import { GameProvider } from './context/GameContext'; 
import './App.css';

function App() {
  const [status, setStatus] = useState("Connecting...");

  useEffect(() => {
    fetch('http://localhost:3000/')
      .then(res => res.json())
      .then(data => setStatus(data.message))
      .catch(() => setStatus("Error: Backend not found"));
  }, []);

  return (
    // 2. Wrap the entire game area in the Provider
    <GameProvider>
      <div className="game-wrapper">
        <div style={{ position: 'absolute', top: 0, left: 0, padding: '10px', color: '#666', fontSize: '0.8rem', zIndex: 100 }}>
          System Status: <span style={{ color: status.includes('Error') ? 'red' : '#00ff00' }}>{status}</span>
        </div>

        <VisualNovel /> 
      </div>
    </GameProvider>
  );
}

export default App;