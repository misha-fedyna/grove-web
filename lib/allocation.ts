export interface Allocation {
  key: string;
  label: string;
  barClassName: string;
  amount: number;
  share: number;
}

interface AllocationCategory<TCategory extends string> {
  category: TCategory;
  barClassName: string;
}

interface AllocationItem<TCategory extends string> {
  category: TCategory;
  uahAmount: number;
}

export const sumAmounts = (amounts: (number | undefined)[]) =>
  amounts.every(amount => amount !== undefined) ? amounts.reduce<number>((sum, amount) => sum + amount, 0) : undefined;

export const buildAllocations = <TCategory extends string>(
  categories: AllocationCategory<TCategory>[],
  items: AllocationItem<TCategory>[],
  getLabel: (category: TCategory) => string
): Allocation[] => {
  const total = items.reduce((sum, item) => sum + item.uahAmount, 0);

  return categories
    .map(({ category, barClassName }) => {
      const amount = items.reduce((sum, item) => (item.category === category ? sum + item.uahAmount : sum), 0);
      return { key: category, label: getLabel(category), barClassName, amount, share: total > 0 ? amount / total : 0 };
    })
    .filter(allocation => allocation.amount > 0);
};
