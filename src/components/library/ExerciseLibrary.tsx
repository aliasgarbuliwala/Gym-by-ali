/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { EXERCISES } from '../../data/exercises';
import { MuscleGroup } from '../../types';
import { cn } from '../../utils';
import ExerciseCard from './ExerciseCard';

const MUSCLE_GROUPS: MuscleGroup[] = ['Chest', 'Back', 'Legs', 'Arms', 'Shoulders', 'Core'];

export default function ExerciseLibrary() {
  const [activeGroup, setActiveGroup] = useState<MuscleGroup | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExercises = EXERCISES.filter(exercise => {
    const matchesGroup = activeGroup === 'All' || exercise.muscleGroup === activeGroup;
    const matchesSearch = exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         exercise.muscleGroup.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-24 pb-32 md:py-32">
      <div className="mb-12">
        <h1 className="text-4xl font-black tracking-tight text-white md:text-6xl mb-4 italic uppercase">
          Exercise <span className="text-red-500">Library</span>
        </h1>
        <p className="max-w-2xl text-zinc-400">
          Master your form with our curated database of movements. Filters by muscle group and discover professional tips for every lift.
        </p>
      </div>

      <div className="sticky top-20 z-40 mb-8 flex flex-col gap-4 bg-zinc-950/80 pt-4 pb-6 backdrop-blur-md md:top-24">
        <div className="relative">
          <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search exercises, muscles, techniques..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl border border-zinc-800 bg-zinc-900 py-4 pr-4 pl-12 text-white outline-none transition-all focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveGroup('All')}
            className={cn(
              "whitespace-nowrap rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all",
              activeGroup === 'All' 
                ? "bg-white text-black" 
                : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-600"
            )}
          >
            All
          </button>
          {MUSCLE_GROUPS.map((group) => (
            <button
              key={group}
              onClick={() => setActiveGroup(group)}
              className={cn(
                "whitespace-nowrap rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all",
                activeGroup === group 
                  ? "bg-red-600 text-white" 
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-600"
              )}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredExercises.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </div>

      {filteredExercises.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-zinc-900 text-zinc-700">
            <Search className="h-10 w-10" />
          </div>
          <h3 className="text-xl font-bold text-white">No exercises found</h3>
          <p className="text-zinc-500">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
