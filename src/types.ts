/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MuscleGroup = 'Chest' | 'Back' | 'Legs' | 'Arms' | 'Shoulders' | 'Core' | 'Full Body';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  description: string;
  videoUrl: string;
  tips: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface WorkoutSet {
  reps: number;
  weight: number;
  completed: boolean;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  sets: WorkoutSet[];
}

export interface DailyWorkout {
  id: string;
  date: string;
  exercises: WorkoutExercise[];
  notes?: string;
}
