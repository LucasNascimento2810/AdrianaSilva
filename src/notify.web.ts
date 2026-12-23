import { dayKey, shift } from './calendar';

export async function setReminder(value?: string) {
  if (!value) return;
  const [hour, minute] = value.split(':').map(Number);
  const now = new Date(),
    start = new Date(now);
  start.setHours(hour, minute, 0, 0);
  const day = start > now ? dayKey(now) : shift(dayKey(now), 1);
  const file = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mooo Babys//Rotina//PT-BR',
    'BEGIN:VEVENT',
    'UID:rotina-diaria@mooo.local',
    'DTSTAMP:' +
      now
        .toISOString()
        .replace(/[-:]/g, '')
        .replace(/\.\d+Z/, 'Z'),
    'DTSTART:' + day.replace(/-/g, '') + 'T' + value.replace(':', '') + '00',
    'DURATION:PT10M',
    'RRULE:FREQ=DAILY',
    'SUMMARY:Mooo Babys - Hora de brincar',
    'BEGIN:VALARM',
    'TRIGGER:PT0M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Veja a rotina de hoje',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([file], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mooo-Babys-rotina.ics';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
