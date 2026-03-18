// ExerciseDB API Integration
const BASE_URL = 'https://exercisedb.p.rapidapi.com';
const API_KEY = import.meta.env.VITE_EXERCISEDB_KEY || '';

const headers = {
  'X-RapidAPI-Key': API_KEY,
  'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
};

export type Exercise = {
  id: string;
  name: string;
  bodyPart: string;
  equipment: string;
  gifUrl: string;
  target: string;
  secondaryMuscles: string[];
  instructions: string[];
};

export const fetchExercises = async (limit = 20, offset = 0): Promise<Exercise[]> => {
  if (!API_KEY) return getMockExercises();
  try {
    const res = await fetch(`${BASE_URL}/exercises?limit=${limit}&offset=${offset}`, { headers });
    return res.json();
  } catch {
    return getMockExercises();
  }
};

export const fetchByBodyPart = async (bodyPart: string): Promise<Exercise[]> => {
  if (!API_KEY || bodyPart === 'all') return fetchExercises();
  try {
    const res = await fetch(`${BASE_URL}/exercises/bodyPart/${bodyPart}`, { headers });
    return res.json();
  } catch {
    return getMockExercises();
  }
};

export const searchExercises = async (name: string): Promise<Exercise[]> => {
  if (!API_KEY) return getMockExercises().filter(e => e.name.toLowerCase().includes(name.toLowerCase()));
  try {
    const res = await fetch(`${BASE_URL}/exercises/name/${name}`, { headers });
    return res.json();
  } catch {
    return getMockExercises();
  }
};

// Mock data for demo when no API key
// ⚠️ Names must match exactly the Cloudinary public_ids (kebab-case)
export const getMockExercises = (): Exercise[] => [
  { id: '1',  name: 'Close Grip Bench Press',        bodyPart: 'chest',      equipment: 'barbell',          gifUrl: '', target: 'pectorals',  secondaryMuscles: ['triceps', 'delts'],    instructions: ['Lie on bench', 'Grip bar close', 'Lower to chest', 'Press up'] },
  { id: '2',  name: 'Back Squat',                    bodyPart: 'upper legs', equipment: 'barbell',          gifUrl: '', target: 'quads',      secondaryMuscles: ['glutes', 'hamstrings'], instructions: ['Stand with bar', 'Squat down', 'Drive up'] },
  { id: '3',  name: 'Conventional Deadlift',         bodyPart: 'back',       equipment: 'barbell',          gifUrl: '', target: 'spine',      secondaryMuscles: ['glutes', 'hamstrings'], instructions: ['Stand over bar', 'Hinge hips', 'Pull up'] },
  { id: '4',  name: 'Chin Up',                       bodyPart: 'back',       equipment: 'body weight',      gifUrl: '', target: 'lats',       secondaryMuscles: ['biceps'],              instructions: ['Hang from bar', 'Pull chin over bar', 'Lower down'] },
  { id: '5',  name: 'Overhead Press',                bodyPart: 'shoulders',  equipment: 'barbell',          gifUrl: '', target: 'delts',      secondaryMuscles: ['triceps'],             instructions: ['Hold bar at shoulders', 'Press overhead', 'Lower back'] },
  { id: '6',  name: 'Dumbbell Bicep Curl',           bodyPart: 'upper arms', equipment: 'dumbbell',         gifUrl: '', target: 'biceps',     secondaryMuscles: ['brachialis'],          instructions: ['Hold dumbbells', 'Curl up', 'Lower down'] },
  { id: '7',  name: 'Cable Tricep Extension',        bodyPart: 'upper arms', equipment: 'cable',            gifUrl: '', target: 'triceps',    secondaryMuscles: [],                      instructions: ['Hold cable', 'Push down', 'Return'] },
  { id: '8',  name: 'Leg Press',                     bodyPart: 'upper legs', equipment: 'leverage machine', gifUrl: '', target: 'quads',      secondaryMuscles: ['glutes'],              instructions: ['Sit in machine', 'Press platform', 'Lower back'] },
  { id: '9',  name: 'Decline Dumbbell Fly',          bodyPart: 'chest',      equipment: 'dumbbell',         gifUrl: '', target: 'pectorals',  secondaryMuscles: ['delts'],               instructions: ['Lie on decline bench', 'Hold dumbbells wide', 'Bring together', 'Return'] },
  { id: '10', name: 'Romanian Deadlift',             bodyPart: 'upper legs', equipment: 'barbell',          gifUrl: '', target: 'hamstrings', secondaryMuscles: ['glutes'],              instructions: ['Hold bar', 'Hinge at hips', 'Feel stretch', 'Return'] },
  { id: '11', name: 'Lat Pull Down',                 bodyPart: 'back',       equipment: 'cable',            gifUrl: '', target: 'lats',       secondaryMuscles: ['biceps'],              instructions: ['Sit at machine', 'Pull bar down', 'Return slowly'] },
  { id: '12', name: 'Plank',                         bodyPart: 'waist',      equipment: 'body weight',      gifUrl: '', target: 'abs',        secondaryMuscles: ['glutes'],              instructions: ['Get in push-up position', 'Hold for time', 'Keep body straight'] },
  { id: '13', name: 'Incline Push Up',               bodyPart: 'chest',      equipment: 'body weight',      gifUrl: '', target: 'pectorals',  secondaryMuscles: ['triceps'],             instructions: ['Hands on elevated surface', 'Lower chest', 'Push up'] },
  { id: '14', name: 'Dumbbell Bulgarian Split Squat', bodyPart: 'upper legs', equipment: 'dumbbell',        gifUrl: '', target: 'glutes',      secondaryMuscles: ['hamstrings'],          instructions: ['Rear foot on bench', 'Lower down', 'Drive up'] },
  { id: '15', name: 'Face Pull',                     bodyPart: 'shoulders',  equipment: 'cable',            gifUrl: '', target: 'delts',      secondaryMuscles: ['traps'],               instructions: ['Set cable high', 'Pull to face', 'Return slowly'] },
  { id: '16', name: 'Dumbbell Lateral Raise',        bodyPart: 'shoulders',  equipment: 'dumbbell',         gifUrl: '', target: 'delts',      secondaryMuscles: [],                      instructions: ['Hold dumbbells', 'Raise to sides', 'Lower slowly'] },
  { id: '17', name: 'Dumbbell Romanian Deadlift',    bodyPart: 'upper legs', equipment: 'dumbbell',         gifUrl: '', target: 'glutes',      secondaryMuscles: ['hamstrings'],          instructions: ['Hold dumbbells', 'Hinge at hips', 'Feel stretch', 'Return'] },
  { id: '18', name: 'Standing Calf Raise',           bodyPart: 'lower legs', equipment: 'leverage machine', gifUrl: '', target: 'calves',     secondaryMuscles: [],                      instructions: ['Stand on edge', 'Raise heels', 'Lower slowly'] },
  { id: '19', name: 'Leg Curl',                      bodyPart: 'upper legs', equipment: 'leverage machine', gifUrl: '', target: 'hamstrings', secondaryMuscles: [],                      instructions: ['Lie on machine', 'Curl legs up', 'Lower slowly'] },
  { id: '20', name: 'Leg Extension',                 bodyPart: 'upper legs', equipment: 'leverage machine', gifUrl: '', target: 'quads',      secondaryMuscles: [],                      instructions: ['Sit in machine', 'Extend legs', 'Lower slowly'] },
  { id: '21', name: 'Dumbbell Row',                  bodyPart: 'back',       equipment: 'dumbbell',         gifUrl: '', target: 'lats',       secondaryMuscles: ['biceps'],              instructions: ['Place knee on bench', 'Row dumbbell up', 'Lower slowly'] },
  { id: '22', name: 'Skull Crusher',                 bodyPart: 'upper arms', equipment: 'barbell',          gifUrl: '', target: 'triceps',    secondaryMuscles: ['chest'],               instructions: ['Lie on bench', 'Lower bar to forehead', 'Extend arms'] },
  { id: '23', name: 'Cable Hammer Curl',             bodyPart: 'upper arms', equipment: 'cable',            gifUrl: '', target: 'biceps',     secondaryMuscles: [],                      instructions: ['Hold rope attachment', 'Curl up', 'Lower slowly'] },
  { id: '24', name: 'Mountain Climber',              bodyPart: 'waist',      equipment: 'body weight',      gifUrl: '', target: 'abs',        secondaryMuscles: ['shoulders'],           instructions: ['Start in plank', 'Drive knees alternately', 'Keep hips level'] },
];
