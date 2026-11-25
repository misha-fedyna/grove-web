import { Typography } from '@/components/ui/typography';

export default function PageHeader() {
  return (
    <div>
      <Typography variant="h4" weight="bold">
        Good morning, [name]
      </Typography>
      <Typography variant="muted">Your financial plan as of November 25, 2026</Typography>
    </div>
  );
}
