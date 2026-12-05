import { describe, expect, it } from 'vitest';
import { crossesBreakpoint, needsRebuild, type WindowSize } from '@/composables/scrollBreakpoints';

const size = (innerWidth: number, innerHeight: number, chrome = 16): WindowSize => ({
    innerWidth,
    innerHeight,
    outerWidth: innerWidth + chrome,
    outerHeight: innerHeight + chrome * 5,
});

describe('scroll animation breakpoints', () => {
    it('detects a crossed breakpoint, including reaching it exactly', () => {
        expect(crossesBreakpoint(860, 840, [850])).toBe(true);
        expect(crossesBreakpoint(851, 850, [850])).toBe(true);
        expect(crossesBreakpoint(850, 849, [850])).toBe(true);
        expect(crossesBreakpoint(900, 870, [850])).toBe(false);
        expect(crossesBreakpoint(840, 840, [850])).toBe(false);
    });

    it('rebuilds when the width crosses a breakpoint of the timelines', () => {
        expect(needsRebuild(size(860, 900), size(840, 900), false)).toBe(true);
        expect(needsRebuild(size(1290, 900), size(1310, 900), false)).toBe(true);
        expect(needsRebuild(size(860, 900), size(840, 900), true)).toBe(true);
    });

    it('rebuilds when the outer width crosses a breakpoint the pages read', () => {
        // INNER 830 TO 840 CROSSES NOTHING, OUTER 846 TO 856 CROSSES 850
        expect(needsRebuild(size(830, 900), size(840, 900), false)).toBe(true);
    });

    it('ignores small width changes between breakpoints and rebuilds after large ones', () => {
        expect(needsRebuild(size(1400, 900), size(1440, 900), false)).toBe(false);
        expect(needsRebuild(size(1400, 900), size(1520, 900), false)).toBe(true);
    });

    it('rebuilds on desktop when the height changes a lot or crosses a breakpoint', () => {
        expect(needsRebuild(size(1440, 900), size(1440, 760), false)).toBe(true);
        expect(needsRebuild(size(1440, 860), size(1440, 840), false)).toBe(true);
        expect(needsRebuild(size(1440, 900), size(1440, 880), false)).toBe(false);
    });

    it('ignores browser bars and the keyboard on touch screens', () => {
        expect(needsRebuild(size(390, 844, 0), size(390, 760, 0), true)).toBe(false);
        expect(needsRebuild(size(390, 844, 0), size(390, 500, 0), true)).toBe(false);
    });

    it('rebuilds when a phone is rotated', () => {
        expect(needsRebuild(size(390, 844, 0), size(844, 390, 0), true)).toBe(true);
    });
});
