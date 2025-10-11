// js/nutrition-api.js
// Handles OpenFoodFacts API integration for meal and nutrition data
// No API key needed

const API_URL = "https://world.openfoodfacts.org/cgi/search.pl";

// Fetch nutrition data based on food query
export async function fetchNutrition(query) {
  const container = document.getElementById("nutritionSnap");
  container.innerHTML = `<div class="spinner"></div>`;

  try {
    const res = await fetch(
      `${API_URL}?search_terms=${encodeURIComponent(
        query
      )}&search_simple=1&action=process&json=1&page_size=1`
    );
    const data = await res.json();

    if (!data.products || data.products.length === 0) {
      container.innerHTML = `<p class="text-muted">No nutrition data found for "${query}".</p>`;
      return;
    }

    const food = data.products[0];
    const nutrients = food.nutriments || {};

    container.innerHTML = `
      <div class="card">
        <div class="card-body">
          <h5>${food.product_name || query}</h5>
          <p><strong>Calories:</strong> ${
            nutrients["energy-kcal_100g"] || "N/A"
          } kcal</p>
          <p><strong>Protein:</strong> ${
            nutrients["proteins_100g"] || "N/A"
          } g</p>
          <p><strong>Carbs:</strong> ${
            nutrients["carbohydrates_100g"] || "N/A"
          } g</p>
          <p><strong>Fat:</strong> ${nutrients["fat_100g"] || "N/A"} g</p>
        </div>
      </div>
    `;

    saveMeal({
      name: food.product_name || query,
      calories: nutrients["energy-kcal_100g"] || 0,
      protein: nutrients["proteins_100g"] || 0,
      carbs: nutrients["carbohydrates_100g"] || 0,
      fat: nutrients["fat_100g"] || 0,
    });
  } catch (err) {
    console.error("Error fetching nutrition data:", err);
    container.innerHTML = `<p class="text-danger">Error loading nutrition data. Try again later.</p>`;
  }
}

// Save meals to localStorage
function saveMeal(food) {
  const storedMeals = JSON.parse(localStorage.getItem("meals") || "[]");
  storedMeals.push({ ...food, date: new Date().toLocaleDateString() });
  localStorage.setItem("meals", JSON.stringify(storedMeals));
}

// Render recent meals from localStorage
export function renderMeals() {
  const container = document.getElementById("nutritionSnap");
  const meals = JSON.parse(localStorage.getItem("meals") || "[]");

  if (meals.length === 0) {
    container.innerHTML = `<p class="text-muted">No meals logged yet.</p>`;
    return;
  }

  container.innerHTML = meals
    .slice(-3)
    .reverse()
    .map(
      (m) => `
      <div class="card mb-2">
        <div class="card-body">
          <strong>${m.name}</strong><br>
          <small>${m.calories} kcal | P: ${m.protein}g | C: ${m.carbs}g | F: ${m.fat}g</small><br>
          <span class="text-muted small">${m.date}</span>
        </div>
      </div>`
    )
    .join("");
}
