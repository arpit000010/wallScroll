import { useState, useMemo } from 'react';
import { useDateRange } from './hooks/useDateRange';
import { useLocalStorage } from './hooks/useLocalStorage';
import { getDaysInMonth, MONTHS, formatDateRange } from './utils/dateHelpers';
import { Header } from './components/calendar/Header';
import { CalendarGrid } from './components/calendar/CalendarGrid';
import { HeroImage } from './components/ui/HeroImage';
import { NotesSection } from './components/ui/NotesSection';
import { DesktopView } from './components/layout/DesktopView';
import { MobileView } from './components/layout/MobileView';
import { motion, AnimatePresence } from 'motion/react';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80', // Nature
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80', // Mountains
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80', // Forest
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80', // Trees
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80', // Lake
  'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1200&q=80', // Bridge
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&q=80', // Valley
  'https://images.unsplash.com/photo-1433086566380-63d082692786?auto=format&fit=crop&w=1200&q=80', // Waterfall
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80', // Field
  'https://images.unsplash.com/photo-1475924156735-51138b2f0f67?auto=format&fit=crop&w=1200&q=80', // Beach
  'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&w=1200&q=80', // Rain
  'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?auto=format&fit=crop&w=1200&q=80', // Woods
];

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { range, handleDateClick } = useDateRange();
  const [notes, setNotes] = useLocalStorage('wallscroll-notes', []);

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();

  const themeColor = useMemo(() => {
    const colors = [
      '#3b82f6', // Jan - Blue
      '#ec4899', // Feb - Pink
      '#10b981', // Mar - Emerald
      '#f59e0b', // Apr - Amber
      '#8b5cf6', // May - Violet
      '#ef4444', // Jun - Red
      '#06b6d4', // Jul - Cyan
      '#f97316', // Aug - Orange
      '#84cc16', // Sep - Lime
      '#6366f1', // Oct - Indigo
      '#0ea5e9', // Nov - Sky
      '#d946ef', // Dec - Fuchsia
    ];
    return colors[month % colors.length];
  }, [month]);

  const days = useMemo(() => getDaysInMonth(year, month), [year, month]);
  
  const heroImage = useMemo(() => HERO_IMAGES[month % HERO_IMAGES.length], [month]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const addNote = (content) => {
    const newNote = {
      id: crypto.randomUUID(),
      content,
      date: range.start ? formatDateRange(range.start, range.end) : undefined,
      createdAt: Date.now(),
    };
    setNotes([newNote, ...notes]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const calendarContent = (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${month}-${year}`}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
        className="flex-1 flex flex-col"
      >
        <Header
          month={month}
          year={year}
          onPrev={handlePrevMonth}
          onNext={handleNextMonth}
        />
        <CalendarGrid
          days={days}
          range={range}
          onDateClick={handleDateClick}
          notes={notes}
          themeColor={themeColor}
        />
      </motion.div>
    </AnimatePresence>
  );

  const heroContent = (
    <HeroImage
      src={heroImage}
      alt={`${MONTHS[month]} background`}
      month={MONTHS[month]}
      year={year}
      className="h-full w-full"
    />
  );

  const notesContent = (
    <NotesSection
      notes={notes}
      onAddNote={addNote}
      onDeleteNote={deleteNote}
      currentRange={range}
      themeColor={themeColor}
    />
  );

  return (
    <div className="min-h-screen bg-zinc-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <DesktopView
        hero={heroContent}
        calendar={calendarContent}
        notes={notesContent}
      />
      <MobileView
        hero={heroContent}
        calendar={calendarContent}
        notes={notesContent}
      />
    </div>
  );
}
