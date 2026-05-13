/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Info, Play, Video } from 'lucide-react';
import { useState } from 'react';
import { Exercise } from '../../types';
import { cn } from '../../utils';
import { motion, AnimatePresence } from 'motion/react';

interface ExerciseCardProps {
  exercise: Exercise;
  key?: string | number;
}

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
  const [isExpanding, setIsExpanding] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const difficultyColors = {
    Beginner: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    Intermediate: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    Advanced: 'bg-red-500/10 text-red-500 border-red-500/20',
  };

  return (
    <div 
      className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700 hover:bg-zinc-900"
      id={`exercise-card-${exercise.id}`}
    >
      <div className="p-5">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              {exercise.muscleGroup}
            </span>
            <h3 className="text-lg font-bold text-white tracking-tight">{exercise.name}</h3>
          </div>
          <span className={cn(
            "rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
            difficultyColors[exercise.difficulty]
          )}>
            {exercise.difficulty}
          </span>
        </div>

        <p className="mb-6 line-clamp-2 text-sm text-zinc-400">
          {exercise.description}
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => setIsExpanding(!isExpanding)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-800 py-2.5 text-xs font-bold text-white transition-colors hover:bg-zinc-700"
          >
            <Info className="h-4 w-4" />
            Instructions
          </button>
          <button
            onClick={() => setShowVideo(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-red-500"
          >
            <Play className="h-4 w-4 fill-current" />
            Watch
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanding && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-zinc-800 bg-zinc-950/50"
          >
            <div className="p-5">
              <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-zinc-500">Keys to Perfection</h4>
              <ul className="space-y-3">
                {exercise.tips.map((tip, i) => (
                  <li key={i} className="flex gap-3 text-sm text-zinc-300">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-black text-red-500">
                      {i + 1}
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showVideo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl"
            >
              <button 
                onClick={() => setShowVideo(false)}
                className="absolute top-4 right-4 z-[110] flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white hover:bg-red-500 transition-colors"
              >
                ✕
              </button>
              <iframe
                src={`${exercise.videoUrl}?autoplay=1`}
                title={exercise.name}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
