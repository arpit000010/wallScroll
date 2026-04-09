import { useState, useCallback } from 'react';
import { isSameDay } from '../utils/dateHelpers';

export function useDateRange() {
  const [range, setRange] = useState({ start: null, end: null });

  const handleDateClick = useCallback((date) => {
    setRange((prev) => {
      // First click: Set start, reset end
      if (!prev.start || (prev.start && prev.end)) {
        return { start: date, end: null };
      }

      // Second click:
      // If same day, reset
      if (isSameDay(prev.start, date)) {
        return { start: null, end: null };
      }

      // If before start, make it the new start
      if (date < prev.start) {
        return { start: date, end: null };
      }

      // If after start, set it as end
      return { ...prev, end: date };
    });
  }, []);

  const resetRange = useCallback(() => {
    setRange({ start: null, end: null });
  }, []);

  return { range, handleDateClick, resetRange };
}
