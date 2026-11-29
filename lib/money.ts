export const toMinorUnits = (value: number) => Math.round(value * 100);

export const fromMinorUnits = (value: number) => value / 100;

export const toBasisPoints = (percent: number) => Math.round(percent * 100);

export const fromBasisPoints = (value: number) => value / 100;
