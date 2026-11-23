import { CheckIcon, CircleIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Typography } from '@/components/ui/typography';
import { PASSWORD_RULES } from '@/lib/constants';
import { cn } from '@/lib/utils';

type PasswordStrengthProps = {
  password: string;
};

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  const t = useTranslations('auth.signUp.passwordRules');
  const rules = PASSWORD_RULES.map(rule => ({ key: rule.key, passed: rule.test(password) }));
  const score = rules.filter(rule => rule.passed).length;

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex gap-1.5">
        {rules.map((rule, index) => (
          <div
            key={rule.key}
            className={cn('h-1.5 flex-1 rounded-full bg-border', index < score && 'bg-grove-growth')}
          />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-3.5 gap-y-1.5">
        {rules.map(rule => (
          <li
            key={rule.key}
            className={cn('flex items-center gap-1 text-muted-foreground', rule.passed && 'text-grove-growth')}
          >
            {rule.passed ? <CheckIcon className="size-3.5" /> : <CircleIcon className="size-3" />}
            <Typography variant="subtle" className="text-inherit">
              {t(rule.key)}
            </Typography>
          </li>
        ))}
      </ul>
    </div>
  );
}
