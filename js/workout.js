// js/workout.js
// Handles logging, saving, and displaying user workouts
// Organized as a class for modularity and clarity

export class WorkoutLog {
  constructor() {
    this.workouts = this.loadWorkouts();
  }

  // Load workouts from localStorage
  loadWorkouts() {
    try {
      const data = localStorage.getItem("workouts");
      return data ? JSON.parse(data) : [];
    } catch (err) {
      console.error("Error loading workouts:", err);
      return [];
    }
  }

  // Save current workouts to localStorage
  saveWorkouts() {
    localStorage.setItem("workouts", JSON.stringify(this.workouts));
  }

  // Add a new workout
  addWorkout(exercise, sets, reps, weight) {
    const newWorkout = {
      id: Date.now(),
      exercise,
      sets: parseInt(sets),
      reps: parseInt(reps),
      weight: weight ? parseFloat(weight) : 0,
      date: new Date().toLocaleDateString(),
    };
    this.workouts.push(newWorkout);
    this.saveWorkouts();
  }

  // Delete a workout by ID
  deleteWorkout(id) {
    this.workouts = this.workouts.filter((w) => w.id !== id);
    this.saveWorkouts();
    this.render("workout-history");
  }

  // Generate HTML for a single workout
  renderWorkoutItem(workout) {
    return `
      <div class="card mb-2" data-id="${workout.id}">
        <div class="card-body d-flex justify-content-between align-items-center">
          <div>
            <strong>${workout.exercise}</strong><br />
            <small>${workout.sets} sets × ${workout.reps} reps</small>
            ${workout.weight ? `<small> @ ${workout.weight} lbs</small>` : ""}
            <br />
            <span class="text-muted small">${workout.date}</span>
          </div>
          <button class="btn btn-sm btn-outline-danger delete-btn">✕</button>
        </div>
      </div>
    `;
  }

  // Render all workouts to a container
  render(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (this.workouts.length === 0) {
      container.innerHTML = '<p class="text-muted">No workouts logged yet.</p>';
      return;
    }

    container.innerHTML = this.workouts
      .map((w) => this.renderWorkoutItem(w))
      .join("");

    // Add event listeners to delete buttons
    container.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = parseInt(
          e.target.closest(".card").getAttribute("data-id"),
          10
        );
        this.deleteWorkout(id);
      });
    });
  }
}
