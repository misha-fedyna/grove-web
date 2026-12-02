'use client';

import { Lock, User } from 'lucide-react';
import { useTranslations } from 'next-intl';

import PageHeader from '@/app/(portal)/components/PageHeader';

import PasswordForm from './components/PasswordForm';
import ProfileForm from './components/ProfileForm';
import ProfileSummary from './components/ProfileSummary';
import SettingsSection from './components/SettingsSection';

export default function SettingsPage() {
  const t = useTranslations('settings');
  return (
    <>
      <PageHeader title={t('header.title')} subtitle={t('header.subtitle')} hideChip={true} />
      <div className="flex max-w-220 flex-col gap-5">
        <SettingsSection
          icon={User}
          tileClassName="bg-grove-growth/10 text-grove-growth"
          title={t('profileForm.title')}
          description={t('profileForm.subtitle')}
        >
          <ProfileSummary />
          <ProfileForm />
        </SettingsSection>
        <SettingsSection
          icon={Lock}
          tileClassName="bg-grove-terracotta/15 text-grove-terracotta-dark"
          title={t('passwordForm.title')}
          description={t('passwordForm.subtitle')}
        >
          <PasswordForm />
        </SettingsSection>
      </div>
    </>
  );
}
