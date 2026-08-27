// Shared month-grid math for the small CalendarWidget and the full CalendarPage,
// so the two never drift apart.

// Build the 7-column cell grid for a month: trailing days of the previous month,
// the month itself, then leading days of the next month to fill the final week.
// Each cell is { day, muted, date } where `date` is a local Date.
export function buildMonthCells(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const previousMonthDays = new Date(year, month, 0).getDate();
  const cells = [];

  for (let day = firstDay - 1; day >= 0; day -= 1) {
    cells.push({ day: previousMonthDays - day, muted: true, date: new Date(year, month - 1, previousMonthDays - day) });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ day, muted: false, date: new Date(year, month, day) });
  }

  while (cells.length % 7 !== 0) {
    const last = cells[cells.length - 1].date;
    cells.push({ day: last.getDate() + 1, muted: true, date: new Date(last.getFullYear(), last.getMonth(), last.getDate() + 1) });
  }

  return cells;
}

// Local-time "Y-M-D" key — for calendar cells and comparing against "today".
export function localDayKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

// UTC "Y-M-D" key — for task dueDates. A due date chosen in an <input type="date">
// ("YYYY-MM-DD") is stored as UTC midnight of that day, so reading UTC parts
// recovers the intended day. Using local parts (or toDateString) would shift the
// task to the previous day in negative-UTC timezones.
export function utcDayKey(date) {
  return `${date.getUTCFullYear()}-${date.getUTCMonth()}-${date.getUTCDate()}`;
}

// Format a (local) Date as the "YYYY-MM-DD" value an <input type="date"> expects.
export function toDateInputValue(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
