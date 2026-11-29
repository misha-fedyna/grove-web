import type { Allocation } from '@/app/(portal)/assets/categories';
import { cn } from '@/lib/utils';

interface AllocationBarProps {
  items: Allocation[];
}

export default function AllocationBar({ items }: AllocationBarProps) {
  return (
    <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full">
      {items.map(item => (
        <div
          key={item.category}
          className={cn('h-full', item.barClassName)}
          style={{ width: `${item.share * 100}%` }}
        />
      ))}
    </div>
  );
}
