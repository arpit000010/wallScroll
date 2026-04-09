import { DayCell } from './DayCell';
import { DAYS_OF_WEEK, isSameDay } from '../../utils/dateHelpers';
import { motion } from 'motion/react';

export const CalendarGrid = ({ days, range, onDateClick, notes, themeColor }) => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-7 mb-4">
        {DAYS_OF_WEEK.map((day) => (
          <div key={day} className="text-center text-[10px] font-black tracking-widest text-zinc-400 py-2">
            {day}
          </div>
        ))}
      </div>
      
      <motion.div 
        layout
        className="grid grid-cols-7 gap-px bg-zinc-100 border border-zinc-100 rounded-2xl overflow-hidden shadow-sm"
      >
        {days.map((day, idx) => {
          const hasNote = notes.some(note => note.date && isSameDay(new Date(note.date), day.date));
          return (
            <DayCell
              key={idx}
              day={day}
              range={range}
              onClick={onDateClick}
              hasNote={hasNote}
              themeColor={themeColor}
            />
          );
        })}
      </motion.div>
    </div>
  );
};
