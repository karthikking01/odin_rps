# Rock Paper Scissors (The Odin Project)

A simple Rock–Paper–Scissors game built with HTML, CSS, and JavaScript for The Odin Project Foundations course.

## Features
- Emoji-based choices: rock 🪨, paper 📰, scissors ✂️
- Enter your name and play against the computer
- Clear round result announcements
- Live scoreboard updates
- “Previous Round” display with your choice vs. CPU choice

## How To Play
1. Open the app.
2. Enter your name and click Start.
3. Click Rock, Paper, or Scissors.
4. The computer picks randomly; the scoreboard updates after each round.

## Tech Stack
- HTML: structure and UI
- CSS: basic styling (see `style.css`)
- JavaScript: game logic and DOM updates (`script.js`)

## Project Structure
```
odin_rps/
	index.html
	script.js
	style.css
	README.md
	LICENSE
```

## Run Locally
You can open `index.html` directly in your browser, or serve the folder with a simple local server (recommended):

```bash
# From the project folderFOundations
python3 -m http.server 5500
# Then open http://localhost:5500/odin_rps/index.html
```

If you use VS Code, the “Live Server” extension is a convenient option.

## Implementation Notes
- Script is loaded as a module for clean scoping (`type="module"`).
- DOM is updated for both choices and scores after each round.
- Winning logic compares the two picks with a concise set-based approach.

## Possible Improvements
- Best-of-N match mode and reset button
- Animations and better styling
- Keyboard controls (R/P/S keys)
- Accessibility polish (focus states, ARIA labels)

## Acknowledgments
- Built as part of The Odin Project Foundations: https://www.theodinproject.com/paths/foundations/courses/foundations

## License
See `LICENSE` for details.