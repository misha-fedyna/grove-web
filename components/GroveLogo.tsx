import Image from 'next/image';

import { Typography } from '@/components/ui/typography';
import { cn } from '@/lib/utils';

type GroveLogoProps = {
  className?: string;
};

export default function GroveLogo({ className }: GroveLogoProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <Image src="/images/grove-logo.svg" alt="" width={38} height={38} priority />
      <Typography weight="bold" className="text-2xl">
        Grove
      </Typography>
    </div>
  );
}
