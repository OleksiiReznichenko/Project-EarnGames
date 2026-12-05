// WINDOW SIZES WHERE THE PINNED TIMELINES OF THE PAGES CHANGE THEIR VALUES
// (INDEX, AMBASSADORS, COURSES AND STAKING COMPARE THE INNER OR OUTER WINDOW SIZE WITH THEM)
export const WIDTH_BREAKPOINTS = [450, 500, 650, 850, 1000, 1300, 1950, 2100, 2500, 2900, 3100, 3300];
export const HEIGHT_BREAKPOINTS = [450, 500, 600, 650, 800, 850, 950, 1000, 1100];

// BETWEEN BREAKPOINTS THE DISTANCES OF THE ANIMATIONS FOLLOW THE WINDOW SIZE,
// SO A LARGER CHANGE ALSO REBUILDS THE TIMELINE
export const MIN_WIDTH_CHANGE = 100;
export const MIN_HEIGHT_CHANGE = 100;

export type WindowSize = {
    innerWidth: number,
    innerHeight: number,
    outerWidth: number,
    outerHeight: number,
};

export const readWindowSize = (): WindowSize => ({
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
    outerWidth: window.outerWidth,
    outerHeight: window.outerHeight,
});

// THE PAGES USE BOTH "<" AND "<=", SO REACHING A BREAKPOINT EXACTLY ALSO COUNTS
export const crossesBreakpoint = (before: number, after: number, breakpoints: number[]): boolean => {
    return breakpoints.some(point => (before < point) !== (after < point) || (before <= point) !== (after <= point));
};

// ON PHONES AND TABLETS A CHANGE OF THE HEIGHT ALONE COMES FROM THE BROWSER BARS OR THE KEYBOARD,
// REBUILDING THEN WOULD MOVE THE PAGE WHILE THE USER SCROLLS
export const needsRebuild = (before: WindowSize, after: WindowSize, isTouchScreen: boolean): boolean => {
    const widthChanged = crossesBreakpoint(before.innerWidth, after.innerWidth, WIDTH_BREAKPOINTS)
        || crossesBreakpoint(before.outerWidth, after.outerWidth, WIDTH_BREAKPOINTS)
        || Math.abs(after.innerWidth - before.innerWidth) >= MIN_WIDTH_CHANGE;

    if (widthChanged) return true;
    if (isTouchScreen) return false;

    return crossesBreakpoint(before.innerHeight, after.innerHeight, HEIGHT_BREAKPOINTS)
        || crossesBreakpoint(before.outerHeight, after.outerHeight, HEIGHT_BREAKPOINTS)
        || Math.abs(after.innerHeight - before.innerHeight) >= MIN_HEIGHT_CHANGE;
};
