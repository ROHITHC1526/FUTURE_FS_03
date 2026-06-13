// ============================================
// TITAN FITNESS — Diet Calculator Utilities
// ============================================

/**
 * Macro ratios by goal
 */
export const MACRO_RATIOS = {
  'weight-loss': { protein: 0.40, carbs: 0.30, fat: 0.30, calorieAdjust: -500 },
  'muscle-gain': { protein: 0.35, carbs: 0.45, fat: 0.20, calorieAdjust: 300 },
  'lean-body': { protein: 0.40, carbs: 0.35, fat: 0.25, calorieAdjust: 0 },
  'athletic': { protein: 0.25, carbs: 0.55, fat: 0.20, calorieAdjust: 0 },
};

/**
 * Calculate macros based on goal and TDEE
 * @param {number} tdee - Total Daily Energy Expenditure
 * @param {string} goal - weight-loss | muscle-gain | lean-body | athletic
 * @returns {{ calories: number, protein: number, carbs: number, fat: number, water: number }}
 */
export function calculateMacros(tdee, goal) {
  const ratios = MACRO_RATIOS[goal] || MACRO_RATIOS['lean-body'];
  const calories = tdee + ratios.calorieAdjust;
  
  return {
    calories: Math.round(calories),
    protein: Math.round((calories * ratios.protein) / 4), // 4 cal per gram
    carbs: Math.round((calories * ratios.carbs) / 4),     // 4 cal per gram
    fat: Math.round((calories * ratios.fat) / 9),          // 9 cal per gram
    water: parseFloat((calories / 1000 + 1).toFixed(1)),   // Approximate liters
  };
}

/**
 * Meal plans database organized by dietary preference
 */
export const MEAL_DATABASE = {
  'non-veg': {
    breakfast: [
      { name: 'Egg White Omelette', items: '4 egg whites, spinach, mushrooms, whole wheat toast', calories: 320, protein: 28, carbs: 30, fat: 8, prepTime: '10 min', emoji: '🍳' },
      { name: 'Protein Pancakes', items: '2 pancakes, banana, honey, Greek yogurt', calories: 380, protein: 30, carbs: 42, fat: 10, prepTime: '15 min', emoji: '🥞' },
      { name: 'Chicken Sandwich', items: 'Grilled chicken breast, lettuce, tomato, multigrain bread', calories: 350, protein: 32, carbs: 28, fat: 12, prepTime: '12 min', emoji: '🥪' },
    ],
    lunch: [
      { name: 'Grilled Chicken Bowl', items: '200g chicken breast, brown rice, broccoli, olive oil', calories: 520, protein: 42, carbs: 50, fat: 14, prepTime: '25 min', emoji: '🍗' },
      { name: 'Salmon & Quinoa', items: '180g salmon fillet, quinoa, asparagus, lemon dressing', calories: 550, protein: 38, carbs: 45, fat: 20, prepTime: '30 min', emoji: '🐟' },
      { name: 'Turkey Stir-Fry', items: '200g turkey, mixed vegetables, soy sauce, basmati rice', calories: 480, protein: 36, carbs: 52, fat: 12, prepTime: '20 min', emoji: '🥘' },
    ],
    dinner: [
      { name: 'Lean Steak & Veggies', items: '180g sirloin steak, sweet potato, green beans', calories: 480, protein: 40, carbs: 35, fat: 18, prepTime: '25 min', emoji: '🥩' },
      { name: 'Fish Curry', items: '200g white fish, light coconut milk, brown rice, cilantro', calories: 450, protein: 35, carbs: 42, fat: 15, prepTime: '30 min', emoji: '🍛' },
      { name: 'Chicken Tikka', items: '200g chicken, yogurt marinade, roti, salad', calories: 490, protein: 38, carbs: 40, fat: 16, prepTime: '35 min', emoji: '🍢' },
    ],
    snack: [
      { name: 'Protein Shake', items: 'Whey protein, almond milk, banana, peanut butter', calories: 280, protein: 30, carbs: 22, fat: 10, prepTime: '3 min', emoji: '🥤' },
      { name: 'Boiled Eggs & Nuts', items: '3 boiled eggs, mixed nuts (30g)', calories: 320, protein: 22, carbs: 8, fat: 24, prepTime: '12 min', emoji: '🥚' },
    ],
  },
  'veg': {
    breakfast: [
      { name: 'Paneer Bhurji', items: '100g paneer, onions, tomatoes, whole wheat roti', calories: 340, protein: 22, carbs: 28, fat: 16, prepTime: '12 min', emoji: '🧀' },
      { name: 'Oats Bowl', items: 'Oats, milk, banana, almonds, chia seeds, honey', calories: 360, protein: 14, carbs: 50, fat: 12, prepTime: '8 min', emoji: '🥣' },
      { name: 'Moong Dal Chilla', items: '2 chillas, curd, mint chutney, vegetables', calories: 280, protein: 18, carbs: 34, fat: 8, prepTime: '15 min', emoji: '🫓' },
    ],
    lunch: [
      { name: 'Rajma Chawal', items: 'Rajma curry, brown rice, salad, curd', calories: 480, protein: 22, carbs: 65, fat: 12, prepTime: '30 min', emoji: '🍛' },
      { name: 'Paneer Tikka Bowl', items: '150g paneer, quinoa, bell peppers, yogurt dressing', calories: 520, protein: 28, carbs: 45, fat: 22, prepTime: '25 min', emoji: '🥗' },
      { name: 'Dal & Roti', items: 'Mixed dal, 2 multigrain rotis, vegetable sabzi, salad', calories: 450, protein: 20, carbs: 58, fat: 14, prepTime: '25 min', emoji: '🫘' },
    ],
    dinner: [
      { name: 'Tofu Stir-Fry', items: '200g tofu, mixed vegetables, soy sauce, brown rice', calories: 420, protein: 24, carbs: 48, fat: 14, prepTime: '20 min', emoji: '🥘' },
      { name: 'Chole & Rice', items: 'Chickpea curry, jeera rice, raita, salad', calories: 460, protein: 18, carbs: 62, fat: 14, prepTime: '30 min', emoji: '🍛' },
      { name: 'Palak Paneer', items: '120g paneer, spinach gravy, roti, salad', calories: 440, protein: 22, carbs: 35, fat: 22, prepTime: '25 min', emoji: '🥬' },
    ],
    snack: [
      { name: 'Greek Yogurt Parfait', items: 'Greek yogurt, granola, berries, honey', calories: 250, protein: 16, carbs: 32, fat: 8, prepTime: '5 min', emoji: '🍨' },
      { name: 'Roasted Chana', items: 'Roasted chickpeas, sprouts, lemon, spices', calories: 200, protein: 12, carbs: 28, fat: 6, prepTime: '5 min', emoji: '🫘' },
    ],
  },
  'vegan': {
    breakfast: [
      { name: 'Smoothie Bowl', items: 'Acai, banana, soy milk, granola, coconut flakes', calories: 340, protein: 12, carbs: 52, fat: 12, prepTime: '8 min', emoji: '🥣' },
      { name: 'Avocado Toast', items: 'Sourdough, avocado, cherry tomatoes, hemp seeds', calories: 320, protein: 10, carbs: 30, fat: 18, prepTime: '8 min', emoji: '🥑' },
      { name: 'Tofu Scramble', items: 'Firm tofu, turmeric, veggies, whole wheat bread', calories: 300, protein: 20, carbs: 26, fat: 14, prepTime: '12 min', emoji: '🍽️' },
    ],
    lunch: [
      { name: 'Buddha Bowl', items: 'Quinoa, chickpeas, roasted veggies, tahini dressing', calories: 480, protein: 18, carbs: 58, fat: 18, prepTime: '25 min', emoji: '🥗' },
      { name: 'Lentil Curry', items: 'Red lentils, coconut milk, brown rice, spinach', calories: 460, protein: 20, carbs: 62, fat: 12, prepTime: '30 min', emoji: '🍛' },
      { name: 'Falafel Wrap', items: '4 falafel, hummus, veggies, whole wheat wrap', calories: 440, protein: 16, carbs: 50, fat: 18, prepTime: '20 min', emoji: '🌯' },
    ],
    dinner: [
      { name: 'Tempeh Stir-Fry', items: '180g tempeh, vegetables, teriyaki, jasmine rice', calories: 450, protein: 22, carbs: 50, fat: 16, prepTime: '20 min', emoji: '🥘' },
      { name: 'Bean Chili', items: 'Mixed beans, tomatoes, spices, cornbread', calories: 420, protein: 20, carbs: 56, fat: 10, prepTime: '35 min', emoji: '🌶️' },
      { name: 'Stuffed Peppers', items: 'Bell peppers, rice, black beans, nutritional yeast', calories: 380, protein: 16, carbs: 52, fat: 10, prepTime: '30 min', emoji: '🫑' },
    ],
    snack: [
      { name: 'Trail Mix', items: 'Almonds, walnuts, dried cranberries, dark chocolate', calories: 280, protein: 8, carbs: 24, fat: 18, prepTime: '0 min', emoji: '🥜' },
      { name: 'Protein Smoothie', items: 'Pea protein, banana, oat milk, peanut butter', calories: 300, protein: 24, carbs: 30, fat: 10, prepTime: '3 min', emoji: '🥤' },
    ],
  },
  'keto': {
    breakfast: [
      { name: 'Bacon & Eggs', items: '3 eggs, turkey bacon, avocado, cheese', calories: 450, protein: 28, carbs: 4, fat: 36, prepTime: '10 min', emoji: '🥓' },
      { name: 'Keto Smoothie', items: 'MCT oil, spinach, almond butter, coconut milk', calories: 380, protein: 12, carbs: 6, fat: 34, prepTime: '5 min', emoji: '🥤' },
      { name: 'Cream Cheese Pancakes', items: 'Eggs, cream cheese, almond flour, berries', calories: 340, protein: 20, carbs: 8, fat: 26, prepTime: '12 min', emoji: '🥞' },
    ],
    lunch: [
      { name: 'Chicken Caesar', items: 'Grilled chicken, romaine, parmesan, caesar dressing', calories: 480, protein: 36, carbs: 6, fat: 34, prepTime: '15 min', emoji: '🥗' },
      { name: 'Salmon & Greens', items: '200g salmon, spinach, olive oil, lemon, nuts', calories: 520, protein: 34, carbs: 4, fat: 40, prepTime: '20 min', emoji: '🐟' },
      { name: 'Steak Salad', items: '180g ribeye, mixed greens, blue cheese, olive oil', calories: 550, protein: 38, carbs: 5, fat: 42, prepTime: '20 min', emoji: '🥩' },
    ],
    dinner: [
      { name: 'Butter Chicken', items: '200g chicken, cream sauce, cauliflower rice', calories: 500, protein: 35, carbs: 8, fat: 36, prepTime: '30 min', emoji: '🍗' },
      { name: 'Shrimp Stir-Fry', items: '200g shrimp, zucchini noodles, butter, garlic', calories: 380, protein: 30, carbs: 6, fat: 26, prepTime: '15 min', emoji: '🦐' },
      { name: 'Pork Chops', items: 'Pork chops, mushroom cream sauce, steamed broccoli', calories: 480, protein: 34, carbs: 6, fat: 34, prepTime: '25 min', emoji: '🍖' },
    ],
    snack: [
      { name: 'Cheese & Nuts', items: '30g cheddar, 20g macadamia, celery sticks', calories: 280, protein: 10, carbs: 4, fat: 24, prepTime: '2 min', emoji: '🧀' },
      { name: 'Fat Bombs', items: 'Coconut oil, dark chocolate, almond butter', calories: 220, protein: 4, carbs: 6, fat: 20, prepTime: '5 min', emoji: '🍫' },
    ],
  },
};

/**
 * Generate a daily meal plan based on preferences
 * @param {Object} params
 * @param {number} params.tdee
 * @param {string} params.goal
 * @param {string} params.diet - non-veg | veg | vegan | keto
 * @param {number} params.mealsPerDay - 3, 4, 5, or 6
 * @returns {Object} meal plan
 */
export function generateMealPlan({ tdee, goal, diet, mealsPerDay = 4 }) {
  const macros = calculateMacros(tdee, goal);
  const meals = MEAL_DATABASE[diet] || MEAL_DATABASE['non-veg'];
  
  const plan = [];
  const mealTimes = getMealTimes(mealsPerDay);
  
  // Distribute calories across meals
  const distribution = getCalorieDistribution(mealsPerDay);
  
  for (let i = 0; i < mealsPerDay; i++) {
    const mealType = getMealType(i, mealsPerDay);
    const availableMeals = meals[mealType] || meals.snack;
    const meal = availableMeals[i % availableMeals.length];
    
    plan.push({
      ...meal,
      time: mealTimes[i],
      mealLabel: mealTimes[i].split(' ')[0],
      targetCalories: Math.round(macros.calories * distribution[i]),
    });
  }
  
  return {
    macros,
    meals: plan,
    totalCalories: macros.calories,
  };
}

function getMealTimes(count) {
  const times = {
    3: ['8:00 AM Breakfast', '1:00 PM Lunch', '7:30 PM Dinner'],
    4: ['8:00 AM Breakfast', '12:30 PM Lunch', '4:00 PM Snack', '7:30 PM Dinner'],
    5: ['7:30 AM Breakfast', '10:30 AM Snack', '1:00 PM Lunch', '4:30 PM Snack', '7:30 PM Dinner'],
    6: ['7:00 AM Breakfast', '9:30 AM Snack', '12:30 PM Lunch', '3:30 PM Snack', '6:30 PM Dinner', '9:00 PM Snack'],
  };
  return times[count] || times[4];
}

function getMealType(index, total) {
  if (total <= 3) return ['breakfast', 'lunch', 'dinner'][index];
  if (total === 4) return ['breakfast', 'lunch', 'snack', 'dinner'][index];
  if (total === 5) return ['breakfast', 'snack', 'lunch', 'snack', 'dinner'][index];
  return ['breakfast', 'snack', 'lunch', 'snack', 'dinner', 'snack'][index];
}

function getCalorieDistribution(count) {
  const dist = {
    3: [0.30, 0.40, 0.30],
    4: [0.25, 0.35, 0.10, 0.30],
    5: [0.20, 0.10, 0.30, 0.10, 0.30],
    6: [0.20, 0.08, 0.25, 0.08, 0.27, 0.12],
  };
  return dist[count] || dist[4];
}
