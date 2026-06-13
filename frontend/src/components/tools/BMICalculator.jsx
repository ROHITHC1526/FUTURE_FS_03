import { useState, useMemo } from 'react';
import {
  calculateBMI,
  getBMICategory,
  calculateBMR,
  calculateTDEE,
  estimateBodyFat,
  getIdealWeightRange,
  getRecommendation,
  getRecommendedServices,
  ACTIVITY_LEVELS,
} from '../../utils/bmiCalculator';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import SectionReveal from '../ui/SectionReveal';

/**
 * TITAN FITNESS — BMI Calculator with Animated Gauge
 */
export default function BMICalculator() {
  const [unit, setUnit] = useState('metric'); // metric | imperial
  const [gender, setGender] = useState('male');
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [age, setAge] = useState(25);
  const [activity, setActivity] = useState('moderate');
  const [calculated, setCalculated] = useState(false);

  const results = useMemo(() => {
    if (!calculated) return null;
    const h = unit === 'imperial' ? height * 2.54 : height;
    const w = unit === 'imperial' ? weight * 0.453592 : weight;

    const bmi = calculateBMI(w, h);
    const category = getBMICategory(bmi);
    const bmr = calculateBMR(w, h, age, gender);
    const tdee = calculateTDEE(bmr, activity);
    const bodyFat = estimateBodyFat(bmi, age, gender);
    const idealRange = getIdealWeightRange(h);
    const recommendation = getRecommendation(bmi, gender);
    const services = getRecommendedServices(bmi);

    return { bmi, category, bmr, tdee, bodyFat, idealRange, recommendation, services };
  }, [calculated, unit, height, weight, age, gender, activity]);

  const handleCalculate = () => setCalculated(true);

  return (
    <section id="bmi" className="section-padding bg-gray-900 noise-overlay">
      <div className="container-titan max-w-5xl">
        <SectionReveal>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-titan-silver text-center mb-4">
            Know Your Numbers
          </p>
          <h2 className="section-title">BMI CALCULATOR</h2>
          <p className="section-subtitle">
            Calculate your Body Mass Index, daily calorie needs, and get personalized fitness recommendations.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.15}>
          <Card className="p-8" hover={false}>
            {/* Unit Toggle */}
            <div className="flex justify-center gap-4 mb-8">
              {['metric', 'imperial'].map((u) => (
                <button
                  key={u}
                  onClick={() => setUnit(u)}
                  className={`px-6 py-2 rounded font-heading text-sm uppercase tracking-wider transition-all ${
                    unit === u
                      ? 'bg-titan-silver text-black'
                      : 'bg-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  {u === 'metric' ? 'KG / CM' : 'LBS / FT'}
                </button>
              ))}
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Gender */}
              <div>
                <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">
                  Gender
                </label>
                <div className="flex gap-2">
                  {['male', 'female'].map((g) => (
                    <button
                      key={g}
                      onClick={() => setGender(g)}
                      className={`flex-1 py-3 rounded font-heading text-sm uppercase tracking-wider transition-all ${
                        gender === g
                          ? 'bg-titan-silver text-black'
                          : 'bg-white/5 text-gray-400 hover:text-white border border-gray-600'
                      }`}
                    >
                      {g === 'male' ? '♂ Male' : '♀ Female'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Height */}
              <div>
                <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">
                  Height ({unit === 'metric' ? 'cm' : 'inches'})
                </label>
                <input
                  type="range"
                  min={unit === 'metric' ? 120 : 48}
                  max={unit === 'metric' ? 220 : 86}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-titan-silver mb-2"
                />
                <div className="flex justify-between">
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="input-field w-24 text-center py-2"
                  />
                  <span className="text-gray-400 text-sm self-center">
                    {unit === 'metric' ? `${(height / 100).toFixed(2)} m` : `${Math.floor(height / 12)}'${height % 12}"`}
                  </span>
                </div>
              </div>

              {/* Weight */}
              <div>
                <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">
                  Weight ({unit === 'metric' ? 'kg' : 'lbs'})
                </label>
                <input
                  type="range"
                  min={unit === 'metric' ? 30 : 66}
                  max={unit === 'metric' ? 200 : 440}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-titan-silver mb-2"
                />
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="input-field w-24 text-center py-2"
                />
              </div>

              {/* Age */}
              <div>
                <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">
                  Age
                </label>
                <input
                  type="number"
                  min={12}
                  max={100}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="input-field py-3"
                />
              </div>

              {/* Activity Level */}
              <div className="sm:col-span-2">
                <label className="block font-heading text-xs uppercase tracking-wider text-gray-400 mb-2">
                  Activity Level
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {ACTIVITY_LEVELS.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => setActivity(level.id)}
                      className={`py-2 px-2 rounded text-xs font-heading uppercase tracking-wider transition-all ${
                        activity === level.id
                          ? 'bg-titan-silver text-black'
                          : 'bg-white/5 text-gray-400 hover:text-white border border-gray-600'
                      }`}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Calculate Button */}
            <div className="text-center">
              <Button size="lg" onClick={handleCalculate}>
                Calculate BMI
              </Button>
            </div>

            {/* Results */}
            {results && (
              <div className="mt-10 pt-10 border-t border-gray-600/30">
                {/* BMI Gauge */}
                <div className="text-center mb-10">
                  <div className="relative inline-flex items-center justify-center w-48 h-48">
                    <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                      {/* Background arc */}
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#2a2a2a" strokeWidth="12" strokeDasharray="502" strokeDashoffset="125" strokeLinecap="round" />
                      {/* Value arc */}
                      <circle
                        cx="100" cy="100" r="80" fill="none"
                        stroke={results.category.colorHex}
                        strokeWidth="12"
                        strokeDasharray="502"
                        strokeDashoffset={502 - ((Math.min(results.bmi, 40) / 40) * 377)}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute text-center">
                      <p className="font-mono text-4xl font-bold" style={{ color: results.category.colorHex }}>
                        {results.bmi}
                      </p>
                      <p className="font-heading text-xs uppercase tracking-wider text-gray-400">BMI</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Badge variant={results.bmi < 25 ? 'success' : results.bmi < 30 ? 'gold' : 'danger'}>
                      {results.category.category}
                    </Badge>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: 'Body Fat %', value: `${results.bodyFat}%` },
                    { label: 'Daily Calories (TDEE)', value: `${results.tdee.toLocaleString()} cal` },
                    { label: 'Ideal Weight', value: `${results.idealRange.min}–${results.idealRange.max} kg` },
                    { label: 'BMR', value: `${Math.round(results.bmr).toLocaleString()} cal` },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center p-4 rounded-lg bg-white/5">
                      <p className="font-mono text-xl font-bold text-white">{stat.value}</p>
                      <p className="font-heading text-xs uppercase tracking-wider text-gray-400 mt-1">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Recommendation */}
                <div className="p-6 rounded-lg bg-white/5 border border-gray-600/30 mb-6">
                  <h4 className="font-heading text-sm uppercase tracking-wider text-titan-silver mb-3">
                    Personalized Recommendation
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {results.recommendation}
                  </p>
                </div>

                {/* Recommended Services */}
                <div>
                  <h4 className="font-heading text-sm uppercase tracking-wider text-gray-400 mb-4 text-center">
                    Recommended For You
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    {results.services.map((s) => (
                      <div key={s.title} className="text-center p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                        <span className="text-2xl block mb-2">{s.icon}</span>
                        <p className="font-heading text-xs uppercase tracking-wider text-gray-300">
                          {s.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </Card>
        </SectionReveal>
      </div>
    </section>
  );
}
