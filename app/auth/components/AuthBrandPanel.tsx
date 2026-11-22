import Image from 'next/image';
import { getTranslations } from 'next-intl/server';

import GroveLogo from '@/components/GroveLogo';
import { Typography } from '@/components/ui/typography';

export default async function AuthBrandPanel() {
  const t = await getTranslations('auth.brandPanel');

  return (
    <aside className="relative isolate hidden flex-col overflow-hidden bg-grove-forest px-14 py-12 text-white lg:flex">
      <div aria-hidden className="absolute -right-32 -bottom-36 -z-10 size-105 rounded-full bg-grove-forest-light" />

      <GroveLogo />

      <div className="my-auto flex flex-col gap-6 py-12">
        <Typography variant="h1">
          {t.rich('headline', { accent: chunks => <span className="block text-grove-sand">{chunks}</span> })}
        </Typography>
        <Typography className="max-w-md text-grove-mint">{t('description')}</Typography>
        <Image src="/images/auth-illustration.webp" alt="" width={560} height={340} priority className="-ml-5" />
      </div>

      <footer className="flex gap-6 text-grove-mint-muted">
        <Typography variant="small">{t('copyright', { year: new Date().getFullYear() })}</Typography>
        <Typography variant="small">{t('privacy')}</Typography>
        <Typography variant="small">{t('terms')}</Typography>
      </footer>
    </aside>
  );
}
