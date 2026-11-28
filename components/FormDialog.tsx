'use client';

import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { FieldGroup } from '@/components/ui/field';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';

import type { FormEvent, ReactNode } from 'react';
import type { FieldValues, SubmitHandler, UseFormHandleSubmit } from 'react-hook-form';

export interface FormDialogProps {
  open: boolean;
  onClose: () => void;
  submittedCb: () => Promise<void> | void;
  onDelete?: () => Promise<void> | void;
  title?: string;
  description?: string;
  acceptText?: string;
  cancelText?: string;
  deleteText?: string;
  confirmDisabled?: boolean;
  hideCancel?: boolean;
  showCloseButton?: boolean;
  contentClassName?: string;
  children?: ReactNode;
}

export function createSubmitHandler<TFieldValues extends FieldValues>(
  handleSubmit: UseFormHandleSubmit<TFieldValues>,
  onValid: SubmitHandler<TFieldValues>
) {
  return async () => {
    let isInvalid = false;
    await handleSubmit(onValid, () => {
      isInvalid = true;
    })();
    if (isInvalid) throw new Error('Validation failed');
  };
}

type PendingAction = 'confirm' | 'delete';

const buttonClassName = 'h-11 flex-1 rounded-lg px-4 font-semibold lg:h-9.5 lg:flex-none';

export function FormDialog({
  open,
  onClose,
  submittedCb,
  onDelete,
  title,
  description,
  acceptText,
  cancelText,
  deleteText,
  confirmDisabled = false,
  hideCancel = false,
  showCloseButton = false,
  contentClassName,
  children,
}: FormDialogProps) {
  const t = useTranslations('common.formDialog');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const isLoading = pendingAction !== null;

  const runAction = async (action: PendingAction, callback: () => Promise<void> | void) => {
    try {
      setPendingAction(action);
      await callback();
      onClose();
    } catch (error) {
      console.error('Dialog error:', error);
    } finally {
      setPendingAction(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isLoading && !confirmDisabled) void runAction('confirm', submittedCb);
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen && !isLoading) onClose();
  };

  const titleClassName = 'text-lg font-bold tracking-tight text-foreground';

  const form = (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <FieldGroup className="mt-5 min-h-0 overflow-y-auto">{children}</FieldGroup>

      <div className="mt-6 flex shrink-0 flex-wrap gap-2.5 lg:flex-nowrap lg:justify-end">
        {onDelete && (
          <Button
            type="button"
            variant="outline"
            disabled={isLoading}
            onClick={() => void runAction('delete', onDelete)}
            className={cn(
              buttonClassName,
              'order-last basis-full border-destructive/30 text-destructive hover:bg-destructive/5 hover:text-destructive lg:order-first lg:mr-auto lg:basis-auto'
            )}
          >
            {pendingAction === 'delete' && <Loader2 className="animate-spin" />}
            {deleteText ?? t('delete')}
          </Button>
        )}
        {!hideCancel && (
          <Button type="button" variant="outline" disabled={isLoading} onClick={onClose} className={buttonClassName}>
            {cancelText ?? t('cancel')}
          </Button>
        )}
        <Button
          type="submit"
          disabled={confirmDisabled || isLoading}
          className={cn(buttonClassName, 'hover:bg-grove-forest-light')}
        >
          {pendingAction === 'confirm' && <Loader2 className="animate-spin" />}
          {acceptText ?? t('confirm')}
        </Button>
      </div>
    </form>
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          showCloseButton={showCloseButton && !isLoading}
          className={cn('flex max-h-[90vh] flex-col gap-0 rounded-2xl p-6 sm:max-w-110', contentClassName)}
        >
          <DialogHeader className="shrink-0 gap-1">
            {title && <DialogTitle className={titleClassName}>{title}</DialogTitle>}
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
          {form}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={handleOpenChange} dismissible={!isLoading}>
      <DrawerContent
        className={cn('rounded-t-2xl px-4 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))]', contentClassName)}
      >
        <DrawerHeader className="shrink-0 gap-1 px-0 pt-5 pb-0 text-left md:text-left">
          {title && <DrawerTitle className={titleClassName}>{title}</DrawerTitle>}
          {description && <DrawerDescription>{description}</DrawerDescription>}
        </DrawerHeader>
        {form}
      </DrawerContent>
    </Drawer>
  );
}
