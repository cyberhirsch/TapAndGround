// Shows the next free group session: first Wednesday of the month, 19:00 in Berlin.
// Today still counts until the session has started.
function nextSession(now) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23' }).formatToParts(now).map(p => [p.type, Number(p.value)]));
  const firstWednesday = (year, month) => 1 + (3 - new Date(Date.UTC(year, month, 1)).getUTCDay() + 7) % 7;
  let year = parts.year, month = parts.month - 1;
  const day = firstWednesday(year, month);
  if (parts.day > day || (parts.day === day && parts.hour >= 19)) { month += 1; if (month > 11) { month = 0; year += 1; } }
  return new Date(Date.UTC(year, month, firstWednesday(year, month)));
}

const next = globalThis.document?.querySelector('[data-next-session]');
if (next) {
  const date = nextSession(new Date());
  const time = next.querySelector('time');
  time.dateTime = date.toISOString().slice(0, 10);
  time.textContent = date.toLocaleDateString(document.documentElement.lang === 'tr' ? 'tr-TR' : 'en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  next.hidden = false;
}
