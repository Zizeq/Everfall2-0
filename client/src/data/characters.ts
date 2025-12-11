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
    happy: "/assets/sprites/Willow/willow-happy.png",
    angry: "/assets/sprites/Willow/willow-angry.png",
    sad: "/assets/sprites/Willow/willow-sad.png",
    surprised: "/assets/sprites/Willow/willow-surprised.png", 
    unsure: "/assets/sprites/Willow/willow-unsure.png",
    frustrated: "/assets/sprites/Willow/willow-frustrated.png",
    awkward: "/assets/sprites/Willow/willow-awkward.png"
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

export const Dean: CharacterDef = {
  id: "dean",
  name: "Dean",
  color: "#cccccc", // Grey for the Dean
  sprites: {
    default: "" // No sprite, just a voice
  }
};

// Player/Protagonist shortcut if needed
export const Clover: CharacterDef = {
    id: "clover",
    name: "Clover",
    color: "#9b72cf",
    sprites: { default: "" }
};