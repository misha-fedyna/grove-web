'use client';

import { User } from 'lucide-react';
import { useTranslations } from 'next-intl';

import PageHeader from '@/app/(portal)/components/PageHeader';

import ProfileForm from './components/ProfileForm';
import ProfileSummary from './components/ProfileSummary';
import SettingsSection from './components/SettingsSection';

export default function SettingsPage() {
  const t = useTranslations('settings');
  return (
    <>
      <PageHeader title={t('header.title')} subtitle={t('header.subtitle')} hideChip={true} />
      <SettingsSection
        icon={User}
        tileClassName="bg-grove-growth/10 text-grove-growth"
        title={t('profileForm.title')}
        description={t('profileForm.subtitle')}
      >
        <ProfileSummary />
        <ProfileForm />
      </SettingsSection>
    </>
  );
}
