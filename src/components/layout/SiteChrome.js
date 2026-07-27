'use client';

import { usePathname } from 'next/navigation';
import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from '@/components/commerce/CartDrawer';
import SearchOverlay from '@/components/commerce/SearchOverlay';
import QuickView from '@/components/commerce/QuickView';
import CompareBar from '@/components/commerce/CompareBar';
import Toast from '@/components/commerce/Toast';

const MINIMAL_ROUTES = ['/login', '/register', '/forgot-password', '/checkout'];

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  const isMinimal = MINIMAL_ROUTES.includes(pathname);
  const isHome = pathname === '/';

  if (isMinimal) {
    // Minimal chrome for immersive auth & checkout screens
    return (
      <>
        <main>{children}</main>
        <Toast />
      </>
    );
  }

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className={isHome ? '' : 'pt-[108px]'}>{children}</main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <QuickView />
      <CompareBar />
      <Toast />
    </>
  );
}
