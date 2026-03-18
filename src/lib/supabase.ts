import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://nadkjxhighovzxxwhnby.supabase.co";
const SUPABASE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5hZGtqeGhpZ2hvdnp4eHdobmJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2OTY5MTQsImV4cCI6MjA4OTI3MjkxNH0.Ms4ZP7UpHgF70Sq6FtA52k73j8wuj3FRUHo4K1-2id8";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

// ── Progress ──────────────────────────────────────────────────────────────────
export async function saveProgressDB(userId: string, data: { weight?: number; chest?: number; waist?: number; arms?: number }) {
  const { error } = await supabase.from("user_progress").upsert({
    user_id: userId,
    date: new Date().toISOString().slice(0, 10),
    ...data,
  }, { onConflict: "user_id,date" });
  return !error;
}

export async function loadProgressDB(userId: string) {
  const { data } = await supabase
    .from("user_progress")
    .select("*")
    .eq("user_id", userId)
    .order("date", { ascending: true });
  return data ?? [];
}

// ── Workout completions ───────────────────────────────────────────────────────
export async function saveWorkoutDB(userId: string, date: string, exercises: { name: string; completed: boolean }[]) {
  const rows = exercises.map(ex => ({
    user_id: userId,
    date,
    exercise_name: ex.name,
    completed: ex.completed,
  }));
  const { error } = await supabase.from("workout_completions").upsert(rows, { onConflict: "user_id,date,exercise_name" });
  return !error;
}

export async function loadWorkoutDB(userId: string, date: string) {
  const { data } = await supabase
    .from("workout_completions")
    .select("*")
    .eq("user_id", userId)
    .eq("date", date);
  return data ?? [];
}

// ── Meals ─────────────────────────────────────────────────────────────────────
export async function saveMealDB(userId: string, meal: { meal_name: string; grams: number; calories: number; protein: number; carbs: number; fat: number }) {
  const { error } = await supabase.from("meal_logs").insert({
    user_id: userId,
    date: new Date().toISOString().slice(0, 10),
    ...meal,
  });
  return !error;
}

export async function loadMealsDB(userId: string, date: string) {
  const { data } = await supabase
    .from("meal_logs")
    .select("*")
    .eq("user_id", userId)
    .eq("date", date);
  return data ?? [];
}

export async function deleteMealDB(id: string) {
  const { error } = await supabase.from("meal_logs").delete().eq("id", id);
  return !error;
}
