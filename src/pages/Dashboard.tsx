import { useState, useEffect, useCallback, useRef } from "react";
import { Dumbbell, BookOpen, Apple, TrendingUp, ClipboardList, LogOut, Menu, Search, Check, Plus, ChevronDown, ChevronUp, X, Wifi, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Link, useNavigate } from "react-router-dom";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { fetchExercises, fetchByBodyPart, searchExercises, getMockExercises, type Exercise } from "@/lib/exerciseDB";
import { searchFood, calcMacros, getAllCommonFoods, type FoodItem } from "@/lib/nutrition";
import { generatePlan, planMonthsMap, type WorkoutExercise } from "@/lib/workoutPlans";
import { isLoggedIn } from "@/lib/auth";
import {
  saveProgressDB, loadProgressDB,
  saveWorkoutDB, loadWorkoutDB,
  saveMealDB, loadMealsDB, deleteMealDB,
} from "@/lib/supabase";

// ── Cloudinary GIF CDN ────────────────────────────────────────────────────────
const CLOUD_NAME = "dmctwhual";
const toKebab = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
const getGifUrl = (name: string) =>
  `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${toKebab(name)}.gif`;

// ── Storage keys ──────────────────────────────────────────────────────────────
const STORAGE_KEYS = {
  user: "trainx7_user",
  workoutDate: "trainx7_workout_date",
  workoutDone: "trainx7_workout_done",
};

const todayStr = () => new Date().toISOString().slice(0, 10);

function loadJSON<T>(key: string, fallback: T): T {
  try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; }
  catch { return fallback; }
}
const saveJSON = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v));
const getUserData = () => loadJSON<Record<string, string>>(STORAGE_KEYS.user, {});

// ── Exercise categories for organised library ─────────────────────────────────
const BODY_PARTS = ["all", "chest", "back", "shoulders", "upper arms", "upper legs", "waist", "cardio"];

// ── 297-exercise organised categories ────────────────────────────────────────
const CATEGORIES = [
  { id: "legs",      label: "Legs & Glutes",   parts: ["upper legs"] },
  { id: "chest",     label: "Chest",            parts: ["chest"] },
  { id: "back",      label: "Back",             parts: ["back"] },
  { id: "shoulders", label: "Shoulders",        parts: ["shoulders"] },
  { id: "arms",      label: "Arms",             parts: ["upper arms"] },
  { id: "core",      label: "Core & Waist",     parts: ["waist"] },
  { id: "cardio",    label: "Cardio",           parts: ["cardio"] },
];

// ── Goal-based workout distribution ──────────────────────────────────────────
const GOAL_FOCUS: Record<string, string[]> = {
  lose:  ["cardio", "waist", "upper legs"],
  build: ["chest", "back", "upper arms", "shoulders", "upper legs"],
  fit:   ["chest", "back", "upper legs", "waist", "cardio"],
};

type MealEntry = { id?: string; name: string; grams: number; cal: number; protein: number; carbs: number; fat: number };

// ── GIF Modal ─────────────────────────────────────────────────────────────────
type GifModalData = { gifUrl: string; name: string; bodyPart?: string; sets?: string; reps?: string; rest?: string };

const GifModal = ({ data, onClose }: { data: GifModalData; onClose: () => void }) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);

  useEffect(() => {
    setImgError(false);
    setImgLoading(true);
  }, [data.gifUrl]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", handleKey); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <div className="relative bg-card border border-border rounded-2xl overflow-hidden max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
        {/* Close button */}
        <button onClick={onClose} className="absolute top-3 right-3 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition-colors">
          <X size={18} />
        </button>

        {/* GIF */}
        <div className="bg-muted flex items-center justify-center" style={{ minHeight: 280 }}>
          {imgError ? (
            <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground p-8">
              <Dumbbell size={48} className="text-neon/40" />
              <p className="text-sm text-center">GIF not available</p>
            </div>
          ) : (
            <>
              {imgLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-neon border-t-transparent rounded-full animate-spin" />
                </div>
              )}
              <img
                src={data.gifUrl}
                alt={data.name}
                className={`w-full object-contain max-h-72 transition-opacity ${imgLoading ? "opacity-0" : "opacity-100"}`}
                onLoad={() => setImgLoading(false)}
                onError={() => { setImgError(true); setImgLoading(false); }}
              />
            </>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-bold text-foreground text-lg capitalize mb-1">{data.name}</h3>
          {data.bodyPart && <p className="text-xs text-neon capitalize mb-3">{data.bodyPart}</p>}
          {(data.sets || data.reps) && (
            <div className="flex gap-3">
              {data.sets && <div className="flex-1 bg-secondary rounded-lg p-2 text-center"><p className="text-xs text-muted-foreground">Sets</p><p className="font-bold text-foreground">{data.sets}</p></div>}
              {data.reps && <div className="flex-1 bg-secondary rounded-lg p-2 text-center"><p className="text-xs text-muted-foreground">Reps</p><p className="font-bold text-foreground">{data.reps}</p></div>}
              {data.rest && <div className="flex-1 bg-secondary rounded-lg p-2 text-center"><p className="text-xs text-muted-foreground">Rest</p><p className="font-bold text-foreground">{data.rest}</p></div>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
type ProgressEntry = { date: string; weight: number };

const tabs = [
  { id: "workout",   label: "Today's Workout", icon: Dumbbell },
  { id: "library",  label: "Exercise Library", icon: BookOpen },
  { id: "nutrition",label: "Nutrition",        icon: Apple },
  { id: "progress", label: "Progress",         icon: TrendingUp },
  { id: "plan",     label: "My Plan",          icon: ClipboardList },
];

// ── Normalise calories field ──────────────────────────────────────────────────
const normalizeCal = (m: ReturnType<typeof calcMacros>): number =>
  (m as { cal?: number; calories?: number }).cal ?? (m as { cal?: number; calories?: number }).calories ?? 0;

// ─────────────────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const [activeTab, setActiveTab]     = useState("workout");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [online, setOnline]           = useState(navigator.onLine);
  const [gifModal, setGifModal]       = useState<GifModalData | null>(null);
  const user     = getUserData();
  const userId   = user.email || user.name || "guest";
  const navigate = useNavigate();

  // Online/offline detection
  useEffect(() => {
    const on  = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);

  // Register PWA service worker
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  useEffect(() => { if (!isLoggedIn()) navigate("/login"); }, [navigate]);

  // ── Workout ───────────────────────────────────────────────────────────────
  const [exercises, setExercises] = useState<(WorkoutExercise & { completed: boolean; gifUrl?: string })[]>([]);
  const [expandedEx, setExpandedEx] = useState<number | null>(null);
  const [workoutLoading, setWorkoutLoading] = useState(true);

  useEffect(() => {
    const goal  = user.goal || "fit";
    const days  = parseInt(user.days) || 3;
    const plan  = generatePlan(goal, days, 1);
    const start = user.planStart ? new Date(user.planStart) : new Date();
    const diff  = Math.floor((new Date().getTime() - start.getTime()) / 86400000);
    const idx   = diff % days;
    const today = plan[0]?.days[idx];
    if (!today) { setWorkoutLoading(false); return; }

    const isToday  = localStorage.getItem(STORAGE_KEYS.workoutDate) === todayStr();
    const savedMap = loadJSON<Record<number, boolean>>(STORAGE_KEYS.workoutDone, {});

    const base = today.exercises.map((ex, i) => ({
      ...ex, completed: isToday ? (savedMap[i] ?? false) : false, gifUrl: getGifUrl(ex.name),
    }));

    if (!isToday) {
      localStorage.setItem(STORAGE_KEYS.workoutDate, todayStr());
      saveJSON(STORAGE_KEYS.workoutDone, {});
    }

    // Sync from Supabase
    if (online) {
      loadWorkoutDB(userId, todayStr()).then(rows => {
        const dbMap: Record<string, boolean> = {};
        rows.forEach((r: { exercise_name: string; completed: boolean }) => { dbMap[r.exercise_name] = r.completed; });
        setExercises(base.map(ex => ({ ...ex, completed: dbMap[ex.name] ?? ex.completed })));
        setWorkoutLoading(false);
      });
    } else {
      setExercises(base);
      setWorkoutLoading(false);
    }
  }, []);

  // Persist workout
  useEffect(() => {
    if (!exercises.length) return;
    const map: Record<number, boolean> = {};
    exercises.forEach((ex, i) => { map[i] = ex.completed; });
    saveJSON(STORAGE_KEYS.workoutDone, map);
    if (online) saveWorkoutDB(userId, todayStr(), exercises.map(e => ({ name: e.name, completed: e.completed })));
  }, [exercises]);

  const toggleExercise = (i: number) =>
    setExercises(prev => prev.map((ex, j) => j === i ? { ...ex, completed: !ex.completed } : ex));

  // ── Library ───────────────────────────────────────────────────────────────
  const [libExercises, setLibExercises]   = useState<Exercise[]>([]);
  const [libLoading, setLibLoading]       = useState(false);
  const [libSearch, setLibSearch]         = useState("");
  const [libFilter, setLibFilter]         = useState("all");
  const [libCategory, setLibCategory]     = useState("all");
  const [selectedEx, setSelectedEx]       = useState<Exercise | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (activeTab !== "library") return;
    setLibLoading(true);
    fetchExercises(60)
      .then(data => { setLibExercises(data.map(ex => ({ ...ex, gifUrl: getGifUrl(ex.name) }))); setLibLoading(false); })
      .catch(() => { setLibExercises(getMockExercises().map(ex => ({ ...ex, gifUrl: getGifUrl(ex.name) }))); setLibLoading(false); });
  }, [activeTab]);

  const handleLibFilter = async (part: string) => {
    setLibFilter(part); setLibLoading(true);
    const data = part === "all" ? await fetchExercises(60) : await fetchByBodyPart(part);
    setLibExercises(data.map(ex => ({ ...ex, gifUrl: getGifUrl(ex.name) })));
    setLibLoading(false);
  };

  const handleLibSearch = useCallback((q: string) => {
    setLibSearch(q);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      if (!q) { fetchExercises(60).then(d => setLibExercises(d.map(ex => ({ ...ex, gifUrl: getGifUrl(ex.name) })))); return; }
      setLibLoading(true);
      const data = await searchExercises(q);
      setLibExercises(data.map(ex => ({ ...ex, gifUrl: getGifUrl(ex.name) })));
      setLibLoading(false);
    }, 300);
  }, []);

  useEffect(() => () => { if (debounceRef.current) clearTimeout(debounceRef.current); }, []);

  // Filter by category (goal-aware)
  const filteredLib = libCategory === "all"
    ? libExercises
    : libExercises.filter(ex => {
        const cat = CATEGORIES.find(c => c.id === libCategory);
        return cat?.parts.includes(ex.bodyPart);
      });

  // ── Nutrition ─────────────────────────────────────────────────────────────
  const [mealSearch, setMealSearch]     = useState("");
  const [foodResults, setFoodResults]   = useState<FoodItem[]>([]);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [grams, setGrams]               = useState("");
  const [searching, setSearching]       = useState(false);
  const [meals, setMeals]               = useState<MealEntry[]>([]);
  const [mealsLoading, setMealsLoading] = useState(true);

  // Load meals from Supabase
  useEffect(() => {
    if (activeTab !== "nutrition") return;
    if (online) {
      loadMealsDB(userId, todayStr()).then(rows => {
        setMeals(rows.map((r: { id: string; meal_name: string; grams: number; calories: number; protein: number; carbs: number; fat: number }) => ({
          id: r.id, name: r.meal_name, grams: r.grams, cal: r.calories,
          protein: r.protein, carbs: r.carbs, fat: r.fat,
        })));
        setMealsLoading(false);
      });
    } else {
      setMealsLoading(false);
    }
  }, [activeTab]);

  const targets = {
    cal:     user.goal === "lose" ? 1800 : user.goal === "build" ? 3000 : 2200,
    protein: user.goal === "build" ? 180 : 130,
    carbs:   user.goal === "lose" ? 150 : 280,
    fat:     70,
  };

  const handleFoodSearch = async () => {
    if (!mealSearch) return;
    setSearching(true);
    const res = await searchFood(mealSearch);
    setFoodResults(res.length ? res : getAllCommonFoods().filter(f => f.name.toLowerCase().includes(mealSearch.toLowerCase())));
    setSearching(false);
  };

  const addMeal = async () => {
    if (!selectedFood || !grams) return;
    const g      = parseFloat(grams);
    const macros = calcMacros(selectedFood, g);
    const cal    = normalizeCal(macros);
    const entry: MealEntry = { name: selectedFood.name, grams: g, cal, protein: macros.protein, carbs: macros.carbs, fat: macros.fat };
    if (online) {
      await saveMealDB(userId, { meal_name: entry.name, grams: g, calories: cal, protein: macros.protein, carbs: macros.carbs, fat: macros.fat });
      const rows = await loadMealsDB(userId, todayStr());
      setMeals(rows.map((r: { id: string; meal_name: string; grams: number; calories: number; protein: number; carbs: number; fat: number }) => ({
        id: r.id, name: r.meal_name, grams: r.grams, cal: r.calories,
        protein: r.protein, carbs: r.carbs, fat: r.fat,
      })));
    } else {
      setMeals(prev => [...prev, entry]);
    }
    setSelectedFood(null); setGrams(""); setMealSearch(""); setFoodResults([]);
  };

  const removeMeal = async (idx: number) => {
    const meal = meals[idx];
    if (meal.id && online) await deleteMealDB(meal.id);
    setMeals(prev => prev.filter((_, i) => i !== idx));
  };

  const totalMacros = meals.reduce((a, m) => ({
    cal: a.cal + m.cal, protein: a.protein + m.protein, carbs: a.carbs + m.carbs, fat: a.fat + m.fat,
  }), { cal: 0, protein: 0, carbs: 0, fat: 0 });

  // ── Progress ──────────────────────────────────────────────────────────────
  const [progressTab, setProgressTab]   = useState("daily");
  const [dailyLog, setDailyLog]         = useState({ weight: "", chest: "", waist: "", arms: "" });
  const [progressHistory, setProgressHistory] = useState<ProgressEntry[]>([]);
  const [progressLoading, setProgressLoading] = useState(true);

  useEffect(() => {
    if (activeTab !== "progress") return;
    if (online) {
      loadProgressDB(userId).then(rows => {
        const hist = rows.map((r: { date: string; weight: number }) => ({ date: r.date, weight: r.weight }));
        setProgressHistory(hist.length ? hist : Array.from({ length: 7 }, (_, i) => ({ date: `Day ${i+1}`, weight: 80 })));
        setProgressLoading(false);
      });
    } else {
      setProgressLoading(false);
    }
  }, [activeTab]);

  const saveProgress = async () => {
    if (!dailyLog.weight) return;
    const entry = { date: new Date().toLocaleDateString(), weight: parseFloat(dailyLog.weight) };
    if (online) {
      await saveProgressDB(userId, {
        weight: parseFloat(dailyLog.weight),
        chest:  dailyLog.chest  ? parseFloat(dailyLog.chest)  : undefined,
        waist:  dailyLog.waist  ? parseFloat(dailyLog.waist)  : undefined,
        arms:   dailyLog.arms   ? parseFloat(dailyLog.arms)   : undefined,
      });
      const rows = await loadProgressDB(userId);
      setProgressHistory(rows.map((r: { date: string; weight: number }) => ({ date: r.date, weight: r.weight })));
    } else {
      setProgressHistory(prev => [...prev, entry]);
    }
    setDailyLog({ weight: "", chest: "", waist: "", arms: "" });
  };

  const weeklyData  = progressHistory.slice(-7).map((p, i)  => ({ day: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i] || `D${i+1}`, weight: p.weight }));
  const monthlyData = progressHistory.slice(-30).map((p, i) => ({ day: i + 1, weight: p.weight }));

  // ── Plan ──────────────────────────────────────────────────────────────────
  const [expandedWeek, setExpandedWeek] = useState<number | null>(0);
  const fullPlan = generatePlan(user.goal || "fit", parseInt(user.days) || 3, planMonthsMap[user.plan] || 1);

  const completed = exercises.filter(e => e.completed).length;

  // ── Logout ────────────────────────────────────────────────────────────────
  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.user);
    localStorage.removeItem(STORAGE_KEYS.workoutDate);
    localStorage.removeItem(STORAGE_KEYS.workoutDone);
    navigate("/login");
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background flex">
      {/* GIF Modal */}
      {gifModal && <GifModal data={gifModal} onClose={() => setGifModal(null)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border flex flex-col transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
        <div className="p-6 border-b border-border">
          <Link to="/" className="text-2xl font-black text-neon glow-text">TrainX7</Link>
          {user.name && <p className="text-xs text-muted-foreground mt-1">Welcome, {user.name}</p>}
          <div className={`flex items-center gap-1 mt-2 text-xs ${online ? "text-green-500" : "text-yellow-500"}`}>
            {online ? <Wifi size={12} /> : <WifiOff size={12} />}
            {online ? "Online" : "Offline mode"}
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? "bg-neon/10 text-neon border border-neon/20" : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
              <tab.icon size={18} />{tab.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground" onClick={handleLogout}>
            <LogOut size={18} className="mr-3" />Log Out
          </Button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-background/80 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="h-16 border-b border-border flex items-center px-4 lg:px-8 bg-card sticky top-0 z-30">
          <button className="lg:hidden mr-4 text-foreground" onClick={() => setSidebarOpen(true)}><Menu size={24} /></button>
          <h1 className="text-lg font-bold text-foreground">{tabs.find(t => t.id === activeTab)?.label}</h1>
          {activeTab === "workout" && <span className="ml-auto text-sm text-neon font-semibold">{completed}/{exercises.length} done</span>}
        </header>

        <div className="flex-1 p-4 lg:p-8 overflow-auto">

          {/* ══ TODAY'S WORKOUT ══ */}
          {activeTab === "workout" && (
            <div className="space-y-4 max-w-2xl">
              <div className="surface-1 border border-border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Today's Progress</span>
                  <span className="text-sm text-neon font-semibold">{completed}/{exercises.length} exercises</span>
                </div>
                <Progress value={exercises.length ? (completed / exercises.length) * 100 : 0} className="h-2 bg-muted [&>div]:bg-neon" />
              </div>

              {workoutLoading && <div className="space-y-3">{Array.from({length:4}).map((_,i)=><div key={i} className="h-24 rounded-lg bg-muted animate-pulse"/>)}</div>}

              {!workoutLoading && exercises.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <Dumbbell size={48} className="mx-auto mb-4 opacity-30" />
                  <p>No workout scheduled. Complete onboarding to get your plan.</p>
                  <Link to="/onboarding"><Button className="mt-4 bg-neon text-primary-foreground">Start Onboarding</Button></Link>
                </div>
              )}

              {exercises.map((ex, i) => (
                <div key={i} className={`surface-1 border rounded-lg overflow-hidden transition-all ${ex.completed ? "border-neon/40 bg-neon/5" : "border-border"}`}>
                  <div className="p-4 flex items-center gap-4">
                    <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center cursor-pointer"
                      onClick={() => ex.gifUrl && setGifModal({ gifUrl: ex.gifUrl, name: ex.name, bodyPart: ex.bodyPart, sets: ex.sets, reps: ex.reps, rest: ex.rest })}>
                      {ex.gifUrl
                        ? <img src={ex.gifUrl} alt={ex.name} className="w-full h-full object-cover hover:scale-110 transition-transform" loading="lazy"
                            onError={e => { (e.currentTarget as HTMLImageElement).style.display='none'; (e.currentTarget.parentElement as HTMLElement).innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-neon" style="color:#39ff14"><path d="M6 5v14"/><path d="M18 5v14"/><path d="M2 12h20"/><path d="M6 9h4"/><path d="M14 9h4"/><path d="M6 15h4"/><path d="M14 15h4"/></svg>'; }} />
                        : <Dumbbell size={24} className="text-neon" />}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/30 rounded-lg">
                        <span className="text-white text-xs font-bold">👁 View</span>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-semibold ${ex.completed ? "text-neon" : "text-foreground"}`}>{ex.name}</h3>
                      <p className="text-sm text-muted-foreground">{ex.sets} sets × {ex.reps} reps · Rest {ex.rest}</p>
                      <p className="text-xs text-neon/60 capitalize">{ex.bodyPart}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button onClick={() => setExpandedEx(expandedEx === i ? null : i)} className="text-muted-foreground hover:text-foreground">
                        {expandedEx === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                      <Button size="sm" onClick={() => toggleExercise(i)}
                        className={ex.completed ? "bg-neon text-primary-foreground" : "bg-secondary text-secondary-foreground"}>
                        {ex.completed ? <><Check size={14} className="mr-1" />Done</> : "Mark Done"}
                      </Button>
                    </div>
                  </div>
                  {expandedEx === i && (
                    <div className="px-4 pb-4 border-t border-border/50 pt-3">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">HOW TO DO IT:</p>
                      <ol className="space-y-1">
                        {((ex as WorkoutExercise & { instructions?: string[] }).instructions?.length
                          ? (ex as WorkoutExercise & { instructions?: string[] }).instructions!
                          : ["Position yourself correctly and ensure good posture","Engage the target muscle before starting","Control the movement — slow on the way down","Breathe out on exertion, breathe in on return","Complete all reps with good form before adding weight"]
                        ).map((s, j) => (
                          <li key={j} className="text-xs text-muted-foreground flex gap-2">
                            <span className="text-neon font-bold">{j+1}.</span>{s}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              ))}

              {completed === exercises.length && exercises.length > 0 && (
                <div className="surface-1 border border-neon/30 rounded-lg p-6 text-center glow">
                  <div className="text-4xl mb-3">🎉</div>
                  <h3 className="text-xl font-bold text-neon mb-2">Workout Complete!</h3>
                  <p className="text-sm text-muted-foreground">Great job! You crushed today's session.</p>
                </div>
              )}
            </div>
          )}

          {/* ══ EXERCISE LIBRARY (297 exercises, organised by category) ══ */}
          {activeTab === "library" && (
            <div>
              {selectedEx ? (
                <div className="max-w-2xl">
                  <button onClick={() => setSelectedEx(null)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 text-sm">
                    <X size={16} /> Back to library
                  </button>
                  <div className="surface-1 border border-border rounded-xl overflow-hidden">
                    <div className="h-64 bg-muted flex items-center justify-center relative group cursor-pointer"
                      onClick={() => selectedEx.gifUrl && setGifModal({ gifUrl: selectedEx.gifUrl, name: selectedEx.name, bodyPart: selectedEx.bodyPart })}>
                      {selectedEx.gifUrl
                        ? <>
                            <img src={selectedEx.gifUrl} alt={selectedEx.name} className="h-full object-contain" loading="lazy"
                              onError={e => { const el = e.currentTarget as HTMLImageElement; el.style.display='none'; const fb = el.parentElement?.querySelector('.gif-fallback') as HTMLElement; if(fb) fb.style.display='flex'; }}
                            />
                            <div className="gif-fallback hidden absolute inset-0 items-center justify-center"><Dumbbell size={64} className="text-neon/40" /></div>
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity text-white font-bold text-sm">
                              🔍 Click to zoom
                            </div>
                          </>
                        : <Dumbbell size={64} className="text-neon" />}
                    </div>
                    <div className="p-6">
                      <h2 className="text-2xl font-bold text-foreground mb-2 capitalize">{selectedEx.name}</h2>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-xs bg-neon/10 text-neon px-3 py-1 rounded-full capitalize">{selectedEx.bodyPart}</span>
                        <span className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full capitalize">{selectedEx.equipment}</span>
                        <span className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full capitalize">Target: {selectedEx.target}</span>
                      </div>
                      {selectedEx.secondaryMuscles?.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-semibold text-muted-foreground mb-2">SECONDARY MUSCLES</p>
                          <div className="flex flex-wrap gap-2">
                            {selectedEx.secondaryMuscles.map(m => <span key={m} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded capitalize">{m}</span>)}
                          </div>
                        </div>
                      )}
                      {selectedEx.instructions?.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground mb-3">INSTRUCTIONS</p>
                          <ol className="space-y-2">
                            {selectedEx.instructions.map((inst, i) => (
                              <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                                <span className="text-neon font-bold flex-shrink-0">{i+1}.</span>{inst}
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Search */}
                  <div className="flex flex-col sm:flex-row gap-3 mb-4">
                    <div className="relative flex-1 max-w-sm">
                      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="Search 297 exercises..." value={libSearch}
                        onChange={e => handleLibSearch(e.target.value)}
                        className="pl-9 bg-card border-border text-foreground" />
                    </div>
                  </div>

                  {/* Category tabs (goal-aware) */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <button onClick={() => { setLibCategory("all"); handleLibFilter("all"); }}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${libCategory === "all" ? "bg-neon text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-neon/20 hover:text-neon"}`}>
                      All
                    </button>
                    {CATEGORIES.map(cat => {
                      const isGoalFocus = GOAL_FOCUS[user.goal || "fit"]?.some(p => cat.parts.includes(p));
                      return (
                        <button key={cat.id} onClick={() => { setLibCategory(cat.id); handleLibFilter(cat.parts[0]); }}
                          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1 ${libCategory === cat.id ? "bg-neon text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-neon/20 hover:text-neon"}`}>
                          {cat.label}
                          {isGoalFocus && <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" title="Recommended for your goal" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Body part filter */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {BODY_PARTS.map(bp => (
                      <button key={bp} onClick={() => { setLibFilter(bp); handleLibFilter(bp); setLibCategory("all"); }}
                        className={`px-3 py-1 rounded-full text-xs capitalize transition-all ${libFilter === bp ? "bg-neon/20 text-neon border border-neon/40" : "text-muted-foreground hover:text-foreground"}`}>
                        {bp}
                      </button>
                    ))}
                  </div>

                  {libLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {Array.from({length:8}).map((_,i) => <div key={i} className="surface-1 border border-border rounded-lg h-52 animate-pulse" />)}
                    </div>
                  ) : (
                    <>
                      <p className="text-xs text-muted-foreground mb-4">{filteredLib.length} exercises</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {filteredLib.map(ex => (
                          <button key={ex.id} onClick={() => setSelectedEx(ex)}
                            className="surface-1 border border-border rounded-lg overflow-hidden hover:border-neon/50 transition-all text-left group">
                            <div className="h-40 bg-muted flex items-center justify-center overflow-hidden relative">
                              {ex.gifUrl
                                ? <>
                                    <img src={ex.gifUrl} alt={ex.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy"
                                      onError={e => { const el = e.currentTarget as HTMLImageElement; el.style.display='none'; const fb = el.parentElement?.querySelector('.gif-fallback') as HTMLElement; if(fb) fb.style.display='flex'; }}
                                    />
                                    <div className="gif-fallback hidden absolute inset-0 items-center justify-center"><Dumbbell size={32} className="text-neon/40" /></div>
                                    <button
                                      onClick={e => { e.stopPropagation(); setGifModal({ gifUrl: ex.gifUrl!, name: ex.name, bodyPart: ex.bodyPart }); }}
                                      className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity text-white text-sm font-bold">
                                      🔍 Zoom
                                    </button>
                                  </>
                                : <Dumbbell size={32} className="text-neon" />}
                            </div>
                            <div className="p-3">
                              <h3 className="font-semibold text-foreground text-sm capitalize leading-tight mb-1">{ex.name}</h3>
                              <p className="text-xs text-neon capitalize">{ex.bodyPart}</p>
                              <p className="text-xs text-muted-foreground capitalize">{ex.equipment}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                  {filteredLib.length === 0 && !libLoading && (
                    <div className="text-center py-12 text-muted-foreground"><Search size={48} className="mx-auto mb-4 opacity-30" /><p>No exercises found.</p></div>
                  )}
                </>
              )}
            </div>
          )}

          {/* ══ NUTRITION ══ */}
          {activeTab === "nutrition" && (
            <div className="max-w-2xl space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Calories", value: totalMacros.cal,     target: targets.cal,     unit: "kcal" },
                  { label: "Protein",  value: totalMacros.protein, target: targets.protein, unit: "g" },
                  { label: "Carbs",    value: totalMacros.carbs,   target: targets.carbs,   unit: "g" },
                  { label: "Fat",      value: totalMacros.fat,     target: targets.fat,     unit: "g" },
                ].map(m => (
                  <div key={m.label} className="surface-1 border border-border rounded-lg p-3 text-center">
                    <div className="text-xs text-muted-foreground mb-1">{m.label}</div>
                    <div className="text-xl font-bold text-foreground">{Math.round(m.value)}<span className="text-xs text-muted-foreground ml-1">{m.unit}</span></div>
                    <div className="text-xs text-muted-foreground mb-2">/ {m.target}{m.unit}</div>
                    <Progress value={Math.min((m.value / m.target) * 100, 100)} className="h-1 bg-muted [&>div]:bg-neon" />
                  </div>
                ))}
              </div>

              <div className="surface-1 border border-border rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-foreground">Add Food</h3>
                <div className="flex gap-2">
                  <Input placeholder="Search food..." value={mealSearch}
                    onChange={e => setMealSearch(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleFoodSearch()}
                    className="bg-card border-border text-foreground flex-1" />
                  <Button onClick={handleFoodSearch} className="bg-neon text-primary-foreground hover:bg-neon/90" disabled={searching}>
                    {searching ? "..." : <Search size={16} />}
                  </Button>
                </div>
                {foodResults.length > 0 && !selectedFood && (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {foodResults.map((f, i) => (
                      <button key={i} onClick={() => setSelectedFood(f)}
                        className="w-full text-left p-3 rounded-lg bg-secondary hover:bg-neon/10 hover:border-neon border border-transparent transition-all">
                        <div className="font-medium text-foreground text-sm">{f.name}</div>
                        <div className="text-xs text-muted-foreground">{f.calories_per_100g} kcal · {f.protein_per_100g}p · {f.carbs_per_100g}c · {f.fat_per_100g}f per 100g</div>
                      </button>
                    ))}
                  </div>
                )}
                {selectedFood && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-neon/10 border border-neon/30 rounded-lg">
                      <div>
                        <p className="font-medium text-foreground text-sm">{selectedFood.name}</p>
                        <p className="text-xs text-muted-foreground">{selectedFood.calories_per_100g} kcal per 100g</p>
                      </div>
                      <button onClick={() => setSelectedFood(null)} className="text-muted-foreground hover:text-foreground"><X size={16} /></button>
                    </div>
                    <div className="flex gap-2">
                      <Input type="number" placeholder="Grams" value={grams} onChange={e => setGrams(e.target.value)}
                        className="bg-card border-border text-foreground w-32" />
                      {grams && (() => {
                        const raw = calcMacros(selectedFood, parseFloat(grams));
                        const c = normalizeCal(raw);
                        return <div className="flex-1 text-xs text-muted-foreground flex items-center gap-3"><span className="text-neon">{c} kcal</span><span>{raw.protein}p</span><span>{raw.carbs}c</span><span>{raw.fat}f</span></div>;
                      })()}
                    </div>
                    <Button onClick={addMeal} className="bg-neon text-primary-foreground hover:bg-neon/90 w-full" disabled={!grams}>
                      <Plus size={16} className="mr-2" /> Add to Log
                    </Button>
                  </div>
                )}
              </div>

              {mealsLoading && <div className="h-20 rounded-lg bg-muted animate-pulse" />}
              {!mealsLoading && meals.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Today's Meals</h3>
                  {meals.map((m, i) => (
                    <div key={i} className="surface-1 border border-border rounded-lg p-3 flex justify-between items-center">
                      <div>
                        <span className="text-foreground font-medium text-sm">{m.name}</span>
                        <span className="text-xs text-muted-foreground ml-2">{m.grams}g</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="text-neon font-semibold">{Math.round(m.cal)} kcal</span>
                        <span>{Math.round(m.protein)}p</span><span>{Math.round(m.carbs)}c</span><span>{Math.round(m.fat)}f</span>
                        <button onClick={() => removeMeal(i)} className="text-muted-foreground hover:text-red-400"><X size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ══ PROGRESS ══ */}
          {activeTab === "progress" && (
            <div className="max-w-3xl space-y-6">
              <div className="flex gap-2 flex-wrap">
                {["daily","weekly","monthly"].map(t => (
                  <Button key={t} size="sm" onClick={() => setProgressTab(t)}
                    className={progressTab === t ? "bg-neon text-primary-foreground" : "bg-secondary text-secondary-foreground"}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </Button>
                ))}
              </div>

              {progressTab === "daily" && (
                <div className="surface-1 border border-border rounded-lg p-6 space-y-4">
                  <h3 className="font-semibold text-foreground">Log Today's Measurements</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[{label:"Weight (kg)",key:"weight"},{label:"Chest (cm)",key:"chest"},{label:"Waist (cm)",key:"waist"},{label:"Arms (cm)",key:"arms"}].map(f => (
                      <div key={f.key}>
                        <label className="text-xs text-muted-foreground mb-1 block">{f.label}</label>
                        <Input type="number" value={dailyLog[f.key as keyof typeof dailyLog]}
                          onChange={e => setDailyLog(prev => ({ ...prev, [f.key]: e.target.value }))}
                          className="bg-card border-border text-foreground" />
                      </div>
                    ))}
                  </div>
                  <Button onClick={saveProgress} className="bg-neon text-primary-foreground hover:bg-neon/90 font-semibold">
                    {online ? "Save to Cloud ☁️" : "Save Locally"}
                  </Button>
                  {progressHistory.length > 1 && (
                    <div className="mt-4 border-t border-border pt-4">
                      <p className="text-xs text-muted-foreground mb-2">Latest: {progressHistory[progressHistory.length-1]?.weight} kg</p>
                      <p className="text-xs text-neon">
                        {progressHistory[progressHistory.length-1].weight < progressHistory[0].weight ? "📉 " : "📈 "}
                        {Math.abs(progressHistory[progressHistory.length-1].weight - progressHistory[0].weight).toFixed(1)} kg since start
                      </p>
                    </div>
                  )}
                </div>
              )}

              {progressLoading && <div className="h-72 rounded-lg bg-muted animate-pulse" />}

              {!progressLoading && progressTab === "weekly" && (
                <div className="surface-1 border border-border rounded-lg p-6">
                  <h3 className="font-semibold text-foreground mb-4">Weekly Weight</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 20% 88%)" />
                      <XAxis dataKey="day" stroke="hsl(215 15% 50%)" />
                      <YAxis stroke="hsl(215 15% 50%)" domain={["dataMin - 1","dataMax + 1"]} />
                      <Tooltip contentStyle={{ backgroundColor:"#fff", border:"1px solid hsl(210 20% 88%)", color:"hsl(215 25% 15%)" }} />
                      <Bar dataKey="weight" fill="hsl(201 85% 58%)" radius={[4,4,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}

              {!progressLoading && progressTab === "monthly" && (
                <div className="surface-1 border border-border rounded-lg p-6">
                  <h3 className="font-semibold text-foreground mb-4">Monthly Progress</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 20% 88%)" />
                      <XAxis dataKey="day" stroke="hsl(215 15% 50%)" />
                      <YAxis stroke="hsl(215 15% 50%)" domain={["dataMin - 1","dataMax + 1"]} />
                      <Tooltip contentStyle={{ backgroundColor:"#fff", border:"1px solid hsl(210 20% 88%)", color:"hsl(215 25% 15%)" }} />
                      <Line type="monotone" dataKey="weight" stroke="hsl(201 85% 58%)" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          )}

          {/* ══ MY PLAN ══ */}
          {activeTab === "plan" && (
            <div className="max-w-2xl space-y-4">
              <div className="surface-1 border border-neon/30 rounded-lg p-6 glow">
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">
                      {user.plan === "1m" ? "Basic" : user.plan === "2m" ? "Standard" : user.plan === "3m" ? "Advanced" : "Elite"} Plan
                    </h3>
                    <p className="text-sm text-muted-foreground capitalize">
                      Goal: {user.goal === "lose" ? "🔥 Lose Weight" : user.goal === "build" ? "💪 Build Muscle" : "⚡ Stay Fit"} · {user.days} days/week
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-neon">
                      {user.plan === "1m" ? "$49" : user.plan === "2m" ? "$89" : user.plan === "3m" ? "$119" : "$399"}
                    </div>
                    <div className="text-xs text-muted-foreground">{planMonthsMap[user.plan] || 1} month(s)</div>
                  </div>
                </div>
              </div>

              {fullPlan.map((week, wi) => (
                <div key={wi} className="surface-1 border border-border rounded-lg overflow-hidden">
                  <button onClick={() => setExpandedWeek(expandedWeek === wi ? null : wi)}
                    className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
                    <h4 className="font-semibold text-foreground">Week {week.week}</h4>
                    {expandedWeek === wi ? <ChevronUp size={16} className="text-neon" /> : <ChevronDown size={16} className="text-muted-foreground" />}
                  </button>
                  {expandedWeek === wi && (
                    <div className="px-4 pb-4 space-y-3 border-t border-border">
                      {week.days.map((day, di) => (
                        <div key={di} className="rounded-lg bg-secondary/30 p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-foreground text-sm">{day.day}</span>
                            <span className="text-xs text-neon">{day.focus}</span>
                          </div>
                          <div className="space-y-1">
                            {day.exercises.map((ex, ei) => (
                              <div key={ei} className="flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">{ex.name}</span>
                                <span className="text-foreground">{ex.sets}×{ex.reps}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
