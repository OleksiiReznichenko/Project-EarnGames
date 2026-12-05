// MAXIMUM AMOUNT OF A SINGLE DEMO OPERATION, 1 000 000.00
export const MAX_AMOUNT = 100_000_000;

// FROM 123456 TO 1,234.56
export const formatMoney = (cents: number): string => {
    const absolute = Math.abs(Math.trunc(cents));
    const whole = Math.floor(absolute / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const rest = (absolute % 100).toString().padStart(2, '0');

    return `${cents < 0 ? '-' : ''}${whole}.${rest}`;
};

// FROM "12.5" TO 1250, NULL IF THE VALUE IS NOT A VALID POSITIVE AMOUNT
export const parseMoney = (value: string | number): number | null => {
    const match = /^(\d{1,7})(?:[.,](\d{1,2}))?$/.exec(String(value).trim());
    if (!match) return null;

    const cents = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
    return cents > 0 && cents <= MAX_AMOUNT ? cents : null;
};

// CHECK AN AMOUNT BEFORE IT IS USED IN ANY OPERATION
export const isValidAmount = (cents: number | null): cents is number => {
    return cents !== null && Number.isSafeInteger(cents) && cents > 0 && cents <= MAX_AMOUNT;
};
