export interface KitchenStatus {
  isOpen: boolean;
  statusText: string;
  todaySchedule: string;
  currentDayName: string;
}

export function getHalifaxDate(): { dayIndex: number; hour: number; minute: number; dayName: string } {
  // Use Intl.DateTimeFormat to get time in America/Halifax
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Halifax',
    weekday: 'long',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  });

  const parts = formatter.formatToParts(now);
  let dayName = '';
  let hour = 0;
  let minute = 0;

  for (const part of parts) {
    if (part.type === 'weekday') dayName = part.value;
    if (part.type === 'hour') hour = parseInt(part.value, 10);
    if (part.type === 'minute') minute = parseInt(part.value, 10);
  }

  // Map weekday to index (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayIndex = weekdays.indexOf(dayName);

  return { dayIndex, hour, minute, dayName };
}

export function getKitchenStatus(): KitchenStatus {
  const { dayIndex, hour, minute, dayName } = getHalifaxDate();

  // Mon–Fri is dayIndex 1 to 5
  const isWeekday = dayIndex >= 1 && dayIndex <= 5;
  const currentMinutes = hour * 60 + minute;
  const openMinutes = 10 * 60; // 10:00 AM
  const closeMinutes = 22 * 60; // 10:00 PM (22:00)

  let isOpen = false;
  let todaySchedule = 'Closed Today';

  if (isWeekday) {
    todaySchedule = '10:00 AM – 10:00 PM';
    if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
      isOpen = true;
    }
  }

  const statusText = isOpen ? 'Open Now' : 'Closed Now';

  return {
    isOpen,
    statusText,
    todaySchedule,
    currentDayName: dayName,
  };
}
