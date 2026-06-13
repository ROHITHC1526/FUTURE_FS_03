// ============================================
// TITAN FITNESS — Constants & Configuration
// ============================================

export const COLORS = {
  black: '#000000',
  white: '#FFFFFF',
  silver: '#C0C0C0',
  silverLight: '#E8E8E8',
  gold: '#C9A84C',
  goldLight: '#E8C96A',
  gray900: '#0a0a0a',
  gray800: '#111111',
  gray700: '#1a1a1a',
  gray600: '#2a2a2a',
  gray400: '#666666',
  gray200: '#b3b3b3',
  danger: '#FF3B3B',
  success: '#22C55E',
  info: '#3B82F6',
};

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const MEMBERSHIP_PLANS = [
  {
    id: 'basic',
    name: 'BASIC',
    price: 999,
    period: 'month',
    badge: null,
    features: [
      { text: 'Gym Access (6am–10pm)', included: true },
      { text: 'Locker Room', included: true },
      { text: 'Basic Equipment', included: true },
      { text: '2 Group Classes/week', included: true },
      { text: 'Personal Trainer', included: false },
      { text: 'AI Transformation', included: false },
      { text: 'Diet Planning', included: false },
      { text: 'Priority Booking', included: false },
    ],
    accent: 'silver',
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    price: 2499,
    period: 'month',
    badge: 'MOST POPULAR',
    features: [
      { text: 'Everything in Basic', included: true },
      { text: '24/7 Gym Access', included: true },
      { text: '4 PT Sessions/month', included: true },
      { text: 'AI Body Analysis', included: true },
      { text: 'Personalized Diet Plan', included: true },
      { text: 'Unlimited Group Classes', included: true },
      { text: 'Priority Support', included: true },
      { text: 'Unlimited PT Sessions', included: false },
    ],
    accent: 'silver',
  },
  {
    id: 'elite',
    name: 'ELITE',
    price: 4999,
    period: 'month',
    badge: 'ELITE',
    features: [
      { text: 'Everything in Premium', included: true },
      { text: 'Unlimited PT Sessions', included: true },
      { text: 'Monthly Body Scan', included: true },
      { text: 'Custom Supplement Plan', included: true },
      { text: 'Competition Prep Support', included: true },
      { text: 'Exclusive Lounge Access', included: true },
      { text: 'Guest Passes (2/month)', included: true },
      { text: 'TITAN Merchandise Kit', included: true },
    ],
    accent: 'gold',
  },
];

export const STATS = [
  { value: 15000, suffix: '+', label: 'Members' },
  { value: 50, suffix: '+', label: 'Expert Trainers' },
  { value: 8000, suffix: '+', label: 'Success Stories' },
  { value: 12, suffix: '', label: 'Years Experience' },
];

export const SERVICES = [
  {
    id: 'strength',
    title: 'Strength Training',
    description: 'Build raw power with Olympic lifts, powerlifting protocols, and progressive overload programs tailored to your level.',
    icon: '🏋️',
  },
  {
    id: 'cardio',
    title: 'Cardio & HIIT',
    description: 'Torch calories and boost endurance with high-intensity interval training, cycling, and metabolic conditioning.',
    icon: '🔥',
  },
  {
    id: 'yoga',
    title: 'Yoga & Flexibility',
    description: 'Enhance mobility, reduce stress, and improve recovery with guided yoga sessions and dynamic stretching.',
    icon: '🧘',
  },
  {
    id: 'crossfit',
    title: 'CrossFit',
    description: 'Push your limits with functional movements, competitive WODs, and community-driven high-intensity workouts.',
    icon: '💪',
  },
  {
    id: 'nutrition',
    title: 'Nutrition Coaching',
    description: 'AI-powered meal plans, macro tracking, and one-on-one consultations with certified nutrition experts.',
    icon: '🥗',
  },
  {
    id: 'personal',
    title: 'Personal Training',
    description: 'One-on-one sessions with elite trainers who design custom programs for your specific goals and timeline.',
    icon: '🎯',
  },
];

export const QUOTES = [
  { text: "The only bad workout is the one that didn't happen.", author: 'Unknown' },
  { text: "Your body can stand almost anything. It's your mind you have to convince.", author: 'Unknown' },
  { text: "The pain you feel today will be the strength you feel tomorrow.", author: 'Arnold Schwarzenegger' },
  { text: "Don't limit your challenges. Challenge your limits.", author: 'Jerry Dunn' },
  { text: "Success starts with self-discipline.", author: 'Unknown' },
  { text: "The only person you are destined to become is the person you decide to be.", author: 'Ralph Waldo Emerson' },
  { text: "Strength does not come from the body. It comes from the will.", author: 'Gandhi' },
  { text: "The gym is not just a place to train your body, it's a place to train your mind.", author: 'Unknown' },
];

export const FAQS = [
  {
    category: 'General',
    questions: [
      {
        q: 'What are the gym operating hours?',
        a: 'Basic members have access from 6:00 AM to 10:00 PM. Premium and Elite members enjoy 24/7 access to all facilities.',
      },
      {
        q: 'Is there a free trial available?',
        a: 'Yes! We offer a complimentary 3-day trial pass. Book a free consultation through our website and experience TITAN FITNESS firsthand.',
      },
      {
        q: 'What COVID-19 safety measures are in place?',
        a: 'We maintain strict hygiene protocols including regular sanitization, air purification systems, and capacity management to ensure your safety.',
      },
    ],
  },
  {
    category: 'Membership',
    questions: [
      {
        q: 'Can I freeze my membership?',
        a: 'Yes, Premium and Elite members can freeze their membership for up to 30 days per year at no additional charge.',
      },
      {
        q: 'Is there a joining fee?',
        a: 'No joining fees! We believe in transparent pricing. The price you see is the price you pay.',
      },
      {
        q: 'Can I upgrade my plan mid-cycle?',
        a: 'Absolutely! You can upgrade anytime and we\'ll pro-rate the difference for the remaining billing period.',
      },
    ],
  },
  {
    category: 'Training',
    questions: [
      {
        q: 'How do I book a personal training session?',
        a: 'Use our booking system to select your preferred trainer, date, and time slot. You can also book directly through the app or at the front desk.',
      },
      {
        q: 'What qualifications do your trainers have?',
        a: 'All TITAN trainers are certified by internationally recognized bodies (NASM, ACE, ISSA) with a minimum of 5 years professional experience.',
      },
    ],
  },
  {
    category: 'Nutrition',
    questions: [
      {
        q: 'Are the AI diet plans personalized?',
        a: 'Yes! Our AI considers your goals, dietary preferences, allergies, activity level, and body composition to create fully customized nutrition plans.',
      },
      {
        q: 'Can I get a vegan/keto meal plan?',
        a: 'Absolutely! We support all dietary preferences including Non-Veg, Vegetarian, Vegan, Keto, and Paleo diets.',
      },
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    role: 'Premium Member',
    text: 'TITAN FITNESS completely transformed my life. Lost 28kg in 6 months with their personalized training and diet plan. The trainers are incredibly knowledgeable and supportive.',
    rating: 5,
    avatar: null,
  },
  {
    id: 2,
    name: 'Meera Sharma',
    role: 'Elite Member',
    text: 'The AI-powered tools are game-changing. My diet plan was perfectly customized for my vegan lifestyle, and the workout tracking keeps me accountable every day.',
    rating: 5,
    avatar: null,
  },
  {
    id: 3,
    name: 'Aditya Patel',
    role: 'Premium Member',
    text: 'Best gym experience in the city. The equipment is world-class, the atmosphere is motivating, and the community is incredibly welcoming. Worth every rupee.',
    rating: 5,
    avatar: null,
  },
  {
    id: 4,
    name: 'Priya Nair',
    role: 'Basic Member',
    text: 'Started as a complete beginner and now I can deadlift twice my bodyweight. The trainers at TITAN made fitness accessible and enjoyable for me.',
    rating: 4,
    avatar: null,
  },
  {
    id: 5,
    name: 'Vikash Reddy',
    role: 'Elite Member',
    text: 'The booking system makes scheduling sessions effortless. My trainer Arjun is phenomenal — he pushed me beyond what I thought was possible.',
    rating: 5,
    avatar: null,
  },
  {
    id: 6,
    name: 'Sneha Gupta',
    role: 'Premium Member',
    text: 'The referral program is amazing! Got two months free by referring friends. The community here is like family — everyone motivates each other.',
    rating: 5,
    avatar: null,
  },
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: '10 Compound Exercises That Build Maximum Muscle',
    excerpt: 'Discover the most effective compound movements that target multiple muscle groups simultaneously for efficient muscle growth.',
    category: 'Training',
    readTime: '5 min read',
    date: '2026-05-28',
    image: null,
  },
  {
    id: 2,
    title: 'The Ultimate Guide to Protein Timing',
    excerpt: 'Learn when to consume protein for optimal muscle recovery and growth. Science-backed strategies for every fitness level.',
    category: 'Nutrition',
    readTime: '7 min read',
    date: '2026-05-25',
    image: null,
  },
  {
    id: 3,
    title: 'How Progressive Overload Transforms Your Body',
    excerpt: 'Understanding the #1 principle behind consistent muscle growth and strength gains. A comprehensive guide for beginners.',
    category: 'Training',
    readTime: '6 min read',
    date: '2026-05-20',
    image: null,
  },
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Sign Up',
    description: 'Choose your membership plan and create your profile. Get your personalized AI fitness assessment.',
    icon: '📝',
  },
  {
    step: 2,
    title: 'Get Your Plan',
    description: 'Receive AI-powered workout and nutrition plans tailored to your goals, body type, and preferences.',
    icon: '📋',
  },
  {
    step: 3,
    title: 'Transform',
    description: 'Train with expert coaches, track your progress, and watch your body transform week by week.',
    icon: '🏆',
  },
];

export const TRANSFORMATIONS = [
  {
    id: 1,
    name: 'Amit Verma',
    age: 28,
    duration: '4 months',
    weightBefore: 98,
    weightAfter: 76,
    goal: 'Weight Loss',
    excerpt: 'From struggling with obesity to running marathons. TITAN gave me my confidence back.',
    beforeImage: '/images/transformations/amit_before.png',
    afterImage: '/images/transformations/amit_after.png',
  },
  {
    id: 2,
    name: 'Pooja Desai',
    age: 32,
    duration: '6 months',
    weightBefore: 55,
    weightAfter: 62,
    goal: 'Muscle Gain',
    excerpt: 'Built lean muscle and strength I never thought possible. The personalized plan was key.',
    beforeImage: '/images/transformations/pooja_before.png',
    afterImage: '/images/transformations/pooja_after.png',
  },
  {
    id: 3,
    name: 'Rohan Mehta',
    age: 25,
    duration: '3 months',
    weightBefore: 85,
    weightAfter: 72,
    goal: 'Weight Loss',
    excerpt: 'Lost 13kg while gaining muscle definition. The trainers pushed me to be my absolute best.',
    beforeImage: '/images/transformations/rohan_before.png',
    afterImage: '/images/transformations/rohan_after.png',
  },
  {
    id: 4,
    name: 'Kavya Singh',
    age: 29,
    duration: '5 months',
    weightBefore: 70,
    weightAfter: 58,
    goal: 'Weight Loss',
    excerpt: 'The nutrition plan changed everything. Sustainable habits that transformed my body and mind.',
    beforeImage: '/images/transformations/kavya_before.png',
    afterImage: '/images/transformations/kavya_after.png',
  },
];
