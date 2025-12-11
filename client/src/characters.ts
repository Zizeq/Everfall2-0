// Define what a Character looks like (Type Safety!)
export interface CharacterDef {
  id: string;
  name: string;
  color: string;
  sprites: {
    default: string;
    [key: string]: string; // Allow other emotions like 'happy', 'sad'
  };
}

// Export your characters individually
export const Willow: CharacterDef = {
  id: "willow",
  name: "Willow",
  color: "#ffd27f",
  sprites: {
    default: "/assets/sprites/Willow/willow-happy.png",
    angry: "/assets/sprites/Willow/willow-angry.png",
    sad: "/assets/sprites/Willow/willow-sad.png",
  }
};

export const Nova: CharacterDef = {
  id: "nova",
  name: "Nova",
  color: "#89cff0",
  sprites: {
    default: "/assets/sprites/Nova/nova-default.png",
  }
};