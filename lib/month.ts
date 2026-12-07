const pad = (value: number) => String(value).padStart(2, '0');

const parseMonth = (month: string) => month.split('-').map(Number) as [number, number];

export const getCurrentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
};

export const getToday = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

export const shiftMonth = (month: string, step: number) => {
  const [year, monthIndex] = parseMonth(month);
  return new Date(Date.UTC(year, monthIndex - 1 + step, 1)).toISOString().slice(0, 7);
};

export const getMonthStart = (month: string) => `${month}-01`;

export const getMonthEnd = (month: string) => {
  const [year, monthIndex] = parseMonth(month);
  return new Date(Date.UTC(year, monthIndex, 0)).toISOString().slice(0, 10);
};

export const getDefaultDate = (month: string) => {
  const today = getToday();
  return today.startsWith(month) ? today : getMonthStart(month);
};

export const toUtcDate = (date: string) => new Date(`${date.length === 7 ? getMonthStart(date) : date}T00:00:00Z`);
