// Calorie data per food item
const calorieData = {
  idli: 50,
  dosa: 100,
  poha: 120,
  oats: 150,
  eggs: 78,
  rice_dal: 250,
  chapati_sabzi: 220,
  salad: 50,
  biryani: 300,
  curd_rice: 200,
  tea_biscuits: 180,
  fruits: 90,
  nuts: 100,
  boiled_corn: 110,
  smoothie: 160,
  khichdi: 210,
  soup: 80,
  grilled_chicken: 250,
  rice_curry: 270
};

// Updates individual calorie field and recalculates total
function updateCalories(selectElement, calorieInputName) {
  const foodItem = selectElement.value;
  const calories = calorieData[foodItem] || 0;

  document.getElementsByName(calorieInputName)[0].value = calories;
  updateTotalCalories();
}

// Adds up all meal calories
function updateTotalCalories() {
  const mealFields = ['breakfast_calories', 'lunch_calories', 'evening_calories', 'dinner_calories'];
  let total = 0;

  mealFields.forEach(name => {
    const value = parseInt(document.getElementsByName(name)[0].value) || 0;
    total += value;
  });

  document.getElementsByName('total_calories')[0].value = total;
}


document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("dietForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload
    alert("Your response is successfully saved ✅");
  });
});


