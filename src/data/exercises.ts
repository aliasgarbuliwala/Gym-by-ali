/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Exercise } from '../types';

export const EXERCISES: Exercise[] = [
  // CHEST
  {
    id: 'chest-1',
    name: 'Barbell Bench Press',
    description: 'A classic upper body exercise that targets the pectorals, shoulders, and triceps.',
    muscleGroup: 'Chest',
    videoUrl: 'https://www.youtube.com/embed/rT7Dg8X-f1s',
    tips: [
      'Keep your feet flat on the floor.',
      'Maintain a slight arch in your lower back.',
      'Breathe in on the way down, out on the way up.'
    ],
    difficulty: 'Intermediate'
  },
  {
    id: 'chest-2',
    name: 'Dumbbell Flyes',
    description: 'An isolation exercise for the chest that emphasizes the stretching of the pectoral muscles.',
    muscleGroup: 'Chest',
    videoUrl: 'https://www.youtube.com/embed/eozdVDA78K0',
    tips: [
      'Keep a slight bend in your elbows throughout the movement.',
      'Do not let the dumbbells go below your shoulders.',
      'Squeeze your chest at the top of the movement.'
    ],
    difficulty: 'Beginner'
  },
  
  // BACK
  {
    id: 'back-1',
    name: 'Deadlift',
    description: 'A compound exercise that works multiple muscle groups, primarily the posterior chain (back, glutes, hamstrings).',
    muscleGroup: 'Back',
    videoUrl: 'https://www.youtube.com/embed/op9kVnSso6Q',
    tips: [
      'Keep your back flat and chest up.',
      'The bar should travel in a straight vertical line.',
      'Engage your core throughout the entire lift.'
    ],
    difficulty: 'Advanced'
  },
  {
    id: 'back-2',
    name: 'Lat Pulldown',
    description: 'Targets the latissimus dorsi muscles, helping to create width in the back.',
    muscleGroup: 'Back',
    videoUrl: 'https://www.youtube.com/embed/CAwf7n6Luuc',
    tips: [
      'Pull the bar down to your upper chest, not behind your neck.',
      'Control the weight on the way up.',
      'Avoid using momentum to pull the bar down.'
    ],
    difficulty: 'Beginner'
  },

  // LEGS
  {
    id: 'legs-1',
    name: 'Barbell Squat',
    description: 'The king of leg exercises, targeting the quadriceps, hamstrings, and glutes.',
    muscleGroup: 'Legs',
    videoUrl: 'https://www.youtube.com/embed/SW_C1A-rejs',
    tips: [
      'Push through your heels.',
      'Keep your knees in line with your toes.',
      'Lower your hips until they are at least parallel with your knees.'
    ],
    difficulty: 'Intermediate'
  },
  {
    id: 'legs-2',
    name: 'Leg Press',
    description: 'A machine-based leg exercise that allows for heavy loading with less back strain.',
    muscleGroup: 'Legs',
    videoUrl: 'https://www.youtube.com/embed/IZxyjW7MPJQ',
    tips: [
      'Do not lock your knees at the top of the movement.',
      'Keep your back flat against the seat.',
      'Adjust the safety stops before you begin.'
    ],
    difficulty: 'Beginner'
  },

  // ARMS
  {
    id: 'arms-1',
    name: 'Dumbbell Bicep Curl',
    description: 'A fundamental exercise for developing the biceps brachii.',
    muscleGroup: 'Arms',
    videoUrl: 'https://www.youtube.com/embed/ykJmrZ5v0Oo',
    tips: [
      'Keep your elbows tucked into your sides.',
      'Avoid swinging your body to lift the weights.',
      'Rotate your palms upward as you lift.'
    ],
    difficulty: 'Beginner'
  },
  {
    id: 'arms-2',
    name: 'Tricep Rope Pushdown',
    description: 'A cable exercise that targets the triceps, specifically the lateral and medial heads.',
    muscleGroup: 'Arms',
    videoUrl: 'https://www.youtube.com/embed/6FzKuUfEc1U',
    tips: [
      'Pin your elbows to your ribcage.',
      'Flare the ends of the rope apart at the bottom.',
      'Keep your core tight and lean slightly forward.'
    ],
    difficulty: 'Beginner'
  },

  // SHOULDERS
  {
    id: 'shoulders-1',
    name: 'Overhead Press',
    description: 'A compound lift for building strong shoulders and overhead stability.',
    muscleGroup: 'Shoulders',
    videoUrl: 'https://www.youtube.com/embed/2yjwxtZ_Vkg',
    tips: [
      'Squeeze your glutes and core to protect your lower back.',
      'Keep your forearms vertical throughout the lift.',
      'Press the bar slightly backward as it clears your face.'
    ],
    difficulty: 'Intermediate'
  },
  {
    id: 'shoulders-2',
    name: 'Lateral Raises',
    description: 'Isolation exercise targeting the lateral deltoids for shoulder width.',
    muscleGroup: 'Shoulders',
    videoUrl: 'https://www.youtube.com/embed/3VcKaXpzqRo',
    tips: [
      'Lead with your elbows.',
      'Do not lift the weights above shoulder height.',
      'Use a controlled motion on the descent.'
    ],
    difficulty: 'Beginner'
  },

  // CORE
  {
    id: 'core-1',
    name: 'Plank',
    description: 'An isometric core exercise that builds stability and strength throughout the midsection.',
    muscleGroup: 'Core',
    videoUrl: 'https://www.youtube.com/embed/ASdvN_XEl_c',
    tips: [
      'Keep your body in a straight line from head to heels.',
      'Engage your glutes and core.',
      'Avoid letting your hips sag or hike up.'
    ],
    difficulty: 'Beginner'
  },
  {
    id: 'core-2',
    name: 'Hanging Leg Raise',
    description: 'An advanced core exercise primarily targeting the lower abdominals.',
    muscleGroup: 'Core',
    videoUrl: 'https://www.youtube.com/embed/Pr1ieGZ5atk',
    tips: [
      'Try to minimize swinging.',
      'Control the descent of your legs.',
      'Keep your shoulders active and depressed.'
    ],
    difficulty: 'Advanced'
  },
  {
    id: 'back-3',
    name: 'Seated Cable Row',
    description: 'Developed the middle back and strengthens the posture.',
    muscleGroup: 'Back',
    videoUrl: 'https://www.youtube.com/embed/sP_4vybjVOM',
    tips: [
      'Maintain a natural arch in your back.',
      'Pull the handle toward your abdomen.',
      'Squeeze your shoulder blades together at the end.'
    ],
    difficulty: 'Beginner'
  },
  {
    id: 'legs-3',
    name: 'Lunges',
    description: 'A functional movement that challenges balance and strengthens each leg individually.',
    muscleGroup: 'Legs',
    videoUrl: 'https://www.youtube.com/embed/QOVaHwm-Q6U',
    tips: [
      'Keep your torso upright.',
      'Do not let your front knee go past your toes.',
      'Drop your back knee straight toward the floor.'
    ],
    difficulty: 'Beginner'
  },
  {
    id: 'chest-3',
    name: 'Push-Ups',
    description: 'The ultimate bodyweight exercise for chest, shoulders, and triceps.',
    muscleGroup: 'Chest',
    videoUrl: 'https://www.youtube.com/embed/IODxDxX7oi4',
    tips: [
      'Keep your core braced and body in a straight line.',
      'Lower until your chest nearly touches the floor.',
      'Think about pushing the floor away from you.'
    ],
    difficulty: 'Beginner'
  }
];
