import { WorkoutLog } from "./workout.js";
import { searchExercises } from "./exercise-api.js";
import { fetchNutrition, renderMeals } from "./nutrition-api.js";
import { MealLog } from "./meal.js";
import * as dashboard from "./dashboard.js";

const workoutLog = new WorkoutLog();
const mealLog = new MealLog();

// Initial renders
workoutLog.render("workout-history");
renderMeals();
dashboard.renderWelcome();
dashboard.renderSummary();
dashboard.renderRecentWorkout();

// Workout form
document.getElementById("workout-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  workoutLog.addWorkout(
    form.exercise.value,
    form.sets.value,
    form.reps.value,
    form.weight.value
  );
  form.reset();
  workoutLog.render("workout-history");
  dashboard.renderSummary();
  dashboard.renderRecentWorkout();
});

// Exercise search
document
  .getElementById("exerciseSearchForm")
  ?.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = document.getElementById("exerciseQuery").value.trim();
    if (query) searchExercises(query);
  });

// Meal form
document.getElementById("meal-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  const food = form.food.value.trim();
  if (food) {
    fetchNutrition(food);
    form.reset();
    setTimeout(() => dashboard.renderSummary(), 500); // small delay to update summary
  }
});
