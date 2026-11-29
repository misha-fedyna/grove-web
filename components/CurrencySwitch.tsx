import { Currency } from '@/clients';
import { Button } from '@/components/ui/button';

interface CurrencySwitchProps {
  value: Currency;
  onChange: (currency: Currency) => void;
}

const CURRENCIES = [Currency.UAH, Currency.USD, Currency.EUR];

export default function CurrencySwitch({ value, onChange }: CurrencySwitchProps) {
  return (
    <div className="grid h-10.5 shrink-0 grid-cols-3 rounded-lg bg-muted p-0.75 lg:w-42">
      {CURRENCIES.map(currency => (
        <Button
          key={currency}
          type="button"
          variant="segment"
          aria-pressed={value === currency}
          onClick={() => onChange(currency)}
        >
          {currency}
        </Button>
      ))}
    </div>
  );
}
