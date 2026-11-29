import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getKitchenStatus } from '../../src/lib/hours';

describe('Kitchen Hours & Open/Closed Status', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('reports OPEN during weekday operational hours (e.g. Wednesday 2:00 PM AST)', () => {
    // 2026-11-25 is a Wednesday. At 14:00 Halifax time (18:00 UTC)
    const date = new Date('2026-11-25T18:00:00Z');
    vi.setSystemTime(date);

    const status = getKitchenStatus();
    expect(status.isOpen).toBe(true);
    expect(status.statusText).toBe('Open Now');
    expect(status.todaySchedule).toBe('10:00 AM – 10:00 PM');
    expect(status.currentDayName).toBe('Wednesday');
  });

  it('reports CLOSED before 10:00 AM on a weekday (e.g. Monday 8:30 AM AST)', () => {
    // 2026-11-23 is Monday. At 08:30 Halifax time (12:30 UTC)
    const date = new Date('2026-11-23T12:30:00Z');
    vi.setSystemTime(date);

    const status = getKitchenStatus();
    expect(status.isOpen).toBe(false);
    expect(status.statusText).toBe('Closed Now');
  });

  it('reports CLOSED after 10:00 PM on a weekday (e.g. Friday 10:30 PM AST)', () => {
    // 2026-11-27 is Friday. At 22:30 Halifax time (02:30 UTC next day)
    const date = new Date('2026-11-28T02:30:00Z');
    vi.setSystemTime(date);

    const status = getKitchenStatus();
    expect(status.isOpen).toBe(false);
    expect(status.statusText).toBe('Closed Now');
  });

  it('reports CLOSED all day on Saturday', () => {
    // 2026-11-28 is Saturday. At 14:00 Halifax time (18:00 UTC)
    const date = new Date('2026-11-28T18:00:00Z');
    vi.setSystemTime(date);

    const status = getKitchenStatus();
    expect(status.isOpen).toBe(false);
    expect(status.statusText).toBe('Closed Now');
    expect(status.todaySchedule).toBe('Closed Today');
    expect(status.currentDayName).toBe('Saturday');
  });

  it('reports CLOSED all day on Sunday', () => {
    // 2026-11-29 is Sunday. At 15:00 Halifax time (19:00 UTC)
    const date = new Date('2026-11-29T19:00:00Z');
    vi.setSystemTime(date);

    const status = getKitchenStatus();
    expect(status.isOpen).toBe(false);
    expect(status.statusText).toBe('Closed Now');
    expect(status.todaySchedule).toBe('Closed Today');
    expect(status.currentDayName).toBe('Sunday');
  });
});
