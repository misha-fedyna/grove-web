import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async () => {
  const locale = 'en';

  const messages = {
    auth: (await import(`../messages/${locale}/auth.json`)).default,
    common: (await import(`../messages/${locale}/common.json`)).default,
    dashboard: (await import(`../messages/${locale}/dashboard.json`)).default,
  };

  return {
    locale,
    messages,
  };
});
