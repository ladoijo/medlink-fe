import { HeartPulse } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-gray-200 bg-white">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HeartPulse className="w-8 h-8 text-gray-900" />
          <span className="text-xl font-bold text-gray-900">MedLink Dashboard</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
