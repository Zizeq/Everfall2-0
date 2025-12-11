import { useState } from 'react';
// 1. Import the real story and type
import { MAIN_STORY, type StoryNode } from '../data/story';

export default function VisualNovel() {
  const [index, setIndex] = useState(0);
  
  // 2. Use MAIN_STORY instead of TEST_SCRIPT
  const currentNode: StoryNode = MAIN_STORY[index];

  const nextSlide = () => {
    if (index < MAIN_STORY.length - 1) {
      setIndex(index + 1);
    }
  };

  // Safe check to ensure we have a node to render
  if (!currentNode) return <div>End of Story</div>;

  // 3. Helper to resolve the background URL
  // If the node has a background, use it. If not, don't change anything (transparency).
  const bgStyle = currentNode.background 
    ? { backgroundImage: `url(/assets/backgrounds/${currentNode.background})` }
    : {};

  return (
    <div 
      className="vn-container" 
      onClick={nextSlide}
      style={bgStyle}
    >
      {/* Character Layer */}
      <div className="character-layer">
        {currentNode.character && (
          <img 
            // 4. Fallback logic: If 'happy' doesn't exist, try 'default'
            src={currentNode.character.sprites[currentNode.emotion || 'default']} 
            alt={currentNode.character.name}
            className="character-sprite"
          />
        )}
      </div>

      {/* Dialogue Box */}
      <div className="dialogue-box">
        {currentNode.character && (
          <div 
            className="name-tag" 
            style={{ backgroundColor: currentNode.character.color }}
          >
            {currentNode.character.name}
          </div>
        )}
        <p className="dialogue-text">{currentNode.text}</p>
      </div>
    </div>
  );
}