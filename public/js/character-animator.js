// Character Animation Module - Spritesheet based
class CharacterAnimator {
  constructor() {
    this.container = document.getElementById('character-container');
    this.currentCharacter = null;
    this.isAnimating = false;
    this.isPlaying = false;
    
    // Add style for animations
    this.addStyles();
  }

  // Add CSS animations dynamically
  addStyles() {
    if (document.getElementById('character-animator-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'character-animator-styles';
    style.innerHTML = `
      .character {
        width: 100%;
        height: 100%;
        background-repeat: no-repeat;
        background-size: 4800px 100%;
        background-position: 0 center;
      }

      .character.idle {
        animation: idle 1.2s steps(8) infinite;
      }

      .character.coucou {
        animation: idle 0.5s steps(8) infinite;
      }

      @keyframes idle {
        from { background-position: -50px 0; }
        to   { background-position: -4850px 0; } 
      }

      .character-container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 300px;
      }
    `;
    document.head.appendChild(style);
  }

  // Show character in neutral state
  showCharacter(characterName = 'lelio') {
    if (!this.container) return;
    
    this.currentCharacter = characterName.toUpperCase();
    this.container.innerHTML = '';
    
    const charDiv = document.createElement('div');
    charDiv.className = 'character idle';
    charDiv.style.backgroundImage = `url('/img/characters/${this.currentCharacter}.png')`;
    
    this.container.appendChild(charDiv);
  }

  // Play coucou animation
  playAnimation(characterName = null) {
    if (!this.container || this.isAnimating) return;
    
    if (characterName) {
      this.currentCharacter = characterName.toUpperCase();
    }
    
    if (!this.currentCharacter) return;
    
    this.isAnimating = true;
    
    const charDiv = this.container.querySelector('.character');
    if (!charDiv) return;
    
    // Switch to COUCOU variant with faster animation
    charDiv.className = 'character coucou';
    charDiv.style.backgroundImage = `url('/img/characters/${this.currentCharacter}COUCOU.png')`;
    
    // After animation completes (0.5s * 1 cycle), switch back to idle
    setTimeout(() => {
      charDiv.className = 'character idle';
      charDiv.style.backgroundImage = `url('/img/characters/${this.currentCharacter}.png')`;
      this.isAnimating = false;
    }, 500);
  }

  // Hide character
  hideCharacter() {
    if (this.container) {
      this.container.innerHTML = '';
      this.currentCharacter = null;
    }
  }
}
