// exercise-api.js - ExerciseDB API stub for Week 5

export async function loadExercises() {
  const container = document.getElementById("exercise-list");
  if (!container) return;

  container.innerHTML = '<div class="spinner"></div>';

  try {
    // Placeholder exercises (Week 6 will connect to ExerciseDB)
    const data = [
      { name: "Push Ups", muscle: "Chest", equipment: "Bodyweight" },
      { name: "Squats", muscle: "Legs", equipment: "Bodyweight" },
      { name: "Bicep Curls", muscle: "Arms", equipment: "Dumbbell" },
    ];

    setTimeout(() => {
      container.innerHTML = data
        .map(
          (ex) => `
<div class="card">
<h3>${ex.name}</h3>
<p><strong>Muscle:</strong> ${ex.muscle}</p>
<p><strong>Equipment:</strong> ${ex.equipment}</p>
</div>
`
        )
        .join("");
    }, 800);
  } catch (error) {
    console.error("Error loading exercises:", error);
    container.textContent = "Failed to load exercises.";
  }
}
