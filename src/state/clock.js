const zone = { timeZone: 'Asia/Kolkata' };
const weekday = new Intl.DateTimeFormat('en-GB', { ...zone, weekday: 'long' });
const date = new Intl.DateTimeFormat('en-GB', { ...zone, day: '2-digit', month: 'long', year: 'numeric' });
const menuDate = new Intl.DateTimeFormat('en-GB', { ...zone, weekday: 'short', day: 'numeric', month: 'short' });
const time = new Intl.DateTimeFormat('en-GB', { ...zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

export function clockParts(value) {
  return {
    day: weekday.format(value).toUpperCase(),
    date: date.format(value).toUpperCase(),
    menuDate: menuDate.format(value),
    time: time.format(value),
  };
}
