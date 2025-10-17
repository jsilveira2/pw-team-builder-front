import { Metadata } from 'next';
import Layout from '../../layout/layout';
import { PrimeReactProvider } from 'primereact/api';

import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  title: 'PW Team Builder',
  description: '',
  robots: { index: false, follow: false },
  viewport: { initialScale: 1, width: 'device-width' },
  icons: { icon: '/favicon.ico' },
};

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <PrimeReactProvider>
      <Layout>{children}</Layout>
    </PrimeReactProvider>
  );
}
