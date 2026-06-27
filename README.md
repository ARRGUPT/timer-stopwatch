# Timer & Stopwatch

A modern, interactive React-based Timer and Stopwatch application built with Vite. Switch between a countdown timer and a stopwatch with an intuitive interface.

## ✨ Features

- **Timer Mode**: Set a countdown timer with quick-add buttons for common durations
  - Default 10-second timer
  - Add time in 30-second, 1-minute, and 5-minute increments
  - Play/pause and reset controls
  - Display in MM:SS format

- **Stopwatch Mode**: Track elapsed time with precision
  - Continuous time tracking starting from 00:00
  - Sub-second precision (centiseconds)
  - Play/pause and reset controls
  - Display in MM:SS.CS format

- **Easy Navigation**: Seamlessly switch between Timer and Stopwatch modes with tab buttons

- **Responsive Design**: Clean, modern UI with visual feedback for active states

## 🛠️ Tech Stack

- **React 19** - UI framework
- **Vite** - Fast build tool and dev server
- **CSS3** - Styling and animations
- **JavaScript ES6+** - Modern JavaScript

## 📦 Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd timer-stopwatch
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in your terminal).

## 🚀 Usage

### Timer

1. Click the "✓ Timer" tab to switch to timer mode
2. View the current countdown time
3. Use the +0:30, +1:00, or +5:00 buttons to add time
4. Click the play button (▶) to start the countdown
5. Click the pause button (Ⅱ) to pause the countdown
6. Click the reset button (↻) to reset to the initial time

### Stopwatch

1. Click the "◷ Stopwatch" tab to switch to stopwatch mode
2. Click the play button (▶) to start tracking time
3. Click the pause button (Ⅱ) to pause
4. Click the reset button (↻) to reset the timer to 00:00

## 📁 Project Structure

```
timer-stopwatch/
├── src/
│   ├── components/
│   │   ├── Timer.jsx       # Timer component with countdown functionality
│   │   └── Stopwatch.jsx   # Stopwatch component with elapsed time tracking
│   ├── App.jsx             # Main app component with mode switching
│   ├── App.css             # App styling
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── index.html              # HTML template
├── package.json            # Project dependencies
├── vite.config.js          # Vite configuration
├── eslint.config.js        # ESLint configuration
└── README.md               # This file
```

## 📜 Available Scripts

- `npm run dev` - Start the development server with hot module replacement (HMR)
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## 🎨 Customization

### Change Default Timer Duration

Edit `src/components/Timer.jsx`:

```javascript
const INITIAL_TIME = 10; // Change this value (in seconds)
```

### Add More Quick-Add Buttons

Edit `src/components/Timer.jsx` and add more buttons in the `add-buttons` section with different time increments.

## 🔧 Development

To work on this project:

1. All component files are in `src/components/`
2. Styling is located in `src/App.css` and `src/index.css`
3. The main app logic is in `src/App.jsx`
4. Use `npm run lint` to check for code quality issues

## 📝 License

This project is open source and available under the MIT License.

## 💡 Future Enhancements

- Add sound notifications when timer completes
- Add lap functionality to stopwatch
- Keyboard shortcuts for play/pause/reset
- Save timer presets
- Dark mode theme
