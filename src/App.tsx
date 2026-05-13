/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type ReactNode } from 'react';
import Navbar from './components/layout/Navbar';
import Dashboard from './components/dashboard/Dashboard';
import ExerciseLibrary from './components/library/ExerciseLibrary';
import { User, Settings as SettingsIcon, LogOut, ChevronRight, Bell, Shield, Moon, CircleHelp, Activity, Trophy } from 'lucide-react';
import React from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-red-500/30 selection:text-red-500">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pb-24">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'library' && <ExerciseLibrary />}
        {activeTab === 'profile' && <ProfileView />}
        {activeTab === 'settings' && <SettingsView />}
      </main>

      {/* Aesthetic Grain Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>
    </div>
  );
}

function ProfileView() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 md:py-32">
      <div className="mb-12 flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="h-32 w-32 rounded-full border-4 border-red-600 p-1">
            <div className="h-full w-full rounded-full bg-zinc-900 overflow-hidden flex items-center justify-center">
              <User className="h-16 w-16 text-zinc-700" />
            </div>
          </div>
          <div className="absolute bottom-0 right-0 rounded-full bg-red-600 p-2 border-4 border-black">
             <ActivityIcon className="h-4 w-4 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">Alex Johnson</h1>
        <p className="text-zinc-500">Elite Member since Jan 2024</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-12">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Workouts</p>
          <p className="text-2xl font-black text-white">124</p>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Streak</p>
          <p className="text-2xl font-black text-red-500">12 Days</p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4 px-2">Achievements</h2>
        <AchievementItem title="Early Bird" description="Completed 10 workouts before 7am" date="May 10" />
        <AchievementItem title="Iron Mastery" description="Reached 100kg Bench Press PR" date="May 1" />
        <AchievementItem title="Consistent" description="Worked out 30 days in a row" date="April 20" />
      </div>
    </div>
  );
}

function SettingsView() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 md:py-32">
      <h1 className="text-4xl font-black tracking-tight text-white mb-12 italic uppercase">
        Settings
      </h1>

      <div className="space-y-2">
        <SettingsGroup title="Account">
          <SettingsItem icon={User} label="Personal Information" />
          <SettingsItem icon={Shield} label="Privacy & Security" />
          <SettingsItem icon={Bell} label="Notifications" />
        </SettingsGroup>

        <SettingsGroup title="Appearance">
          <SettingsItem icon={Moon} label="Dark Mode" value="Always On" />
          <SettingsItem icon={CircleHelp} label="Help & Support" />
        </SettingsGroup>

        <div className="pt-8">
           <button className="flex w-full items-center justify-between rounded-2xl border border-red-500/20 bg-red-500/5 p-4 text-red-500 transition-colors hover:bg-red-500/10">
              <div className="flex items-center gap-3">
                <LogOut className="h-5 w-5" />
                <span className="font-bold uppercase tracking-widest text-xs">Sign Out</span>
              </div>
           </button>
        </div>
      </div>
    </div>
  )
}

function SettingsGroup({ title, children }: { title: string, children: ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-4 px-4">{title}</h3>
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        {children}
      </div>
    </div>
  )
}

function SettingsItem({ icon: Icon, label, value }: { icon: any, label: string, value?: string }) {
  return (
    <button className="flex w-full items-center justify-between p-4 transition-colors hover:bg-zinc-800 border-b last:border-0 border-zinc-800/50 text-left">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950">
          <Icon className="h-5 w-5 text-zinc-400" />
        </div>
        <span className="text-sm font-bold text-white">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        {value && <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{value}</span>}
        <ChevronRight className="h-4 w-4 text-zinc-600" />
      </div>
    </button>
  )
}

function AchievementItem({ title, description, date }: any) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/10">
          <TrophyIcon className="h-6 w-6 text-red-500" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">{title}</h3>
          <p className="text-xs text-zinc-500">{description}</p>
        </div>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">{date}</span>
    </div>
  )
}

// Simple internal icons if not found in lucide
function ActivityIcon(props: any) {
  return <Activity className={props.className} />;
}

function TrophyIcon(props: any) {
  return <Trophy className={props.className} />;
}
