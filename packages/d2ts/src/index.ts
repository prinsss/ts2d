import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';

dayjs.extend(utc);
dayjs.extend(timezone);

export function dateToTimestamp(
  dateString: string,
  tz: string = Intl.DateTimeFormat().resolvedOptions().timeZone,
): number {
  // Check for timezone offset (e.g., +0800, -0500, +08:00, -05:00, Z)
  const hasTimezoneOffset = /[+-]\d{2}:?\d{2}|Z$/i.test(dateString.trim());

  if (hasTimezoneOffset) {
    return dayjs(dateString).valueOf();
  } else {
    return dayjs.tz(dateString, tz).valueOf();
  }
}

// CLI
if (import.meta.main) {
  const tz =
    process.env.TZ || process.env.TIMEZONE || Intl.DateTimeFormat().resolvedOptions().timeZone;
  const dateString = process.argv[2];

  // Use current time if no argument provided
  const timestamp = dateString ? dateToTimestamp(dateString, tz) : Date.now();

  if (isNaN(timestamp)) {
    console.error('Error: Invalid date');
    process.exit(1);
  }

  console.log(timestamp);
}
