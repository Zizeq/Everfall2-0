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
    // Map "default" and "happy" to the same image if that's what you have
    default: "/assets/sprites/Willow/willow-happy.png",
    happy: "/assets/sprites/Willow/willow-happy.png",
    
    // Make sure these match your actual filenames in the public folder!
    angry: "/assets/sprites/Willow/willow-angry.png",
    sad: "/assets/sprites/Willow/willow-sad.png",
    surprised: "/assets/sprites/Willow/willow-surprised.png", 
    unsure: "/assets/sprites/Willow/willow-unsure.png"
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