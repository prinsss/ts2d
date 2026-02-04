import { expect, test, describe } from 'bun:test';
import { timestampToDate } from './index';

describe('timestampToDate', () => {
  test('converts timestamp to date with default format', () => {
    const result = timestampToDate(1669611660000, 'Asia/Shanghai');
    expect(result).toBe('2022/11/28 13:01:00 +0800');
  });

  test('converts timestamp to date with UTC timezone', () => {
    const result = timestampToDate(1669611660000, 'UTC');
    expect(result).toBe('2022/11/28 05:01:00 +0000');
  });

  test('converts timestamp to date with custom format', () => {
    const result = timestampToDate(1669611660000, 'Asia/Shanghai', 'YYYY-MM-DD HH:mm:ss');
    expect(result).toBe('2022-11-28 13:01:00');
  });

  test('converts timestamp to date with America/New_York timezone', () => {
    const result = timestampToDate(1669611660000, 'America/New_York');
    expect(result).toBe('2022/11/28 00:01:00 -0500');
  });

  test('handles epoch timestamp (0)', () => {
    const result = timestampToDate(0, 'UTC', 'YYYY-MM-DD HH:mm:ss');
    expect(result).toBe('1970-01-01 00:00:00');
  });
});
