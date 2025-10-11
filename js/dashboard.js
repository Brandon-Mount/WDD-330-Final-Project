// js/dashboard.js
// Handles general dashboard logic: greetings, summaries, stats

import { WorkoutLog } from "./workout.js";
import { MealLog } from "./meal.js";

const workoutLog = new WorkoutLog();
const mealLog = new MealLog();

// Render welcome message
export function renderWelcome(username = "User") {
  const el = document.getElementById("welcome");
  if (el) el.textContent = `Welcome back, ${username}`;
}

// Render summary stats (workouts + meals)
export function renderSummary() {
  const el = document.getElementById("summary");
  if (!el) return;

  const workouts = workoutLog.getWorkouts().length;
  const meals = mealLog.getMeals().length;

  el.innerHTML = `
    <small>
      Workouts logged: <strong>${workouts}</strong> |
      Meals logged: <strong>${meals}</strong>
    </small>
  `;
}

// Render recent workouts
export function renderRecentWorkout() {
  const container = document.getElementById("recentWorkout");
  if (!container) return;

  const workouts = workoutLog.getWorkouts();
  if (workouts.length === 0) {
    container.textContent = "No workouts logged yet.";
    return;
  }

  const last = workouts[workouts.length - 1];
  container.innerHTML = `
    <strong>${last.exercise}</strong> - ${last.sets} sets x ${last.reps} reps ${
    last.weight ? `(${last.weight} lbs)` : ""
  }
  `;
}
