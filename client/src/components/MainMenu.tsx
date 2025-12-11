import './MainMenu.css'; // We will style this next

interface MainMenuProps {
  onStart: () => void;
  onLoad: () => void;
  onSettings: () => void;
  onExtras: () => void;
}

export default function MainMenu({ onStart, onLoad, onSettings, onExtras }: MainMenuProps) {
  return (
    <div className="main-menu-container">
      <h1 className="menu-title">Everfall v2</h1>
      <div className="menu-buttons">
        <button onClick={onStart}>Start Game</button>
        <button onClick={onLoad}>Load Game</button>
        <button onClick={onSettings}>Settings</button>
        <button onClick={onExtras}>Extras</button>
        <button onClick={() => window.close()}>Quit</button>
      </div>
    </div>
  );
}