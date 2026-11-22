import Image from 'next/image';
import { getTranslations } from 'next-intl/server';

import GroveLogo from '@/components/GroveLogo';
import { Typography } from '@/components/ui/typography';

export default async function AuthBrandPanel() {
  const t = await getTranslations('auth.brandPanel');

  return (
    <aside className="relative hidden flex-col overflow-hidden bg-grove-forest px-14 py-12 text-white lg:flex">
      <div
        aria-hidden
        className="absolute -right-32 -bottom-36 size-[420px] rounded-full bg-grove-forest-light opacity-60"
      />

      <GroveLogo className="relative" />

      <div className="relative my-auto py-12">
        <Typography variant="h1" weight="bold" className="max-w-md leading-[1.1]">
          {t('headline')}
        </Typography>
        <Typography variant="h2" weight="bold" className="max-w-md text-5xl leading-[1.1] text-grove-sand">
          {t('headlineAccent')}
        </Typography>
        <Typography className="mt-5 max-w-md leading-relaxed text-grove-mint">{t('description')}</Typography>
        <Image
          src="/images/auth-illustration.webp"
          alt=""
          width={560}
          height={340}
          priority
          className="mt-8 -ml-5 h-auto w-full max-w-[560px]"
        />
      </div>

      <footer className="relative flex gap-6 text-grove-mint-muted">
        <Typography variant="small" weight="normal">
          {t('copyright', { year: new Date().getFullYear() })}
        </Typography>
        <Typography variant="small" weight="normal">
          {t('privacy')}
        </Typography>
        <Typography variant="small" weight="normal">
          {t('terms')}
        </Typography>
      </footer>
    </aside>
  );
}
