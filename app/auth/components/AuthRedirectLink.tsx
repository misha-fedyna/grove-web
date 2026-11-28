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
    <div className="order-last mt-6 flex items-center justify-center md:absolute md:top-10 md:right-10 md:mt-0">
      <Typography variant="muted">{prompt}</Typography>
      <Button variant="link" size="sm" asChild>
        <Link href={href}>{linkLabel}</Link>
      </Button>
    </div>
  );
}
