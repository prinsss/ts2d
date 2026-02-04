import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';

dayjs.extend(utc);
dayjs.extend(timezone);

export function timestampToDate(
  timestamp: number,
  tz: string = Intl.DateTimeFormat().resolvedOptions().timeZone,
  format: string = 'YYYY/MM/DD HH:mm:ss ZZ',
): string {
  return dayjs(timestamp).tz(tz).format(format);
}

// CLI
if (import.meta.main) {
  const tz =
    process.env.TZ || process.env.TIMEZONE || Intl.DateTimeFormat().resolvedOptions().timeZone;
  const format = process.env.DATE_FORMAT || 'YYYY/MM/DD HH:mm:ss ZZ';
  const timestamp = process.argv[2];

  // Use current timestamp if no argument provided
  const ts = timestamp ? parseInt(timestamp, 10) : Date.now();

  if (isNaN(ts)) {
    console.error('Error: Invalid timestamp');
    process.exit(1);
  }

  const result = timestampToDate(ts, tz, format);
  console.log(result);
}
