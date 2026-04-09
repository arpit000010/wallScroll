import React from 'react';
import { cn } from '../../utils/cn';
import { isSameDay, isDateInRange } from '../../utils/dateHelpers';
import { motion } from 'motion/react';

export const DayCell = ({ day, range, onClick, hasNote, themeColor = '#3b82f6' }) => {
  const isStart = range.start && isSameDay(day.date, range.start);
  const isEnd = range.end && isSameDay(day.date, range.end);
  const inRange = isDateInRange(day.date, range.start, range.end);
  
  const isSelected = isStart || isEnd;

  return (
    <div
      onClick={() => onClick(day.date)}
      className={cn(
        "relative h-16 md:h-24 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 group",
        !day.isCurrentMonth && "opacity-20",
        inRange && !isSelected && "bg-zinc-50"
      )}
      style={{
        backgroundColor: isSelected ? themeColor : inRange ? `${themeColor}15` : undefined,
        borderTopLeftRadius: isStart ? '12px' : undefined,
        borderBottomLeftRadius: isStart ? '12px' : undefined,
        borderTopRightRadius: isEnd ? '12px' : undefined,
        borderBottomRightRadius: isEnd ? '12px' : undefined,
      }}
    >
      {/* Range Background for middle cells */}
      {inRange && !isSelected && (
        <div className="absolute inset-0" style={{ backgroundColor: `${themeColor}10` }} />
      )}

      <motion.span
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={cn(
          "relative z-10 text-lg md:text-2xl font-bold transition-colors",
          isSelected ? "text-white" : day.isToday ? "text-zinc-900" : "text-zinc-800",
          !day.isCurrentMonth && "font-normal"
        )}
        style={{ color: !isSelected && day.isToday ? themeColor : undefined }}
      >
        {day.date.getDate()}
      </motion.span>

      {day.isToday && !isSelected && (
        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: themeColor }} />
      )}

      {hasNote && (
        <div className={cn(
          "absolute bottom-2 w-1 h-1 rounded-full",
          isSelected ? "bg-white/60" : "bg-zinc-300"
        )} />
      )}

      {/* Hover effect */}
      <div className={cn(
        "absolute inset-0 border-2 border-transparent transition-all rounded-xl",
        !isSelected && "group-hover:border-zinc-200"
      )} />
    </div>
  );
};
