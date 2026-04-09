export const DAYS_OF_WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export const MONTHS = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
];

export function getDaysInMonth(year, month) {
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  
  const days = [];
  
  // Padding from previous month
  // Adjusting for Monday start (0=Sun, 1=Mon... 6=Sat)
  // We want Mon=0, Tue=1... Sun=6
  let firstDayIdx = firstDayOfMonth.getDay() - 1;
  if (firstDayIdx === -1) firstDayIdx = 6; // Sunday
  
  const prevMonthLastDay = new Date(year, month, 0);
  for (let i = firstDayIdx - 1; i >= 0; i--) {
    const d = new Date(year, month - 1, prevMonthLastDay.getDate() - i);
    days.push({
      date: d,
      isCurrentMonth: false,
      isToday: isSameDay(d, new Date())
    });
  }
  
  // Current month days
  for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
    const d = new Date(year, month, i);
    days.push({
      date: d,
      isCurrentMonth: true,
      isToday: isSameDay(d, new Date())
    });
  }
  
  // Padding from next month to fill 42 days (6 weeks)
  const remainingDays = 42 - days.length;
  for (let i = 1; i <= remainingDays; i++) {
    const d = new Date(year, month + 1, i);
    days.push({
      date: d,
      isCurrentMonth: false,
      isToday: isSameDay(d, new Date())
    });
  }
  
  return days;
}

export function isSameDay(d1, d2) {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

export function isDateInRange(date, start, end) {
  if (!start || !end) return false;
  const d = new Date(date).setHours(0, 0, 0, 0);
  const s = new Date(start).setHours(0, 0, 0, 0);
  const e = new Date(end).setHours(0, 0, 0, 0);
  
  const min = Math.min(s, e);
  const max = Math.max(s, e);
  
  return d >= min && d <= max;
}

export function formatDateRange(start, end) {
  if (!start) return '';
  if (!end) return start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  
  const s = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const e = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  
  if (start.getFullYear() !== end.getFullYear()) {
    return `${s}, ${start.getFullYear()} - ${e}, ${end.getFullYear()}`;
  }
  return `${s} - ${e}`;
}
