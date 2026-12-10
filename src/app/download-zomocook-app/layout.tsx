import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Download Zomocook App | Hospitality Hiring Made Easier',
  description:
    'Download the Zomocook Android app to post domestic or commercial staffing requirements, browse cook and chef profiles, shortlist candidates, schedule OTP-verified trials and manage hiring support.',
  alternates: {
    canonical: 'https://zomocook.com/download-zomocook-app/',
  },
  openGraph: {
    title: 'Download the Zomocook App',
    description:
      'Manage cook, chef and hospitality staff hiring from your phone with the Zomocook app.',
    type: 'website',
    url: 'https://zomocook.com/download-zomocook-app/',
  },
};

export default function DownloadZomocookAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
