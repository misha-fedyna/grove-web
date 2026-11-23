import { Typography } from '@/components/ui/typography';

type AuthHeaderProps = {
  title: string;
  description: string;
};

export default function AuthHeader({ title, description }: AuthHeaderProps) {
  return (
    <div className="mb-4">
      <Typography variant="h1" className="text-2xl text-primary">
        {title}
      </Typography>
      <Typography variant="muted">{description}</Typography>
    </div>
  );
}
