# 猜數字遊戲 (Number Guessing Game)

## Overview

A Chinese number guessing game built with vanilla HTML, CSS, and JavaScript. The application provides a clean, modern interface where players can select from three difficulty levels (1-100, 1-500, 1-1000) and attempt to guess a randomly generated number. The game features a scoring system based on the number of attempts and provides real-time feedback to guide players toward the correct answer.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Built with vanilla JavaScript using a class-based architecture
- **Screen Management**: Uses CSS classes to show/hide different game screens (difficulty selection, game play, results)
- **Event-Driven Design**: Centralized event handling through the `bindEventListeners()` method
- **State Management**: Game state maintained within the `NumberGuessingGame` class with properties for difficulty, score, attempts, and target number

### Component Structure
- **Game Controller**: `NumberGuessingGame` class manages all game logic and state
- **UI Components**: Modular screen sections (difficulty selection, game interface, results display)
- **Styling**: CSS3 with modern features including gradients, shadows, and responsive design
- **User Input**: Number input validation and keyboard event handling (Enter key support)

### Game Logic
- **Difficulty System**: Three predefined ranges with corresponding score multipliers
- **Scoring Algorithm**: Base score of 1000 points decreased by attempts, with difficulty-based adjustments
- **Feedback System**: Dynamic hint generation based on guess proximity to target
- **Game Flow**: Linear progression from difficulty selection → gameplay → results → replay options

### Design Patterns
- **Module Pattern**: Encapsulated game logic within a single class
- **Observer Pattern**: Event listeners for user interactions
- **State Machine**: Screen transitions managed through visibility toggles
- **Configuration Object**: Difficulty settings stored as data attributes and mapped objects

## External Dependencies

### Core Technologies
- **HTML5**: Semantic markup with modern input types
- **CSS3**: Advanced styling with flexbox, gradients, and animations
- **Vanilla JavaScript ES6+**: Class syntax, arrow functions, template literals

### Browser APIs
- **DOM API**: Element selection, event handling, and content manipulation
- **Math API**: Random number generation for game targets
- **Local Storage**: Potential for future high score persistence (architecture ready)

### Fonts and Assets
- **System Fonts**: Segoe UI font stack for cross-platform compatibility
- **Unicode Emojis**: Game icons and visual elements (🎯, 🎉, 😅)

No external frameworks, libraries, or third-party services are currently integrated, making this a lightweight, dependency-free application.