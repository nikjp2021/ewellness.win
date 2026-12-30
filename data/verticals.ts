// Real product data mirrored from the live Nexus Wellness OS site
// (https://nwos.ewellness.win): editions, module counts, imagery, deck copy,
// portals, coaches and contact details.

export const PRODUCT_URL = 'https://nwos.ewellness.win';

export interface Vertical {
  id: string;
  domain: string;
  url: string;
  category: string;
  name: string;
  modules: number;
  blurb: string;
  audience: string;
  image: string;
  imageAlt: string;
  accent: string; // hex used in the product top-bar pills
  useCaseTitle: string;
  useCaseBody: string;
  videoBody: string;
  tasks: string[];
  storefront: { code: string; tag: string; name: string; detail: string; price: string }[];
}

const IMG = 'https://nwos.ewellness.win/assets';

export const VERTICALS: Vertical[] = [
  {
    id: 'general',
    domain: 'ewellness.win',
    url: PRODUCT_URL,
    category: 'Flagship OS',
    name: 'Nexus Wellness',
    modules: 9,
    blurb: 'Flagship electronic wellness hub: vitals check-ins, AI meal logs & instant video follow-ups.',
    audience: 'Holistic Health Coaches, Integrative Practices & Multi-Coach Wellness Teams',
    image: `${IMG}/ewellness_flagship_hero_1797357919664-CeiukkOC.jpg`,
    imageAlt: 'Nexus Wellness live health coaching and video session workspace',
    accent: '#0F766E',
    useCaseTitle: 'Why Online Video Follow-Ups Replace Costly Office Visits',
    useCaseBody:
      'Replaces costly in-office 30-min check-ins with Google Meet video calls. Every habit, vital and session note syncs directly into the client\u2019s digital record.',
    videoBody:
      'Review client sleep, energy & adherence wins before launching a live Google Meet follow-up. General health vitals, sleep/stress intake, AI meal photos, video session wins & 4-pillar action plans are captured automatically after each call.',
    tasks: [
      'Morning hydration & 10-min sunlight check-off',
      'Snap lunch photo for macro & fiber review',
      'Evening wind-down log before 10:00 PM',
    ],
    storefront: [
      { code: 'EW-WEL-SUB01', tag: 'Retainer', name: 'Health Coach Monthly Video Coaching Subscription', detail: 'Ongoing 1-on-1 remote accountability with full digital-record tracking and delegated weekly milestones.', price: '$119/mo' },
      { code: 'EW-WEL-KIT01', tag: 'Curated Toolkit', name: 'Daily Energy & Sleep Reset Kit (30-Day)', detail: 'Everything needed to put your Health Coach plan into motion at home between live video follow-ups.', price: '$79' },
      { code: 'EW-WEL-PRD01', tag: 'Daily Essentials', name: 'Clean Electrolyte & Recovery Complex', detail: 'Zero-sugar mineral hydration formula supporting crisp cognitive focus, cellular hydration, and physical recovery.', price: '$36' },
    ],
  },
  {
    id: 'mind',
    domain: 'mind.ewellness.win',
    url: 'https://mind.ewellness.win',
    category: 'Behavioral Care',
    name: 'eWellness Mind',
    modules: 6,
    blurb: 'Confidential talk sessions, structured interaction logs & calm coping task delegation.',
    audience: 'Behavioral Care Practitioners, Counselors & Reflective Care Teams',
    image: `${IMG}/mindbridge_therapy_hero_1797356330561-DuYfR05z.jpg`,
    imageAlt: 'eWellness Mind live workspace',
    accent: '#4F46E5',
    useCaseTitle: 'Confidential Follow-Ups Without the Office Visit',
    useCaseBody:
      'Replaces in-office check-ins with private Google Meet talk sessions. Structured interaction logs and calm coping tasks keep care consistent between calls.',
    videoBody:
      'Every reflective session is recorded straight into the client account: interaction logs, coping wins and delegated calm-down tasks, captured automatically after each call.',
    tasks: [
      'Evening reflection journal entry',
      'Breathing reset logged before bed',
      'Weekly coping-strategy check-in',
    ],
    storefront: [
      { code: 'EW-MIN-SUB01', tag: 'Retainer', name: 'Calm Mind Support Retainer', detail: 'Ongoing reflective sessions with structured logs and delegated coping tasks.', price: '$119/mo' },
      { code: 'EW-MIN-KIT01', tag: 'Curated Toolkit', name: 'Calm Mind Toolkit', detail: 'Journals, breathing guides and daily grounding essentials for between sessions.', price: '$64' },
    ],
  },
  {
    id: 'coach',
    domain: 'coach.ewellness.win',
    url: 'https://coach.ewellness.win',
    category: 'Life & Executive',
    name: 'eWellness Coach',
    modules: 8,
    blurb: 'Motivational video mentoring, weekly milestone delegation & client accountability wins.',
    audience: 'Life Coaches, Executive Coaches & Accountability Practices',
    image: `${IMG}/elevate_lifecoach_hero_1797356334378-hRAODd4X.jpg`,
    imageAlt: 'eWellness Coach live workspace',
    accent: '#C2410C',
    useCaseTitle: 'Weekly Milestones, Delegated and Tracked',
    useCaseBody:
      'Mentoring moves online with Google Meet. Weekly milestones are delegated in-session and tracked in the client account, so momentum survives between calls.',
    videoBody:
      'Motivational video mentoring with every session win, milestone and action plan captured automatically into the client record after each call.',
    tasks: [
      'This week’s milestone check-off',
      'Strategy notes logged after each session',
      'Accountability win of the day',
    ],
    storefront: [
      { code: 'EW-COA-SUB01', tag: 'Retainer', name: 'Executive Coaching Retainer', detail: 'Weekly video mentoring, milestone delegation and full progress reporting.', price: '$249/mo' },
      { code: 'EW-COA-KIT01', tag: 'Sessions & Courses', name: 'Goal Playbook Course', detail: 'Structured playbooks that turn session wins into measurable weekly outcomes.', price: '$149' },
    ],
  },
  {
    id: 'fit',
    domain: 'fit.ewellness.win',
    url: 'https://fit.ewellness.win',
    category: 'Fitness & Focus',
    name: 'eWellness Fit',
    modules: 5,
    blurb: 'Strength coaching, readiness vitals, macro photo logs & live Google Meet form checks.',
    audience: 'Fitness Coaches, Strength Trainers & Recovery Practitioners',
    image: `${IMG}/hero_fitness_training_1797355625699-BXaxBjAv.jpg`,
    imageAlt: 'eWellness Fit live workspace',
    accent: '#2563EB',
    useCaseTitle: 'Form Checks Without the Commute',
    useCaseBody:
      'Readiness vitals and macro photo logs flow into the client account, and live Google Meet form checks replace costly in-person follow-ups.',
    videoBody:
      'Live form-check sessions on Google Meet, with readiness vitals, training wins and recovery notes captured automatically after each call.',
    tasks: [
      'Morning readiness & sleep score log',
      'Post-workout macro photo',
      'Recovery check-off: mobility + hydration',
    ],
    storefront: [
      { code: 'EW-FIT-SUB01', tag: 'Retainer', name: 'Strength Coaching Retainer', detail: 'Ongoing programming, form checks and recovery tracking with your coach.', price: '$99/mo' },
      { code: 'EW-FIT-KIT01', tag: 'Gear & Toolkits', name: 'Training & Recovery Kit', detail: 'Gear and recovery essentials curated for your program.', price: '$89' },
    ],
  },
  {
    id: 'studio',
    domain: 'studio.ewellness.win',
    url: 'https://studio.ewellness.win',
    category: 'Yoga & Breath',
    name: 'eWellness Studio',
    modules: 5,
    blurb: 'Serene 1-on-1 online Google Meet studio sessions, breathwork protocols & daily mat habits.',
    audience: 'Yoga Studios, Breathwork Guides & Mindfulness Teachers',
    image: `${IMG}/hero_yoga_mindfulness_1797355625239-DT8M8tJ7.jpg`,
    imageAlt: 'eWellness Studio live workspace',
    accent: '#65A30D',
    useCaseTitle: 'Studio Sessions That Travel Home',
    useCaseBody:
      'Serene 1-on-1 Google Meet studio sessions pair with breathwork protocols and daily mat habits, so practice continues long after class ends.',
    videoBody:
      'Every session, protocol and habit win is recorded straight into the student account, automatically, after each live call.',
    tasks: [
      'Daily mat habit check-off',
      'Breathwork protocol logged',
      'Evening wind-down stretch',
    ],
    storefront: [
      { code: 'EW-STU-SUB01', tag: 'Retainer', name: 'Mat Membership', detail: 'Unlimited live 1-on-1 studio sessions with breathwork protocols.', price: '$79/mo' },
      { code: 'EW-STU-KIT01', tag: 'Gear & Toolkits', name: 'Studio Props Kit', detail: 'Blocks, straps and bolsters matched to your home practice.', price: '$72' },
    ],
  },
  {
    id: 'fuel',
    domain: 'fuel.ewellness.win',
    url: 'https://fuel.ewellness.win',
    category: 'Nutrition & Habits',
    name: 'eWellness Fuel',
    modules: 9,
    blurb: 'AI meal-photo nutrient tracking, Google Meet follow-ups & hydration guides.',
    audience: 'Nutrition Coaches, Lifestyle Practitioners & Habit Coaches',
    image: `${IMG}/hero_nutrition_lifestyle_1797355625818-rro2JYix.jpg`,
    imageAlt: 'eWellness Fuel live workspace',
    accent: '#B45309',
    useCaseTitle: 'Meal Photos In. Nutrient Wins Out.',
    useCaseBody:
      'Clients snap meal photos for AI nutrient tracking between live Google Meet follow-ups. No office visit, no paper food diary, no guesswork.',
    videoBody:
      'Follow-ups review AI meal-photo logs, hydration and habit wins together, captured automatically into the client account after each call.',
    tasks: [
      'Snap each meal for nutrient review',
      'Hydration goal check-off',
      'Evening habit reflection',
    ],
    storefront: [
      { code: 'EW-FUE-SUB01', tag: 'Retainer', name: 'Nutrition Coaching Retainer', detail: 'AI meal-photo tracking plus weekly video follow-ups with your coach.', price: '$99/mo' },
      { code: 'EW-FUE-KIT01', tag: 'Curated Toolkit', name: 'Hydration & Prep Guide Kit', detail: 'Meal-prep tools and hydration guides for everyday consistency.', price: '$54' },
    ],
  },
  {
    id: 'roots',
    domain: 'roots.ewellness.win',
    url: 'https://roots.ewellness.win',
    category: 'Ayurveda · 13/13',
    name: 'eWellness Roots',
    modules: 13,
    blurb: 'Classical Shirodhara, Abhyanga & Navarakizhi therapy centers paired with remote Google Meet follow-up care.',
    audience: 'Ayurvedic Therapy Centers, Panchakarma Sanctuaries & Constitutional Wellness Consultants',
    image: `${IMG}/ayurveda_shirodhara_hero_1797357914919-CeNYFP0f.jpg`,
    imageAlt: 'eWellness Roots live workspace',
    accent: '#65A30D',
    useCaseTitle: 'Why Online Video Follow-Ups Replace Costly Office Visits',
    useCaseBody:
      'Clients visit the center for hands-on Shirodhara, Abhyanga, or Navarakizhi — then complete pre-therapy prep and post-therapy Google Meet follow-ups online without extra travel.',
    videoBody:
      'Constitutional assessments, therapy notes and follow-up wins are recorded straight into the client account after each live Google Meet call. All 13 modules enabled.',
    tasks: [
      'Pre-therapy prep check-off',
      'Post-therapy daily routine log',
      'Hydration & rest reflection',
    ],
    storefront: [
      { code: 'EW-ROO-SUB01', tag: 'Care Subscription', name: 'Traditional Care Retainer', detail: 'Remote follow-up care paired with in-center classical therapies.', price: '$149/mo' },
      { code: 'EW-ROO-KIT01', tag: 'Curated Toolkit', name: 'Constitutional Wellness Kit', detail: 'Assessment-matched essentials for home protocols between visits.', price: '$96' },
    ],
  },
];

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const FEATURES: Feature[] = [
  {
    id: 'lifecycle',
    title: 'Recorded Into the Client Account',
    description:
      'Every Google Meet follow-up is captured automatically: vitals, sleep & stress intake, AI meal photos, session wins and 4-pillar action plans.',
    icon: 'clipboard',
  },
  {
    id: 'storefront',
    title: 'Vertical-Matched Storefronts',
    description:
      'Kits, sessions, courses and care subscriptions curated per edition, with Pay-Later installments and coach attribution built in.',
    icon: 'store',
  },
  {
    id: 'google',
    title: 'Google Meet Default, Switchable Anytime',
    description:
      'Pre-configured for Google Meet and Google AI. Flip modules ON/OFF, rename tabs per brand, or switch video providers in Admin.',
    icon: 'google',
  },
  {
    id: 'crm',
    title: 'Modules ON/OFF, Zero Bloat',
    description:
      '5 to 13 of 13 modules per edition. Hidden tabs stay out of sight until you toggle them on — the workspace shows only what your practice needs.',
    icon: 'settings',
  },
];

export const COACHES = [
  {
    initials: 'ML',
    name: 'Dr. Maya Lin, NBC-HWC',
    credentials: 'PhD, NBC-HWC · Board-Certified Health Coach',
    bio: 'Board-certified integrative coach guiding busy professionals toward deeper sleep, calmer stress response, and sustainable daily wellness wins.',
    region: 'US & Canada',
    price: '$85',
  },
  {
    initials: 'JV',
    name: 'Jordan Vance, MS',
    credentials: 'MS Wellness Management, ACSM-EP',
    bio: 'Lifestyle consultant blending practical nutrition logs, wearable recovery trends, and video accountability check-ins.',
    region: 'US',
    price: '$90',
  },
];

export const CONTACT = {
  email: 'hello@ewellness.win',
  phone: '+1 (425) 995-8861',
  whatsapp: 'https://wa.me/14259958861?text=Hi%2C%20I%27d%20like%20to%20learn%20more%20about%20eWellness.win%20and%20how%20it%20can%20help%20my%20wellness%20practice%20grow.',
};

export const STACK_COMPARISON = {
  title: 'One Platform vs. Six Tools',
  headers: ['Feature', 'Typical 6-Tool Stack', 'eWellness.win'],
  rows: [
    { feature: 'Monthly cost', competitor: 'Multiple separate subscriptions', ewellness: '<strong>One platform, one bill</strong>' },
    { feature: 'Client login experience', competitor: '3–5 logins required', ewellness: '<strong>Single branded portal</strong>' },
    { feature: 'Continuity between tools', competitor: 'Poor — data scattered', ewellness: '<strong>Video → records → tasks, synced</strong>' },
    { feature: 'Brand consistency', competitor: 'Mixed — multiple logos', ewellness: '<strong>Your brand, your domain</strong>' },
    { feature: 'Launch new vertical', competitor: '2–3 weeks setup', ewellness: '<strong>Pick an edition, go live</strong>' },
  ],
};

export const WORKSPACE_TABS = {
  client: ['Dashboard', 'Meeting Space', 'Daily Wellness Plan', 'Diet & Meal Log', 'Secure Messages', 'Membership & Plans', 'Wellness Academy', 'Protocols Library'],
  coach: ['Client Profile', 'Coaching Sessions & Records', 'Client Case Sheets', 'Delegated Tasks', 'Wellness Coach Directory', 'Storefront', 'Settings'],
  admin: ['Verticals & Modules', 'Landing & Portal Branding', 'Roles & Access', 'Audit Logs'],
};
