// Workout Plans generator based on user profile
export type WorkoutDay = {
  day: string;
  focus: string;
  exercises: WorkoutExercise[];
  isRest: boolean;
};

export type WorkoutExercise = {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  bodyPart: string;
  gifUrl?: string;
};

export type WeekPlan = {
  week: number;
  days: WorkoutDay[];
};

const exercisesByGoal = {
  lose: {
    chest:     [{ name: 'Incline Push Up', sets: 3, reps: '15-20', rest: '45s', bodyPart: 'chest' }, { name: 'Incline Push Up', sets: 3, reps: '12-15', rest: '45s', bodyPart: 'chest' }, { name: 'Cable Reverse Fly', sets: 3, reps: '15', rest: '45s', bodyPart: 'chest' }, { name: 'Dumbbell Shoulder Press', sets: 3, reps: '12-15', rest: '45s', bodyPart: 'chest' }, { name: 'Pike Push Up', sets: 3, reps: '12', rest: '45s', bodyPart: 'chest' }, { name: 'Close Grip Bench Press', sets: 3, reps: '10-12', rest: '45s', bodyPart: 'chest' }],
    back:      [{ name: 'Weighted Pull Up', sets: 3, reps: '8-12', rest: '60s', bodyPart: 'back' }, { name: 'Underhand Barbell Row', sets: 3, reps: '12-15', rest: '60s', bodyPart: 'back' }, { name: 'Lat Pull Down', sets: 3, reps: '15', rest: '45s', bodyPart: 'back' }, { name: 'Seated Cable Row', sets: 3, reps: '15', rest: '45s', bodyPart: 'back' }, { name: 'Face Pull', sets: 3, reps: '15', rest: '45s', bodyPart: 'back' }, { name: 'Dumbbell Row', sets: 3, reps: '12 each', rest: '45s', bodyPart: 'back' }],
    legs:      [{ name: 'Back Squat', sets: 4, reps: '15-20', rest: '60s', bodyPart: 'upper legs' }, { name: 'Dumbbell Lunge', sets: 3, reps: '12 each', rest: '45s', bodyPart: 'upper legs' }, { name: 'Leg Press', sets: 3, reps: '15', rest: '60s', bodyPart: 'upper legs' }, { name: 'Climbing Stairs', sets: 3, reps: '12 each', rest: '45s', bodyPart: 'upper legs' }, { name: 'Abdominal Hip Thrust', sets: 3, reps: '20', rest: '30s', bodyPart: 'upper legs' }, { name: 'Standing Calf Raise', sets: 3, reps: '20', rest: '30s', bodyPart: 'lower legs' }],
    shoulders: [{ name: 'Dumbbell Lateral Raise', sets: 3, reps: '15', rest: '45s', bodyPart: 'shoulders' }, { name: 'Dumbbell Front Raise', sets: 3, reps: '12', rest: '45s', bodyPart: 'shoulders' }, { name: 'Face Pull', sets: 3, reps: '15', rest: '45s', bodyPart: 'shoulders' }, { name: 'Dumbbell Shoulder Press', sets: 3, reps: '12', rest: '60s', bodyPart: 'shoulders' }, { name: 'Reverse Pec Deck Fly Machine', sets: 3, reps: '15', rest: '45s', bodyPart: 'shoulders' }, { name: 'Barbell Upright Row', sets: 3, reps: '12', rest: '45s', bodyPart: 'shoulders' }],
    arms:      [{ name: 'Dumbbell Bicep Curl', sets: 3, reps: '15', rest: '45s', bodyPart: 'upper arms' }, { name: 'Skull Crusher', sets: 3, reps: '12-15', rest: '45s', bodyPart: 'upper arms' }, { name: 'Dumbbell Hammer Curl', sets: 3, reps: '12', rest: '45s', bodyPart: 'upper arms' }, { name: 'Cable Tricep Extension', sets: 3, reps: '15', rest: '45s', bodyPart: 'upper arms' }, { name: 'Dumbbell Preacher Curl', sets: 3, reps: '12 each', rest: '45s', bodyPart: 'upper arms' }, { name: 'Cable Overhead Tricep Extension', sets: 3, reps: '12', rest: '45s', bodyPart: 'upper arms' }],
    core:      [{ name: 'Plank', sets: 3, reps: '45s', rest: '30s', bodyPart: 'waist' }, { name: 'Crunch', sets: 3, reps: '20', rest: '30s', bodyPart: 'waist' }, { name: 'Mountain Climber', sets: 3, reps: '30s', rest: '30s', bodyPart: 'waist' }, { name: 'Air Bicycle Abs', sets: 3, reps: '20', rest: '30s', bodyPart: 'waist' }, { name: 'Cable Twist', sets: 3, reps: '15', rest: '30s', bodyPart: 'waist' }, { name: 'Leg Raise', sets: 3, reps: '15', rest: '30s', bodyPart: 'waist' }],
  },
  build: {
    chest:     [{ name: 'Close Grip Bench Press', sets: 4, reps: '6-8', rest: '90s', bodyPart: 'chest' }, { name: 'Incline Dumbbell Twist Press', sets: 3, reps: '8-10', rest: '90s', bodyPart: 'chest' }, { name: 'Close Grip Bench Press', sets: 3, reps: '8', rest: '90s', bodyPart: 'chest' }, { name: 'Cable Reverse Fly', sets: 3, reps: '12', rest: '60s', bodyPart: 'chest' }, { name: 'Decline Chest Press Machine', sets: 3, reps: '8-10', rest: '90s', bodyPart: 'chest' }, { name: 'Barbell Pullover', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'chest' }],
    back:      [{ name: 'Conventional Deadlift', sets: 4, reps: '5', rest: '2min', bodyPart: 'back' }, { name: 'Weighted Pull Up', sets: 4, reps: '6-8', rest: '90s', bodyPart: 'back' }, { name: 'Paused Barbell Row', sets: 4, reps: '8', rest: '90s', bodyPart: 'back' }, { name: 'Seated Cable Row', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'back' }, { name: 'T Bar Row Machine', sets: 3, reps: '8-10', rest: '90s', bodyPart: 'back' }, { name: 'Cable Straight Arm Pulldown', sets: 3, reps: '12', rest: '60s', bodyPart: 'back' }],
    legs:      [{ name: 'Back Squat', sets: 5, reps: '5', rest: '2min', bodyPart: 'upper legs' }, { name: 'Romanian Deadlift', sets: 4, reps: '8', rest: '90s', bodyPart: 'upper legs' }, { name: 'Leg Press', sets: 4, reps: '10', rest: '90s', bodyPart: 'upper legs' }, { name: 'Leg Curl', sets: 3, reps: '12', rest: '60s', bodyPart: 'upper legs' }, { name: 'Smith Machine Squat', sets: 3, reps: '10', rest: '90s', bodyPart: 'upper legs' }, { name: 'Standing Calf Raise', sets: 4, reps: '15', rest: '45s', bodyPart: 'lower legs' }],
    shoulders: [{ name: 'Overhead Press', sets: 4, reps: '6-8', rest: '90s', bodyPart: 'shoulders' }, { name: 'Arnold Dumbbell Press', sets: 3, reps: '10', rest: '60s', bodyPart: 'shoulders' }, { name: 'Dumbbell Lateral Raise', sets: 4, reps: '12-15', rest: '45s', bodyPart: 'shoulders' }, { name: 'Reverse Pec Deck Fly Machine', sets: 3, reps: '15', rest: '45s', bodyPart: 'shoulders' }, { name: 'Barbell Upright Row', sets: 3, reps: '10', rest: '60s', bodyPart: 'shoulders' }, { name: 'Cable Lateral Raise', sets: 3, reps: '12-15', rest: '45s', bodyPart: 'shoulders' }],
    arms:      [{ name: 'Reverse Barbell Curl', sets: 4, reps: '8-10', rest: '60s', bodyPart: 'upper arms' }, { name: 'Dumbbell Hammer Curl', sets: 3, reps: '10', rest: '60s', bodyPart: 'upper arms' }, { name: 'Skull Crusher', sets: 4, reps: '8-10', rest: '60s', bodyPart: 'upper arms' }, { name: 'Cable Tricep Extension', sets: 3, reps: '12', rest: '45s', bodyPart: 'upper arms' }, { name: 'Incline Dumbbell Curl', sets: 3, reps: '10', rest: '60s', bodyPart: 'upper arms' }, { name: 'Close Grip Bench Press', sets: 3, reps: '8-10', rest: '60s', bodyPart: 'upper arms' }],
    core:      [{ name: 'Abdominal Crunch Machine', sets: 3, reps: '15', rest: '45s', bodyPart: 'waist' }, { name: 'Hanging Leg Raise', sets: 3, reps: '12', rest: '60s', bodyPart: 'waist' }, { name: 'Plank', sets: 3, reps: '60s', rest: '45s', bodyPart: 'waist' }, { name: 'Abs Roll Out', sets: 3, reps: '10', rest: '60s', bodyPart: 'waist' }, { name: 'Hanging Leg Raise', sets: 3, reps: '8', rest: '60s', bodyPart: 'waist' }, { name: 'Weighted Crunch', sets: 3, reps: '15', rest: '45s', bodyPart: 'waist' }],
  },
  fit: {
    chest:     [{ name: 'Incline Push Up', sets: 3, reps: '12-15', rest: '60s', bodyPart: 'chest' }, { name: 'Dumbbell Shoulder Press', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'chest' }, { name: 'Cable Reverse Fly', sets: 3, reps: '12-15', rest: '60s', bodyPart: 'chest' }, { name: 'Incline Push Up', sets: 3, reps: '12', rest: '60s', bodyPart: 'chest' }, { name: 'Decline Dumbbell Fly', sets: 3, reps: '12', rest: '60s', bodyPart: 'chest' }, { name: 'Close Grip Bench Press', sets: 3, reps: '10', rest: '60s', bodyPart: 'chest' }],
    back:      [{ name: 'Weighted Pull Up', sets: 3, reps: '8-10', rest: '90s', bodyPart: 'back' }, { name: 'Dumbbell Row', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'back' }, { name: 'Lat Pull Down', sets: 3, reps: '12', rest: '60s', bodyPart: 'back' }, { name: 'Seated Cable Row', sets: 3, reps: '12', rest: '60s', bodyPart: 'back' }, { name: 'Underhand Barbell Row', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'back' }, { name: 'Face Pull', sets: 3, reps: '15', rest: '45s', bodyPart: 'back' }],
    legs:      [{ name: 'Back Squat', sets: 3, reps: '10-12', rest: '90s', bodyPart: 'upper legs' }, { name: 'Dumbbell Lunge', sets: 3, reps: '10 each', rest: '60s', bodyPart: 'upper legs' }, { name: 'Leg Press', sets: 3, reps: '12', rest: '60s', bodyPart: 'upper legs' }, { name: 'Romanian Deadlift', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'upper legs' }, { name: 'Leg Curl', sets: 3, reps: '12', rest: '60s', bodyPart: 'upper legs' }, { name: 'Standing Calf Raise', sets: 3, reps: '15', rest: '45s', bodyPart: 'lower legs' }],
    shoulders: [{ name: 'Dumbbell Shoulder Press', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'shoulders' }, { name: 'Dumbbell Lateral Raise', sets: 3, reps: '12-15', rest: '45s', bodyPart: 'shoulders' }, { name: 'Face Pull', sets: 3, reps: '15', rest: '45s', bodyPart: 'shoulders' }, { name: 'Dumbbell Front Raise', sets: 3, reps: '12', rest: '45s', bodyPart: 'shoulders' }, { name: 'Reverse Pec Deck Fly Machine', sets: 3, reps: '15', rest: '45s', bodyPart: 'shoulders' }, { name: 'Arnold Dumbbell Press', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'shoulders' }],
    arms:      [{ name: 'Dumbbell Bicep Curl', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'upper arms' }, { name: 'Cable Tricep Extension', sets: 3, reps: '12', rest: '60s', bodyPart: 'upper arms' }, { name: 'Dumbbell Hammer Curl', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'upper arms' }, { name: 'Skull Crusher', sets: 3, reps: '10-12', rest: '60s', bodyPart: 'upper arms' }, { name: 'Dumbbell Preacher Curl', sets: 3, reps: '12 each', rest: '45s', bodyPart: 'upper arms' }, { name: 'Cable Overhead Tricep Extension', sets: 3, reps: '12', rest: '45s', bodyPart: 'upper arms' }],
    core:      [{ name: 'Plank', sets: 3, reps: '45s', rest: '30s', bodyPart: 'waist' }, { name: 'Air Bicycle Abs', sets: 3, reps: '20', rest: '30s', bodyPart: 'waist' }, { name: 'Cable Twist', sets: 3, reps: '15', rest: '30s', bodyPart: 'waist' }, { name: 'Leg Raise', sets: 3, reps: '15', rest: '30s', bodyPart: 'waist' }, { name: 'Mountain Climber', sets: 3, reps: '30s', rest: '30s', bodyPart: 'waist' }, { name: 'Hollow Position', sets: 3, reps: '10 each', rest: '30s', bodyPart: 'waist' }],
  },
};

type GoalKey = keyof typeof exercisesByGoal;
type MuscleKey = keyof typeof exercisesByGoal.build;

const splitsByDays: Record<number, { day: string; focus: string; muscle: MuscleKey | 'rest' }[]> = {
  3: [
    { day: 'Day 1', focus: 'Push (Chest + Shoulders + Triceps)', muscle: 'chest' },
    { day: 'Day 2', focus: 'Pull (Back + Biceps)', muscle: 'back' },
    { day: 'Day 3', focus: 'Legs + Core', muscle: 'legs' },
  ],
  4: [
    { day: 'Day 1', focus: 'Chest + Triceps', muscle: 'chest' },
    { day: 'Day 2', focus: 'Back + Biceps', muscle: 'back' },
    { day: 'Day 3', focus: 'Legs', muscle: 'legs' },
    { day: 'Day 4', focus: 'Shoulders + Core', muscle: 'shoulders' },
  ],
  5: [
    { day: 'Day 1', focus: 'Chest', muscle: 'chest' },
    { day: 'Day 2', focus: 'Back', muscle: 'back' },
    { day: 'Day 3', focus: 'Legs', muscle: 'legs' },
    { day: 'Day 4', focus: 'Shoulders', muscle: 'shoulders' },
    { day: 'Day 5', focus: 'Arms + Core', muscle: 'arms' },
  ],
  6: [
    { day: 'Day 1', focus: 'Chest + Triceps', muscle: 'chest' },
    { day: 'Day 2', focus: 'Back + Biceps', muscle: 'back' },
    { day: 'Day 3', focus: 'Legs', muscle: 'legs' },
    { day: 'Day 4', focus: 'Shoulders + Core', muscle: 'shoulders' },
    { day: 'Day 5', focus: 'Arms', muscle: 'arms' },
    { day: 'Day 6', focus: 'Full Body / Cardio', muscle: 'core' },
  ],
};

export const generatePlan = (goal: string, trainingDays: number, planMonths: number): WeekPlan[] => {
  const g = (goal as GoalKey) in exercisesByGoal ? (goal as GoalKey) : 'fit';
  const days = trainingDays in splitsByDays ? trainingDays : 3;
  const weeks = planMonths * 4;
  const split = splitsByDays[days];
  const exDB = exercisesByGoal[g];

  return Array.from({ length: weeks }, (_, wIdx) => ({
    week: wIdx + 1,
    days: split.map(s => ({
      day: s.day,
      focus: s.focus,
      isRest: false,
      exercises: s.muscle === 'rest' ? [] : (exDB[s.muscle as MuscleKey] || exDB.core).slice(0, 6),
    })),
  }));
};

export const planMonthsMap: Record<string, number> = {
  '1m': 1, '2m': 2, '3m': 3, '12m': 12,
};
