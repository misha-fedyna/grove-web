'use client';

import { Info } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

import type { PointerEvent, ReactNode } from 'react';

interface InfoHintProps {
  label: string;
  children: ReactNode;
}

export default function InfoHint({ label, children }: InfoHintProps) {
  const [open, setOpen] = useState(false);

  const setOpenOnHover = (isOpen: boolean) => (event: PointerEvent) => {
    if (event.pointerType === 'mouse') setOpen(isOpen);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label={label}
          onPointerEnter={setOpenOnHover(true)}
          onPointerLeave={setOpenOnHover(false)}
          className="-my-1 text-muted-foreground"
        >
          <Info />
        </Button>
      </PopoverTrigger>
      <PopoverContent side="top" className="w-64 p-3" onOpenAutoFocus={event => event.preventDefault()}>
        {children}
      </PopoverContent>
    </Popover>
  );
}
