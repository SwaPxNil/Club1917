const {
  generateRecurringSlots,
  slotMatchesTemplate,
} = require('../utils/recurringAvailability');

describe('recurring availability utils', () => {
  test('generateRecurringSlots creates sorted weekly slots from templates', () => {
    const templateDates = [
      new Date('2026-05-11T09:30:00.000Z'),
      new Date('2026-05-13T14:15:00.000Z'),
    ];
    const fromDate = new Date('2026-05-09T00:00:00.000Z');

    const slots = generateRecurringSlots(templateDates, {
      fromDate,
      weeksAhead: 2,
    });

    expect(slots.map((slot) => slot.toISOString())).toEqual([
      '2026-05-11T09:30:00.000Z',
      '2026-05-13T14:15:00.000Z',
      '2026-05-18T09:30:00.000Z',
      '2026-05-20T14:15:00.000Z',
    ]);
  });

  test('slotMatchesTemplate detects matching weekday and time', () => {
    const templateDates = [new Date('2026-05-11T09:30:00.000Z')];

    expect(slotMatchesTemplate(new Date('2026-05-18T09:30:00.000Z'), templateDates)).toBe(true);
    expect(slotMatchesTemplate(new Date('2026-05-18T10:30:00.000Z'), templateDates)).toBe(false);
  });
});