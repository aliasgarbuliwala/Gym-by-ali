/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dumbbell, Home, Library, Settings, User } from 'lucide-react';
import { cn } from '../../utils';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const tabs = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'library', icon: Library, label: 'Library' },
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-800 bg-zinc-950/80 backdrop-blur-md safe-padding-bottom md:top-0 md:bottom-auto md:border-b md:border-t-0">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex items-center justify-between py-3 md:py-4">
          <div className="hidden items-center gap-2 md:flex">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 font-bold text-white italic">P</div>
            <span className="text-xl font-black tracking-tighter uppercase text-white italic">PulseGym</span>
          </div>
          
          <div className="flex flex-1 items-center justify-around gap-4 md:flex-none">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "group relative flex flex-col items-center gap-1 p-2 transition-all duration-300 md:flex-row md:gap-3 md:px-4",
                    isActive ? "text-red-500" : "text-zinc-500 hover:text-zinc-300"
                  )}
                >
                  <Icon className={cn("h-5 w-5 md:h-5 md:w-5", isActive && "animate-pulse")} />
                  <span className="text-[10px] font-medium uppercase tracking-widest md:text-xs">
                    {tab.label}
                  </span>
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-red-500 md:bottom-[-16px] md:h-1 md:w-full" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 overflow-hidden">
               <User className="h-5 w-5 text-zinc-400" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
