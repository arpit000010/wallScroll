# wallScroll | Interactive Wall Calendar

A beautiful, minimalist, and interactive wall calendar application built with React and Tailwind CSS. **wallScroll** combines the aesthetic of a physical wall calendar with the functionality of a digital planner.

## ✨ Features

- **Interactive Calendar Grid**: Click to select single dates or drag/double-click to select date ranges.
- **Dynamic Theming**: The application's accent color changes automatically every month to match the seasonal vibe.
- **Visual Hero Images**: Each month features a high-quality, curated background image that sets the mood.
- **Memo System**: Add notes and reminders associated with specific dates or ranges.
- **Persistent Storage**: Your notes are automatically saved to your browser's local storage, so they're there when you return.
- **Smooth Animations**: Powered by `motion` for fluid month transitions and interactive elements.
- **Fully Responsive**: Optimized for both desktop "wall" view and mobile "pocket" view.

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📂 Project Structure

```text
src/
├── components/
│   ├── calendar/      # Calendar-specific components (Grid, Day, Header)
│   ├── layout/        # Responsive view wrappers (Desktop, Mobile)
│   └── ui/            # Reusable UI elements (Buttons, Hero, Notes)
├── hooks/             # Custom React hooks (LocalStorage, DateRange)
├── utils/             # Helper functions (Date logic, Class merging)
├── App.jsx            # Main application logic
└── main.jsx           # Entry point
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd wallscroll
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage

- **Navigation**: Use the arrow buttons in the header to move between months.
- **Selecting Dates**:
    - Click a day to select it.
    - Click another day to create a range.
    - Click the same day again to clear the selection.
- **Adding Memos**: Type your note in the "Memos" section and click the "+" button. If a date or range is selected, the note will be tagged with that date.
- **Deleting Memos**: Hover over a note and click the trash icon to remove it.

## 📄 License

This project is open-source and available under the MIT License.
