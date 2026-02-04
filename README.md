# Wordle-Clone: Premium Word Challenge
**A high-fidelity, polished recreation of the viral word puzzle game.**

## Project Philosophy
Building a simple game is easy; building a *premium* experience is hard. This **Wordle-Clone** focuses on the nuances of **UI/UX design**, including smooth transitions, haptic-style visual feedback, and a responsive glassmorphism aesthetic. It demonstrates mastery of **Vanilla JavaScript** and **CSS animations**.

## Key Features
- **Dynamic Animations**: Hand-crafted CSS transitions for letter flipping and row shaking.
- **Adaptive Difficulty**: Uses a curated dictionary of 2,500+ common English words for fair gameplay.
- **Responsive Layout**: Designed for mobile-first play without compromising the desktop experience.
- **Glassmorphism UI**: A modern, translucent look with depth and subtle shadows.

## Tech Stack
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

- **Vanilla JavaScript**: Game logic, state management, and DOM manipulation.
- **CSS3 Variables**: For easy skinning and dark-mode support.
- **HTML5 Canvas**: (Optional) used for victory particle effects.

## How I Built This / Challenges

### Synchronizing Animations
Ensuring the "flip" animation perfectly matches the timing of the color change in the DOM required precise use of `setTimeout` and CSS `transition-delay` logic.

### Virtual Keyboard Sync
Mapping physical keyboard inputs to the on-screen virtual keyboard seamlessly, including handling of "Enter" and "Backspace" across different device types.

## Quick Start

### Prerequisites
- Any modern web browser.

### Installation & Run
```bash
# Clone the repository
git clone https://github.com/yourusername/antigravity-opencode.git
cd wordle-clone

# Open the game
# (No build process required)
# Just open index.html in your browser
```

### Usage
1. Guess the 5-letter word in 6 tries.
2. Green = Correct letter, correct spot.
3. Yellow = Correct letter, wrong spot.
4. Grey = Letter not in the word.

## Project Structure
```
wordle-clone/
├── index.html   # Main game structure
├── styles.css   # Premium styling and animations
├── script.js    # Core game engine
└── words.js     # Word database
```

## Contributing
Feel free to submit PRs for localizations or new animation styles.

---