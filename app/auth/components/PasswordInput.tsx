'use client';

import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';

type PasswordInputProps = Omit<React.ComponentProps<typeof InputGroupInput>, 'type'> & {
  inputSize?: React.ComponentProps<typeof InputGroup>['inputSize'];
};

export default function PasswordInput({ inputSize, ...props }: PasswordInputProps) {
  const t = useTranslations('auth.fields');
  const [isVisible, setIsVisible] = useState(false);

  return (
    <InputGroup inputSize={inputSize}>
      <InputGroupInput type={isVisible ? 'text' : 'password'} {...props} />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          onClick={() => setIsVisible(prev => !prev)}
          aria-label={isVisible ? t('hidePassword') : t('showPassword')}
        >
          {isVisible ? <EyeOffIcon /> : <EyeIcon />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
