import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async () => {
  const locale = 'en';

  const messages = {
    auth: (await import(`../messages/${locale}/auth.json`)).default,
    common: (await import(`../messages/${locale}/common.json`)).default,
    overview: (await import(`../messages/${locale}/overview.json`)).default,
    assets: (await import(`../messages/${locale}/assets.json`)).default,
    debts: (await import(`../messages/${locale}/debts.json`)).default,
    cashflow: (await import(`../messages/${locale}/cashflow.json`)).default,
    settings: (await import(`../messages/${locale}/settings.json`)).default,
  };

  return {
    locale,
    messages,
  };
});
