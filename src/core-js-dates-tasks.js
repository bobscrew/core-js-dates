/** ********************************************************************************************
 *                                                                                             *
 * Please read the following tutorial before implementing tasks:                               *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date       *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Representing_dates_times      *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl       *
 *                                                                                             *
 ********************************************************************************************* */

function dateToTimestamp(date) {
  return new Date(date).getTime();
}

function getTime(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function getDayName(date) {
  return new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
}

function getNextFriday(date) {
  const result = new Date(date);
  const day = result.getUTCDay();
  let diff = (5 - day + 7) % 7;
  if (diff === 0) diff = 7;
  result.setUTCDate(result.getUTCDate() + diff);
  return result;
}

function getCountDaysInMonth(month, year) {
  return new Date(year, month, 0).getDate();
}

function getCountDaysOnPeriod(dateStart, dateEnd) {
  const start = new Date(dateStart);
  const end = new Date(dateEnd);
  return Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
}

function isDateInPeriod(date, period) {
  const d = new Date(date);
  const start = new Date(period.start);
  const end = new Date(period.end);
  return d >= start && d <= end;
}

function formatDate(date) {
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  });
}

function getCountWeekendsInMonth(month, year) {
  const daysInMonth = new Date(year, month, 0).getDate();
  let count = 0;
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dow = new Date(year, month - 1, day).getDay();
    if (dow === 0 || dow === 6) count += 1;
  }
  return count;
}

function getWeekNumberByDate(date) {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
}

function getNextFridayThe13th(date) {
  const result = new Date(date);
  result.setDate(1);
  let found = false;
  while (!found) {
    if (result.getDay() === 5 && result.getDate() === 13 && result > date) {
      found = true;
    } else {
      result.setMonth(result.getMonth() + 1);
    }
  }
  return result;
}

function getQuarter(date) {
  return Math.floor(date.getMonth() / 3) + 1;
}

function getWorkSchedule(period, countWorkDays, countOffDays) {
  const parse = (s) => {
    const [d, m, y] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
  };
  const fmt = (d) => {
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
  };
  const start = parse(period.start);
  const end = parse(period.end);
  const cycle = countWorkDays + countOffDays;
  const result = [];
  let dayIndex = 0;
  const current = new Date(start);
  while (current <= end) {
    if (dayIndex % cycle < countWorkDays) {
      result.push(fmt(current));
    }
    current.setDate(current.getDate() + 1);
    dayIndex += 1;
  }
  return result;
}

function isLeapYear(date) {
  const year = date.getFullYear();
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

module.exports = {
  dateToTimestamp,
  getTime,
  getDayName,
  getNextFriday,
  getCountDaysInMonth,
  getCountDaysOnPeriod,
  isDateInPeriod,
  formatDate,
  getCountWeekendsInMonth,
  getWeekNumberByDate,
  getNextFridayThe13th,
  getQuarter,
  getWorkSchedule,
  isLeapYear,
};
