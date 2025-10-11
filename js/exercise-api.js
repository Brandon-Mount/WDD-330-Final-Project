// js/exercise-api.js
// Handles ExerciseDB API integration for exercise search
// API: https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb

const API_URL = "https://exercisedb.p.rapidapi.com/exercises";
const API_HEADERS = {
  "X-RapidAPI-Key": "fsd81f886bmshb51f08bc2ea568p143a02jsn749da7c7a449", // replace with your key
  "X-RapidAPI-Host": "exercisedb.p.rapidapi.com",
};

// Fetch exercises by name
export async function searchExercises(query) {
  const container = document.getElementById("exerciseResults");
  container.innerHTML = `<div class="spinner"></div>`;

  try {
    const res = await fetch(`${API_URL}/name/${encodeURIComponent(query)}`, {
      headers: API_HEADERS,
    });
    const data = await res.json();

    if (!Array.isArray(data) || data.length === 0) {
      container.innerHTML = `<p class="text-muted">No exercises found.</p>`;
      return;
    }

    container.innerHTML = data
      .slice(0, 8)
      .map(
        (ex) => `
        <div class="card mb-2">
          <div class="card-body">
            <h5>${ex.name}</h5>
            <p class="small text-muted">Target: ${ex.target}</p>
            <p class="small">Equipment: ${ex.equipment}</p>
            <img src="${ex.gifUrl}" alt="${ex.name}" class="img-fluid rounded" />
          </div>
        </div>`
      )
      .join("");
  } catch (err) {
    console.error("Error fetching exercises:", err);
    container.innerHTML = `<p class="text-danger">Error fetching exercises. Try again later.</p>`;
  }
}
