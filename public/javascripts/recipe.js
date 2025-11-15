document.addEventListener('DOMContentLoaded', () => {
  const mealLabel = document.getElementById('meal-label');
  const timeLabel = document.getElementById('time-label');

  const now = new Date();
  const hour = now.getHours(); // 0–23

  let meal;

  if (hour < 12) {
    meal = 'Breakfast';
  } else if (hour < 18) {
    meal = 'Lunch';
  } else {
    meal = 'Dinner';
  }

  let displayHour = hour % 12;
  if (displayHour === 0) displayHour = 12;
  const ampm = hour < 12 ? 'AM' : 'PM';
  const timeString = `${displayHour} ${ampm}`;

  if (mealLabel) {
    mealLabel.textContent = meal;
  }

  if (timeLabel) {
    timeLabel.textContent = timeString;
  }
});
