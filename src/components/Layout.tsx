import { Outlet } from 'react-router-dom';
import { Toaster } from '@/components/ui/Sonner';
import Header from './Header';

const Layout = () => {
  return (
    <div className="min-h-screen text-gray-900 selection:bg-blue-500/30">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <Toaster />
    </div>
  );
};

export default Layout;
