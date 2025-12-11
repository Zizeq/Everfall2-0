import { Willow, type CharacterDef } from './characters';

// Define the exact shape of a "Scene" or "Moment" in your game
export interface StoryNode {
  id: number;
  text: string;
  character?: CharacterDef; // <--- FIXED: No more 'any'!
  emotion?: string;
  background?: string;
}

export const MAIN_STORY: StoryNode[] = [
  // Scene 1: Prologue
  { 
    id: 1, 
    text: "The voice of the Dean booms over the speakers. It's finally happening.", 
    background: "graduation.jpg" 
  },
  { 
    id: 2, 
    text: "Congratulations, graduates! You have worked hard to reach this moment.", 
    // We added 'id: "dean"' below so this object satisfies the CharacterDef rules
    character: { id: "dean", name: "Dean", color: "#333", sprites: { default: "" } } 
  },
  
  // Scene 2: Willow appears
  { 
    id: 3, 
    text: "I sigh, shifting my weight. Then I hear a familiar voice.", 
  },
  { 
    id: 4, 
    text: "We're finally here, huh?", 
    character: Willow, 
    emotion: "happy" 
  },
  { 
    id: 5, 
    text: "I know, right! I can't believe we made it!", 
    character: Willow, 
    emotion: "happy" 
  },
  { 
    id: 6, 
    text: "Willow grabs my hand before I can even register what's happening.", 
    character: Willow, 
    emotion: "surprised" 
  }
];