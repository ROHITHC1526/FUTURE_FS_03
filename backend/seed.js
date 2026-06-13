/**
 * TITAN FITNESS — Database Seeder
 * Run: npm run seed
 */
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');

const User = require('./models/User');
const Blog = require('./models/Blog');
const SuccessStory = require('./models/SuccessStory');

const seedDB = async () => {
  try {
    await connectDB();
    console.log('🌱 Seeding database...');

    // Clear existing data
    await User.deleteMany();
    await Blog.deleteMany();
    await SuccessStory.deleteMany();
    console.log('  ✓ Cleared existing data');

    // ─── Create Admin ────────────────────────────
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@titanfitness.com',
      password: 'admin123',
      role: 'admin',
      membership: 'elite',
      phone: '+91 98765 43210',
    });
    console.log(`  ✓ Admin created: admin@titanfitness.com / admin123`);

    // ─── Create Demo User ────────────────────────
    const demoUser = await User.create({
      name: 'Arjun Sharma',
      email: 'demo@titanfitness.com',
      password: 'demo123',
      role: 'user',
      membership: 'premium',
      phone: '+91 99999 11111',
      fitnessGoal: 'muscle-gain',
      height: 175,
      weight: 72,
      age: 28,
      gender: 'male',
    });
    console.log(`  ✓ Demo user created: demo@titanfitness.com / demo123`);

    // ─── Create Trainer Users ────────────────────
    const trainers = [
      { name: 'Vikash Reddy', email: 'vikash@titanfitness.com', password: 'trainer123', role: 'trainer' },
      { name: 'Sneha Gupta', email: 'sneha@titanfitness.com', password: 'trainer123', role: 'trainer' },
    ];
    for (const t of trainers) {
      await User.create(t);
    }
    console.log(`  ✓ ${trainers.length} trainers created`);

    // ─── Seed Blog Posts ─────────────────────────
    const blogPosts = [
      {
        title: '5 Best Compound Exercises for Maximum Muscle Growth',
        excerpt: 'Compound movements are the foundation of any effective training program. Learn which 5 exercises give you the most bang for your buck.',
        content: `# 5 Best Compound Exercises for Maximum Muscle Growth\n\nCompound exercises recruit multiple muscle groups simultaneously, making them incredibly efficient for building strength and muscle mass.\n\n## 1. Barbell Squat\nThe king of all exercises. Squats target your quads, hamstrings, glutes, and core.\n\n## 2. Deadlift\nA full-body pull that strengthens your posterior chain — back, glutes, and hamstrings.\n\n## 3. Bench Press\nThe premier upper-body pressing movement for chest, shoulders, and triceps.\n\n## 4. Overhead Press\nBuilds boulder shoulders and core stability.\n\n## 5. Barbell Row\nDevelops a thick, strong back and improves posture.\n\n### Pro Tip\nFocus on progressive overload: gradually increase the weight, reps, or sets over time.`,
        category: 'Training',
        readTime: '5 min read',
        authorName: 'TITAN Coaching Team',
        author: admin._id,
        isPublished: true,
        publishedAt: new Date(),
        tags: ['strength', 'muscle-growth', 'compound-exercises'],
      },
      {
        title: 'The Ultimate Indian Diet Plan for Muscle Building',
        excerpt: 'A practical, affordable Indian diet plan packed with protein for serious muscle gains. Dal, paneer, chicken, and more.',
        content: `# The Ultimate Indian Diet Plan for Muscle Building\n\nBuilding muscle on an Indian diet is not just possible — it's highly effective.\n\n## Meal 1 — Pre-Workout (6:00 AM)\n- 2 whole eggs + 3 egg whites scrambled\n- 2 multigrain rotis\n- 1 glass milk\n\n## Meal 2 — Post-Workout (8:30 AM)\n- Whey protein shake\n- 1 banana + handful of almonds\n\n## Meal 3 — Lunch (12:30 PM)\n- 200g chicken breast / paneer\n- 1 cup brown rice\n- 1 bowl dal\n- Green salad\n\n## Meal 4 — Snack (4:00 PM)\n- Sprouts chaat with lemon\n- Greek yogurt\n\n## Meal 5 — Dinner (8:00 PM)\n- 200g fish / tofu\n- 2 multigrain rotis\n- 1 bowl sabzi\n- 1 glass buttermilk\n\n**Daily Macros: ~2,500 cal | 180g protein | 250g carbs | 70g fat**`,
        category: 'Nutrition',
        readTime: '7 min read',
        authorName: 'TITAN Nutrition Team',
        author: admin._id,
        isPublished: true,
        publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        tags: ['nutrition', 'indian-diet', 'muscle-building'],
      },
      {
        title: 'How to Stay Consistent: 7 Mindset Hacks for Gym Motivation',
        excerpt: 'Motivation fades, but discipline lasts. Here are 7 proven mental strategies to keep showing up.',
        content: `# 7 Mindset Hacks for Gym Motivation\n\n## 1. Start Ridiculously Small\nCommit to just 10 minutes. Getting started is the hardest part.\n\n## 2. Track Everything\nLog your workouts, meals, and progress photos. Data beats feelings.\n\n## 3. Find Your Why\nConnect your fitness goal to something deeply personal.\n\n## 4. Build Identity, Not Habits\nDon't say "I'm trying to be fit." Say "I am an athlete."\n\n## 5. Use the 2-Day Rule\nNever skip two days in a row, no matter what.\n\n## 6. Visual Progress Board\nCreate a before/after wall. Seeing progress fuels motivation.\n\n## 7. Community Accountability\nJoin a group. Social pressure is powerful.`,
        category: 'Mindset',
        readTime: '4 min read',
        authorName: 'TITAN Coaching Team',
        author: admin._id,
        isPublished: true,
        publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        tags: ['mindset', 'motivation', 'consistency'],
      },
    ];

    await Blog.insertMany(blogPosts);
    console.log(`  ✓ ${blogPosts.length} blog posts seeded`);

    // ─── Seed Success Stories ────────────────────
    const stories = [
      {
        name: 'Amit Verma',
        age: 32,
        gender: 'male',
        weightBefore: 95,
        weightAfter: 72,
        duration: '6 months',
        goal: 'Weight Loss',
        excerpt: 'Lost 23kg and completely transformed his lifestyle with TITAN\'s personalized coaching program.',
        story: 'I joined TITAN FITNESS at 95kg feeling lost and unmotivated. Within 6 months of dedicated training and nutrition coaching, I dropped to 72kg. The trainers became my support system.',
        isVerified: true,
        isPublished: true,
        trainer: 'Vikash Reddy',
      },
      {
        name: 'Pooja Desai',
        age: 27,
        gender: 'female',
        weightBefore: 58,
        weightAfter: 55,
        duration: '4 months',
        goal: 'Lean Body',
        excerpt: 'Achieved her dream physique with a combination of strength training and yoga at TITAN.',
        story: 'As a software engineer, I had poor posture and no muscle definition. TITAN helped me get lean and strong while improving my flexibility through yoga.',
        isVerified: true,
        isPublished: true,
        trainer: 'Sneha Gupta',
      },
      {
        name: 'Rohan Mehta',
        age: 24,
        gender: 'male',
        weightBefore: 62,
        weightAfter: 75,
        duration: '8 months',
        goal: 'Muscle Gain',
        excerpt: 'Gained 13kg of lean muscle mass with progressive overload training and structured nutrition.',
        story: 'I was always the skinny guy. TITAN\'s muscle gain program changed everything. I went from 62kg to 75kg of quality muscle in 8 months.',
        isVerified: true,
        isPublished: true,
        trainer: 'Vikash Reddy',
      },
      {
        name: 'Kavya Singh',
        age: 30,
        gender: 'female',
        weightBefore: 78,
        weightAfter: 62,
        duration: '5 months',
        goal: 'Weight Loss',
        excerpt: 'Dropped 16kg post-pregnancy and feels stronger than ever. A true comeback story.',
        story: 'Post-pregnancy weight gain had me at 78kg. TITAN\'s trainers created a safe, effective program. I\'m now 62kg and stronger than I was before pregnancy.',
        isVerified: true,
        isPublished: true,
        trainer: 'Sneha Gupta',
      },
    ];

    await SuccessStory.insertMany(stories);
    console.log(`  ✓ ${stories.length} success stories seeded`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('   Admin:  admin@titanfitness.com / admin123');
    console.log('   Demo:   demo@titanfitness.com / demo123');
    console.log('   Trainer: vikash@titanfitness.com / trainer123\n');

    process.exit(0);
  } catch (error) {
    console.error(`❌ Seeding error: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
