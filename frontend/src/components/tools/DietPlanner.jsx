import { useState, useMemo } from 'react';
import {
  calculateBMR,
  calculateTDEE,
  ACTIVITY_LEVELS,
} from '../../utils/bmiCalculator';
import { generateMealPlan } from '../../utils/dietCalculator';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import SectionReveal from '../ui/SectionReveal';

const GOALS = [
  { id: 'weight-loss', label: 'Weight Loss', icon: '🔥' },
  { id: 'muscle-gain', label: 'Muscle Gain', icon: '💪' },
  { id: 'lean-body', label: 'Lean Body', icon: '🎯' },
  { id: 'athletic', label: 'Athletic Performance', icon: '🏃' },
];

const DIETS = [
  { id: 'non-veg', label: 'Non-Veg' },
  { id: 'veg', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'keto', label: 'Keto' },
];

/**
 * TITAN FITNESS — AI Diet Planner (Preview on Landing)
 */
export default function DietPlanner() {
  const [goal, setGoal] = useState('weight-loss');
  const [diet, setDiet] = useState('non-veg');
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState(25);
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [activity, setActivity] = useState('moderate');
  const [mealsPerDay, setMealsPerDay] = useState(4);
  const [plan, setPlan] = useState(null);

  const handleGenerate = () => {
    const bmr = calculateBMR(weight, height, age, gender);
    const tdee = calculateTDEE(bmr, activity);
    const mealPlan = generateMealPlan({ tdee, goal, diet, mealsPerDay });
    setPlan(mealPlan);
  };

  return (
    <section id="diet" className="section-padding bg-black noise-overlay">
      <div className="container-titan max-w-5xl">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            AI-Powered Nutrition
          </p>
          <h2 className="section-title">DIET PLANNER</h2>
          <p className="section-subtitle">
            Get a personalized meal plan based on your goals, body composition, and dietary preferences.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.15}>
          <Card className="p-8" hover={false}>
            {/* Goal Selection */}
            <div className="mb-6">
              <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-3">
                Your Goal
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    className={`p-4 rounded-lg text-center transition-all ${
                      goal === g.id
                        ? 'bg-titan-silver/20 border border-titan-silver/50 text-white'
                        : 'bg-white/5 border border-gray-600 text-gray-400 hover:text-white'
                    }`}
                  >
                    <span className="text-2xl block mb-1">{g.icon}</span>
                    <span className="font-heading text-xs uppercase tracking-wider">{g.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Diet Preference */}
            <div className="mb-6">
              <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-3">
                Dietary Preference
              </label>
              <div className="flex flex-wrap gap-2">
                {DIETS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDiet(d.id)}
                    className={`px-5 py-2 rounded-full font-heading text-xs uppercase tracking-wider transition-all ${
                      diet === d.id
                        ? 'bg-titan-silver text-black'
                        : 'bg-white/5 text-gray-400 border border-gray-600 hover:text-white'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Body Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              <div>
                <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">Gender</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)} className="input-field py-2">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div>
                <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">Age</label>
                <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="input-field py-2" />
              </div>
              <div>
                <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">Height (cm)</label>
                <input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="input-field py-2" />
              </div>
              <div>
                <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">Weight (kg)</label>
                <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="input-field py-2" />
              </div>
              <div>
                <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">Meals/Day</label>
                <select value={mealsPerDay} onChange={(e) => setMealsPerDay(Number(e.target.value))} className="input-field py-2">
                  {[3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} meals</option>)}
                </select>
              </div>
            </div>

            {/* Activity */}
            <div className="mb-8">
              <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">Activity Level</label>
              <div className="flex flex-wrap gap-2">
                {ACTIVITY_LEVELS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setActivity(l.id)}
                    className={`px-4 py-2 rounded text-xs font-heading uppercase tracking-wider transition-all ${
                      activity === l.id ? 'bg-titan-silver text-black' : 'bg-white/5 text-gray-400 border border-gray-600'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-center">
              <Button size="lg" onClick={handleGenerate}>Generate Meal Plan</Button>
            </div>

            {/* Generated Plan */}
            {plan && (
              <div className="mt-10 pt-10 border-t border-gray-600/30">
                {/* Macro Summary */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                  {[
                    { label: 'Calories', value: `${plan.macros.calories}`, unit: 'kcal', color: 'text-white' },
                    { label: 'Protein', value: `${plan.macros.protein}`, unit: 'g', color: 'text-red-400' },
                    { label: 'Carbs', value: `${plan.macros.carbs}`, unit: 'g', color: 'text-blue-400' },
                    { label: 'Fats', value: `${plan.macros.fat}`, unit: 'g', color: 'text-yellow-400' },
                    { label: 'Water', value: `${plan.macros.water}`, unit: 'L', color: 'text-cyan-400' },
                  ].map((m) => (
                    <div key={m.label} className="text-center p-4 rounded-lg bg-white/5">
                      <p className={`font-mono text-2xl font-bold ${m.color}`}>{m.value}</p>
                      <p className="font-heading text-xs uppercase tracking-wider text-gray-400 mt-1">{m.unit}</p>
                      <p className="text-gray-500 text-xs">{m.label}</p>
                    </div>
                  ))}
                </div>

                {/* Meal Cards */}
                <div className="space-y-4">
                  {plan.meals.map((meal, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/8 transition-colors">
                      <span className="text-3xl">{meal.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
                            {meal.name}
                          </h4>
                          <Badge variant="silver">{meal.time}</Badge>
                        </div>
                        <p className="text-gray-400 text-xs mb-2">{meal.items}</p>
                        {/* Mini Macro Bar */}
                        <div className="flex items-center gap-3 text-xs">
                          <span className="text-gray-400">{meal.calories} cal</span>
                          <div className="flex-1 flex h-1.5 rounded-full overflow-hidden bg-gray-700">
                            <div className="bg-red-400" style={{ width: `${(meal.protein / (meal.protein + meal.carbs + meal.fat)) * 100}%` }} />
                            <div className="bg-blue-400" style={{ width: `${(meal.carbs / (meal.protein + meal.carbs + meal.fat)) * 100}%` }} />
                            <div className="bg-yellow-400" style={{ width: `${(meal.fat / (meal.protein + meal.carbs + meal.fat)) * 100}%` }} />
                          </div>
                          <span className="text-gray-500">{meal.prepTime}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </SectionReveal>
      </div>
    </section>
  );
}
