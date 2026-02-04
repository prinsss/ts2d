import { expect, test, describe } from 'bun:test';
import { dateToTimestamp } from './index';

describe('dateToTimestamp', () => {
  test('converts date to timestamp with Asia/Shanghai timezone', () => {
    const result = dateToTimestamp('2022/11/28 13:01:00', 'Asia/Shanghai');
    expect(result).toBe(1669611660000);
  });

  test('converts date to timestamp with UTC timezone', () => {
    const result = dateToTimestamp('2022/11/28 05:01:00', 'UTC');
    expect(result).toBe(1669611660000);
  });

  test('converts date to timestamp with America/New_York timezone', () => {
    const result = dateToTimestamp('2022/11/28 13:01:00', 'America/New_York');
    expect(result).toBe(1669658460000);
  });

  test('handles date string with timezone offset -0500', () => {
    const result = dateToTimestamp('2022/11/28 00:01:00 -0500');
    expect(result).toBe(1669611660000);
  });

  test('handles date string with timezone offset +0800', () => {
    const result = dateToTimestamp('2025/06/16 03:41:35 +0800');
    expect(result).toBe(1750016495000);
  });

  test('handles date string with timezone offset +08:00 (colon format)', () => {
    const result = dateToTimestamp('2022/11/28 13:01:00 +08:00');
    expect(result).toBe(1669611660000);
  });

  test('handles date string with Z (UTC)', () => {
    const result = dateToTimestamp('2022-11-28T05:01:00Z');
    expect(result).toBe(1669611660000);
  });

  test('handles different date formats', () => {
    const result1 = dateToTimestamp('2022-11-28', 'UTC');
    const result2 = dateToTimestamp('2022/11/28', 'UTC');
    expect(result1).toBe(result2);
  });

  test('handles epoch date', () => {
    const result = dateToTimestamp('1970-01-01 00:00:00', 'UTC');
    expect(result).toBe(0);
  });
});
