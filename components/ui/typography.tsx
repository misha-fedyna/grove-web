import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import * as React from 'react';

import { cn } from '@/lib/utils';

const typographyVariants = cva('', {
  variants: {
    variant: {
      default: 'text-base leading-normal',
      h1: 'scroll-m-20 text-5xl leading-[1.2] font-extrabold tracking-tight',
      h2: 'scroll-m-20 text-4xl font-extrabold tracking-tight text-balance',
      h3: 'scroll-m-20 text-3xl font-semibold tracking-tight',
      h4: 'scroll-m-20 text-2xl font-semibold tracking-tight',
      h5: 'scroll-m-20 text-xl font-semibold tracking-tight',
      h6: 'scroll-m-20 text-lg font-semibold tracking-tight',
      small: 'text-sm leading-none font-medium',
      muted: 'text-sm text-muted-foreground',
      'muted-base': 'text-base text-muted-foreground',
      subtle: 'text-xs text-muted-foreground',
    },
    weight: {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

function Typography({
  className,
  variant,
  weight,
  asChild = false,
  ...props
}: React.ComponentProps<'p'> &
  VariantProps<typeof typographyVariants> & {
    asChild?: boolean;
  }) {
  const tagMap = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    h6: 'h6',
    default: 'p',
    small: 'small',
    muted: 'p',
    'muted-base': 'p',
    subtle: 'p',
  } as const;

  const Comp = asChild ? Slot.Root : tagMap[variant ?? 'default'];

  return (
    <Comp
      data-slot="p"
      data-variant={variant}
      className={cn(typographyVariants({ variant, weight, className }))}
      {...props}
    />
  );
}

export { Typography, typographyVariants };
