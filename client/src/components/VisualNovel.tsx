import { MAIN_STORY, type StoryNode } from '../data/story';
import { useGame } from '../context/GameContext';

interface VisualNovelProps {
  onBackToMenu?: () => void; // Made optional for safety
}

export default function VisualNovel({ onBackToMenu }: VisualNovelProps) {
  const { state, advanceStory } = useGame();
  
  const index = state.currentStoryIndex;
  const currentNode: StoryNode = MAIN_STORY[index];

  // --- NEW LOGIC: Background Persistence ---
  // Look at the story so far (slice) and find the last node that had a background.
  const activeBackgroundNode = MAIN_STORY
    .slice(0, index + 1)
    .reverse()
    .find(node => node.background);

  const currentBackground = activeBackgroundNode?.background;
  // -----------------------------------------

  const handleClick = () => {
    if (index < MAIN_STORY.length - 1) {
      advanceStory();
    } else {
      if (onBackToMenu) onBackToMenu();
    }
  };

  if (!currentNode) return <div>End of Story</div>;

  const bgStyle = currentBackground 
    ? { backgroundImage: `url(/assets/backgrounds/${currentBackground})` }
    : {};

  // Helper: Only render sprite if the character AND the specific sprite image exist
  const spriteUrl = currentNode.character?.sprites[currentNode.emotion || 'default'];

  return (
    <div className="vn-container" onClick={handleClick} style={bgStyle}>
      
      {/* Character Layer */}
      <div className="character-layer">
        {currentNode.character && spriteUrl && (
          <img 
            src={spriteUrl} 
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

      {/* Menu Button (Top Right) */}
      <button 
         style={{ 
           position: 'absolute', 
           top: 20, 
           right: 20, 
           zIndex: 100,
           padding: '10px 20px',
           cursor: 'pointer',
           backgroundColor: 'rgba(0,0,0,0.5)',
           color: 'white',
           border: '1px solid #c5a059'
         }} 
         onClick={(e) => { 
           e.stopPropagation(); 
           if(onBackToMenu) onBackToMenu(); 
         }}
       >
         Menu
       </button>
    </div>
  );
}