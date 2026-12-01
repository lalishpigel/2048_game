# 2048 – Computer Games

A small browser game site built with plain HTML, CSS and JavaScript. It includes a playable version of **2048**, a sign-up / log-in system, and a home page that lists the games. No frameworks, no build step, no server.

<!-- Add a screenshot here, e.g.: ![Game screenshot](screenshots/game.png) -->

## Features

- **2048 game** on a 4×4 board, controlled with the arrow keys
- **Score and best score** displayed during the game
- **Win screen** when you reach the 2048 tile, and a **Game Over screen** when no moves are left, both with sound effects
- **Sign up / log in** with username, email and password (password must be at least 10 characters)
- **Personal progress:** each player's best score and highest tile are saved
- **Instructions page** explaining the goal and the controls (in Hebrew)
- **Home page** with Pacman and XO placeholders marked "under construction"

## Getting started

No installation is needed.

1. Download or clone the repository:
   ```bash
   git clone <repo-url>
   cd <repo-folder>
   ```
2. Open `html/home.html` in your browser.

If your browser blocks something when opening the file directly, run a small local server instead:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/html/home.html`.

## How to play

1. On the home page, choose **Sign up** to create an account, or **Log in** if you already have one.
2. Click the **2048** tile on the home page.
3. Use the arrow keys (↑ ↓ ← →) to slide all tiles in that direction.
4. When two tiles with the same number touch, they merge into one tile with their sum.
5. Reach the **2048** tile to win. The game is over when the board is full and no tiles can merge.

Tip: keep your biggest tile in a corner.

Buttons in the game: **Restart** starts a new game, **Instructions** opens the rules, **Home** returns to the home page, and **Log out** ends your session.

## How it works

The project has no backend. Everything runs in the browser and is stored in `localStorage`:

| Key | Content |
|---|---|
| `users` | List of all registered users: `id`, `name`, `email`, `password`, `highscore`, `highvalue` |
| `currentUser` | The user who is currently logged in |

- **Sign up** (`sign_in.js`) checks that the email is not already used, that the password has at least 10 characters, and that the two passwords match. It then saves the new user and moves to the instructions page.
- **Log in** (`log_in.js`) looks for a user whose username, email and password all match, then opens the game.
- **Game** (`game.js`) keeps the board as a 4×4 array. Each move slides every row or column towards the chosen wall and merges equal neighbours once. After a move that changed the board, a new tile (2 with 90% chance, 4 with 10%) appears in a random empty cell. The best score and highest tile are saved after every move.
- If nobody is logged in, the game page redirects to the log-in page.

## Project structure

```text
html/         home, sign up, log in, instructions, game and "unavailable" pages
css/          styles for each page
javascript/   game logic, sign up, log in and home page scripts
pic/          images and icons
audio/        win and game-over sounds used by the game
sounds/       additional sound files (currently unused)
```

## Limitations

- **Not a real authentication system.** Accounts and passwords are stored unencrypted in the browser's `localStorage`. This is meant for learning and demonstration only, so do not use a real password.
- Data is saved per browser and per device. Clearing the browser data deletes all accounts and scores.
- Only 2048 is playable. Pacman and XO are placeholders.
- The game is controlled with a keyboard only, so there is no touch or swipe support yet.

## Ideas for the future

- Swipe support for phones
- A leaderboard page
- A real backend for accounts, with hashed passwords
- Pacman and XO games

## Credits

- The game idea is based on **2048** by Gabriele Cirulli (MIT License).
- Sound effects: <!-- add source and license for each sound file -->
- Images: <!-- add source and license for each image -->

## License

<!-- Choose a license (for example MIT) and add a LICENSE file to the repository. -->
