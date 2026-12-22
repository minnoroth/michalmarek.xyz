import { Language, isValidLanguage } from '@/config/languages';
import { getDictionary } from '@/dictionaries';
import { BusinessCard } from '@/components/BusinessCard';
import { notFound } from 'next/navigation';

// The side of the card comes from the query string, so render per request.
export const dynamic = 'force-dynamic';

type Props = {
  params: {
    locale: Language;
  };
};

export default function Home({ params: { locale } }: Props) {
  if (!isValidLanguage(locale)) {
    return notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <main className="min-h-dvh w-full gradient-bg flex items-center justify-center p-4">
      <BusinessCard dictionary={dictionary} locale={locale} />
    </main>
  );
}

export function generateStaticParams() {
  return [{ locale: 'cs' }, { locale: 'en' }];
}
