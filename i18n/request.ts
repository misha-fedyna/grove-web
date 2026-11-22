import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async () => {
  const locale = 'en';

  const messages = {
    common: (await import(`../messages/${locale}/common.json`)).default,
  };

  return {
    locale,
    messages,
  };
});
