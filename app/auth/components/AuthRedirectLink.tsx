import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Typography } from '@/components/ui/typography';

type AuthRedirectLinkProps = {
  prompt: string;
  linkLabel: string;
  href: string;
};

export default function AuthRedirectLink({ prompt, linkLabel, href }: AuthRedirectLinkProps) {
  return (
    <div className="absolute top-10 right-10 flex items-center">
      <Typography variant="muted">{prompt}</Typography>
      <Button variant="link" size="sm" asChild>
        <Link href={href}>{linkLabel}</Link>
      </Button>
    </div>
  );
}
