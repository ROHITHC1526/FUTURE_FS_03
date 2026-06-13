// ============================================
// BMI & TDEE Calculator Utilities
// ============================================

/**
 * Calculate BMI
 * @param {number} weight - Weight in kg
 * @param {number} height - Height in cm
 * @returns {number} BMI value
 */
export function calculateBMI(weight, height) {
  if (!weight || !height) return 0;
  const heightM = height / 100;
  return parseFloat((weight / (heightM * heightM)).toFixed(1));
}

/**
 * Get BMI category and color
 * @param {number} bmi
 * @returns {{ category: string, color: string, colorHex: string }}
 */
export function getBMICategory(bmi) {
  if (bmi < 18.5) return { category: 'Underweight', color: 'info', colorHex: '#3B82F6' };
  if (bmi < 25) return { category: 'Normal', color: 'success', colorHex: '#22C55E' };
  if (bmi < 30) return { category: 'Overweight', color: 'warning', colorHex: '#F59E0B' };
  return { category: 'Obese', color: 'danger', colorHex: '#FF3B3B' };
}

/**
 * Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor
 * @param {number} weight - kg
 * @param {number} height - cm
 * @param {number} age - years
 * @param {'male'|'female'} gender
 * @returns {number}
 */
export function calculateBMR(weight, height, age, gender) {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  }
  return 10 * weight + 6.25 * height - 5 * age - 161;
}

/**
 * Activity multipliers for TDEE
 */
export const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'Sedentary', description: 'Little or no exercise', multiplier: 1.2 },
  { id: 'light', label: 'Lightly Active', description: '1-3 days/week', multiplier: 1.375 },
  { id: 'moderate', label: 'Moderately Active', description: '3-5 days/week', multiplier: 1.55 },
  { id: 'active', label: 'Very Active', description: '6-7 days/week', multiplier: 1.725 },
  { id: 'very-active', label: 'Extra Active', description: 'Athlete / 2x daily', multiplier: 1.9 },
];

/**
 * Calculate TDEE (Total Daily Energy Expenditure)
 * @param {number} bmr
 * @param {string} activityLevel
 * @returns {number}
 */
export function calculateTDEE(bmr, activityLevel) {
  const level = ACTIVITY_LEVELS.find(l => l.id === activityLevel);
  return Math.round(bmr * (level?.multiplier || 1.2));
}

/**
 * Estimate body fat percentage (US Navy method approximation)
 * @param {number} bmi
 * @param {number} age
 * @param {'male'|'female'} gender
 * @returns {number}
 */
export function estimateBodyFat(bmi, age, gender) {
  if (gender === 'male') {
    return parseFloat((1.20 * bmi + 0.23 * age - 16.2).toFixed(1));
  }
  return parseFloat((1.20 * bmi + 0.23 * age - 5.4).toFixed(1));
}

/**
 * Get ideal weight range (BMI 18.5-24.9)
 * @param {number} height - cm
 * @returns {{ min: number, max: number }}
 */
export function getIdealWeightRange(height) {
  const heightM = height / 100;
  return {
    min: Math.round(18.5 * heightM * heightM),
    max: Math.round(24.9 * heightM * heightM),
  };
}

/**
 * Get personalized recommendation based on BMI
 * @param {number} bmi
 * @param {'male'|'female'} gender
 * @returns {string}
 */
export function getRecommendation(bmi, gender) {
  if (bmi < 18.5) {
    return 'Your BMI suggests you are underweight. Focus on a caloric surplus with nutrient-dense foods, strength training to build lean muscle mass, and adequate protein intake (1.6-2.2g per kg). Consider consulting with our nutrition coaches for a personalized meal plan.';
  }
  if (bmi < 25) {
    return 'Your BMI is in the healthy range. To maintain or improve your physique, focus on progressive overload in training, balanced nutrition with adequate protein, and consistent recovery. Our trainers can help you set specific body composition goals.';
  }
  if (bmi < 30) {
    return 'Your BMI indicates you are overweight. A structured combination of strength training and cardiovascular exercise, paired with a moderate caloric deficit (300-500 cal), will help you achieve a healthier body composition. Our weight loss programs are designed for sustainable results.';
  }
  return 'Your BMI indicates obesity. We recommend starting with low-impact exercises, gradual dietary changes, and professional guidance. Our specialized trainers create safe, progressive programs that prioritize health. Consulting a healthcare professional before starting intense exercise is advised.';
}

/**
 * Get recommended services based on BMI
 * @param {number} bmi
 * @returns {Array<{title: string, icon: string}>}
 */
export function getRecommendedServices(bmi) {
  if (bmi < 18.5) {
    return [
      { title: 'Muscle Gain Program', icon: '💪' },
      { title: 'Nutrition Coaching', icon: '🥗' },
      { title: 'Strength Training', icon: '🏋️' },
    ];
  }
  if (bmi < 25) {
    return [
      { title: 'Body Recomposition', icon: '🎯' },
      { title: 'Personal Training', icon: '🏋️' },
      { title: 'Advanced HIIT', icon: '🔥' },
    ];
  }
  if (bmi < 30) {
    return [
      { title: 'Weight Loss Plan', icon: '🔥' },
      { title: 'Nutrition Coaching', icon: '🥗' },
      { title: 'Cardio Program', icon: '🏃' },
    ];
  }
  return [
    { title: 'Guided Weight Loss', icon: '🎯' },
    { title: 'Diet Transformation', icon: '🥗' },
    { title: 'Low-Impact Cardio', icon: '🚶' },
  ];
}
