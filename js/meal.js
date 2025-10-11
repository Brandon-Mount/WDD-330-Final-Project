// js/meal.js
// Handles meal storage and retrieval in localStorage

export class MealLog {
  constructor() {
    this.meals = JSON.parse(localStorage.getItem("meals") || "[]");
  }

  // Add a meal
  addMeal(meal) {
    this.meals.push({ ...meal, date: new Date().toLocaleDateString() });
    localStorage.setItem("meals", JSON.stringify(this.meals));
  }

  // Get all meals
  getMeals() {
    return this.meals;
  }

  // Get last N meals
  getRecentMeals(limit = 3) {
    return this.meals.slice(-limit).reverse();
  }

  // Clear all meals (optional)
  clearMeals() {
    this.meals = [];
    localStorage.removeItem("meals");
  }
}
