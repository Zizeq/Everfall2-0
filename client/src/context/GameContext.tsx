// client/src/context/GameContext.tsx
import { createContext, useContext, useState, type ReactNode } from 'react';

// 1. Define the shape of your Game State (Type Safety!)
interface GameState {
  currentStoryIndex: number;
  inventory: string[]; // List of item IDs
  affection: Record<string, number>; // e.g., { willow: 10, nova: 5 }
  settings: {
    textSpeed: number;
    musicVolume: number;
    sfxVolume: number;
    autoAdvanceSpeed: number;
  };
  flags: Record<string, boolean>; // For unlocked scenes, achievements, etc.
}

// 2. Define the "Actions" available to your game
interface GameContextType {
  state: GameState;
  saveGame: (slot: number) => void;
  loadGame: (slot: number) => void;
  updateSetting: (key: keyof GameState['settings'], value: number) => void;
  advanceStory: () => void;
  setStoryIndex: (index: number) => void;
  addItem: (itemId: string) => void;
}

// 3. Set Initial Defaults
const defaultState: GameState = {
  currentStoryIndex: 0,
  inventory: [],
  affection: { willow: 0, nova: 0 },
  settings: {
    textSpeed: 25,
    musicVolume: 0.5,
    sfxVolume: 0.75,
    autoAdvanceSpeed: 0,
  },
  flags: {},
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(defaultState);

  // --- ACTIONS ---

  const updateSetting = (key: keyof GameState['settings'], value: number) => {
    setState(prev => ({
      ...prev,
      settings: { ...prev.settings, [key]: value }
    }));
  };

  const setStoryIndex = (index: number) => {
    setState(prev => ({ ...prev, currentStoryIndex: index }));
  };

  const advanceStory = () => {
    setState(prev => ({ ...prev, currentStoryIndex: prev.currentStoryIndex + 1 }));
  };

  const addItem = (itemId: string) => {
    setState(prev => {
      if (prev.inventory.includes(itemId)) return prev;
      return { ...prev, inventory: [...prev.inventory, itemId] };
    });
  };

  // Placeholder for API connections
  const saveGame = (slot: number) => {
    console.log(`Saving to slot ${slot}...`, state);
    // Fetch logic will go here later
  };

  const loadGame = (slot: number) => {
    console.log(`Loading slot ${slot}...`);
    // Fetch logic will go here later
  };

  return (
    <GameContext.Provider value={{ state, saveGame, loadGame, updateSetting, advanceStory, setStoryIndex, addItem }}>
      {children}
    </GameContext.Provider>
  );
}

// 4. Custom Hook for easy access
// eslint-disable-next-line react-refresh/only-export-components
export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw new Error("useGame must be used within a GameProvider");
  return context;
}