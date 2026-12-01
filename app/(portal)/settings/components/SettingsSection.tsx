import { Typography } from '@/components/ui/typography';
import { cn } from '@/lib/utils';

import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface SettingsSectionProps {
  icon: LucideIcon;
  tileClassName: string;
  title: string;
  description: string;
  children: ReactNode;
}

export default function SettingsSection({
  icon: Icon,
  tileClassName,
  title,
  description,
  children,
}: SettingsSectionProps) {
  return (
    <section className="grid gap-4 rounded-2xl border border-border bg-white p-5 lg:grid-cols-[1fr_2fr] lg:gap-8 lg:p-6">
      <div>
        <div className={cn('mb-3.5 grid size-8.5 place-items-center rounded-lg', tileClassName)}>
          <Icon className="size-4.5" strokeWidth={1.8} />
        </div>
        <Typography variant="small" weight="semibold">
          {title}
        </Typography>
        <Typography variant="muted" className="mt-1">
          {description}
        </Typography>
      </div>
      <div>{children}</div>
    </section>
  );
}
