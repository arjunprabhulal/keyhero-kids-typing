# KeyHero: Kids Edition

A typing practice app I built for my kids. KeyHero turns keyboard practice into a game, with themed lessons, live stats, and small rewards that keep young learners engaged.

Built with a single one-shot prompt in [Google AI Studio](https://aistudio.google.com/).

**Try it live:** [keyhero-kids-typing.vercel.app](https://keyhero-kids-typing.vercel.app)

![KeyHero demo](assets/kids-typing-app.gif)

## Features

- **Themed lessons.** Kids can practice with Home Row Drills, Full Key Drills, Kid Jokes and Riddles, Animal Fun Facts, and Space Adventures.
- **Difficulty levels.** Lessons are grouped into Easy, Medium, and Hard so kids can progress at their own pace.
- **Timed challenges and free practice.** Choose a 1, 2, 3, or 5 minute challenge, or practice with no timer.
- **Live stats.** Words per minute, accuracy, and streaks update as you type.
- **Visual themes and sounds.** Multiple color themes (Studio, Galaxy, Candy, Jungle, Cyber) and mechanical keyboard switch sounds.
- **Leaderboard and badges.** Progress tracking and achievements to celebrate improvement.

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- Motion for animations
- canvas-confetti for celebrations

## Getting Started

Requires Node.js 18 or later (or Bun).

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The app runs at http://localhost:3000.

## Building for Production

```bash
npm run build
```

The optimized build is written to the `dist` directory. Preview it locally with:

```bash
npm run preview
```

## License

This is a personal project. Feel free to fork it and adapt it for your own kids.
