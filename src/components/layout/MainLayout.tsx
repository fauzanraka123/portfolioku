import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import DarkVeil from '../ui/DarkVeil';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-white dark:bg-slate-950 dark:text-slate-100 relative overflow-x-hidden">
      {/* Global Background Element */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30 dark:opacity-40">
        <DarkVeil 
          speed={0.3} 
          noiseIntensity={0.03} 
          hueShift={210} 
          warpAmount={0.15}
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
