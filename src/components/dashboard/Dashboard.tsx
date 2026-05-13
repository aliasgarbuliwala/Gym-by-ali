/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Activity, Calendar, CheckCircle2, ChevronRight, Flame, Target, Trophy } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { cn } from '../../utils';

const data = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 500 },
  { name: 'Thu', value: 280 },
  { name: 'Fri', value: 590 },
  { name: 'Sat', value: 800 },
  { name: 'Sun', value: 600 },
];

import { getWorkoutTip } from '../../services/gemini';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [aiTip, setAiTip] = useState('Loading elite coaching tip...');

  useEffect(() => {
    async function fetchTip() {
      const tip = await getWorkoutTip('Standard Bench Press');
      setAiTip(tip);
    }
    fetchTip();
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-24 pb-32 md:py-32">
      <div className="mb-10 rounded-3xl border border-red-500/20 bg-red-500/5 p-6 backdrop-blur-md">
        <div className="flex items-center gap-2 text-red-500 mb-2">
          <Flame className="h-4 w-4 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Gym AI Coach</span>
        </div>
        <p className="text-sm font-medium text-zinc-100 italic transition-all duration-500">
           "{aiTip}"
        </p>
      </div>

      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white md:text-6xl mb-2 italic uppercase">
            Keep <span className="text-red-500 text-glow-red">Moving</span>
          </h1>
          <p className="text-zinc-400 font-medium">Welcome back, Athlete. Here's your performance summary.</p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">
          <Calendar className="h-5 w-5 text-red-500" />
          <span className="text-sm font-bold text-white">May 13, 2026</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-10">
        <StatCard 
          icon={Flame} 
          label="Active Calories" 
          value="1,240" 
          unit="kcal" 
          trend="+12%" 
          color="text-orange-500"
          bg="bg-orange-500/10"
        />
        <StatCard 
          icon={Activity} 
          label="Workout Time" 
          value="4.5" 
          unit="hrs" 
          trend="+0.8" 
          color="text-red-500"
          bg="bg-red-500/10"
        />
        <StatCard 
          icon={CheckCircle2} 
          label="Completed" 
          value="12" 
          unit="sessions" 
          trend="+2" 
          color="text-emerald-500"
          bg="bg-emerald-500/10"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur-sm">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity className="h-5 w-5 text-red-500" />
                Training Intensity
              </h2>
              <select className="bg-transparent text-xs font-bold text-zinc-500 outline-none uppercase tracking-widest cursor-pointer">
                 <option>Last 7 Days</option>
                 <option>Last 30 Days</option>
              </select>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="name" 
                    stroke="#52525b" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                    itemStyle={{ color: '#ef4444' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#ef4444" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/30 p-6">
             <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-bold text-white italic uppercase tracking-tight">Today's Focus</h2>
                <button className="text-xs font-bold text-red-500 uppercase tracking-widest hover:underline">Edit Plan</button>
             </div>
             
             <div className="space-y-4">
                <WorkoutItem name="Bench Press" reps="3 x 10" status="completed" />
                <WorkoutItem name="Dumbbell Flyes" reps="3 x 12" status="current" />
                <WorkoutItem name="Pushups" reps="3 x Max" status="pending" />
             </div>
          </div>

          <div className="rounded-3xl bg-red-600 p-6 text-white overflow-hidden relative group cursor-pointer hover:bg-red-500 transition-colors">
            <div className="relative z-10">
              <Trophy className="h-10 w-10 mb-4" />
              <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-1">New Peak!</h3>
              <p className="text-red-100 text-sm mb-4">You just broke your Squat PR by 5kg. Keep pushing!</p>
              <div className="inline-flex items-center gap-2 font-bold text-white uppercase text-[10px] tracking-widest">
                 View Achievements <ChevronRight className="h-3 w-3" />
              </div>
            </div>
            <Trophy className="absolute -right-4 -bottom-4 h-32 w-32 text-red-700/50 rotate-12 group-hover:scale-110 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, unit, trend, color, bg }: any) {
  return (
    <div className="group rounded-3xl border border-zinc-800 bg-zinc-900/30 p-6 transition-all hover:bg-zinc-900/50">
      <div className="mb-4 flex items-center gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${bg}`}>
          <Icon className={`h-6 w-6 ${color}`} />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">{label}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-white">{value}</span>
            <span className="text-xs font-bold text-zinc-500">{unit}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-emerald-500">{trend}</span>
        <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-600">vs last week</span>
      </div>
    </div>
  );
}

function WorkoutItem({ name, reps, status }: { name: string, reps: string, status: 'completed' | 'current' | 'pending' }) {
  const statusStyles = {
    completed: 'border-emerald-500/20 bg-emerald-500/5 text-emerald-500',
    current: 'border-red-500/20 bg-red-500/5 text-red-500 animate-pulse',
    pending: 'border-zinc-800 bg-zinc-900/50 text-zinc-500'
  }

  return (
    <div className={cn(
      "flex items-center justify-between rounded-2xl border p-4 transition-all",
      statusStyles[status]
    )}>
      <div className="flex items-center gap-3">
        <div className={cn(
          "h-2 w-2 rounded-full",
          status === 'completed' ? 'bg-emerald-500' : status === 'current' ? 'bg-red-500' : 'bg-zinc-700'
        )} />
        <div>
          <p className="text-sm font-bold text-white">{name}</p>
          <p className="text-[10px] uppercase font-black tracking-widest opacity-60">{reps}</p>
        </div>
      </div>
      {status === 'completed' && <CheckCircle2 className="h-4 w-4" />}
    </div>
  )
}
