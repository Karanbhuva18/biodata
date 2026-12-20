/**
 * SINGLE CENTRAL BIODATA CONFIGURATION (`biodataConfig`)
 * ---------------------------------------------------------------------------
 * All personal data, gender/pronouns, career info, stats, timeline milestones,
 * family background, assets, hobbies, partner expectations, and contact fields
 * live here. Edit any value below without touching UI components.
 */

export type Gender = 'groom' | 'bride';

export interface PersonalField {
  label: string;
  value: string;
  icon:
    | 'user'
    | 'calendar'
    | 'hourglass'
    | 'ruler'
    | 'scale'
    | 'droplet'
    | 'languages'
    | 'sparkles'
    | 'users'
    | 'mapPin'
    | 'home';
}

export interface FamilyMember {
  relation: string;
  icon: 'briefcase' | 'heart' | 'graduationCap' | 'crown' | 'shieldCheck';
  details: {
    label: string;
    value: string;
  }[];
}

export interface FamilyAssetItem {
  id: string;
  label: string;
  count: number;
  unit?: string;
  subtitle: string;
  icon: 'trees' | 'home' | 'building';
}

export interface HobbyItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'music' | 'compass' | 'bookOpen' | 'dumbbell';
}

export interface WorldOrbitItem {
  id: string;
  category: string;
  description: string;
  side: 'left' | 'right';
  icon:
    | 'music'
    | 'users'
    | 'heart'
    | 'home'
    | 'shield'
    | 'briefcase'
    | 'compass'
    | 'utensils';
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface ValuePillar {
  number: string;
  title: string;
  note: string;
}

export function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  return !trimmed || (trimmed.startsWith('[') && trimmed.endsWith(']'));
}

export function getInitials(fullName: string): string {
  if (isPlaceholderValue(fullName)) {
    return 'MB';
  }
  const words = fullName.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'MB';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

const gender: Gender = 'groom';
const pronouns =
  gender === 'groom'
    ? { subject: 'he', possessive: 'his', object: 'him', is: "he's" }
    : { subject: 'she', possessive: 'her', object: 'her', is: "she's" };

export const biodataConfig = {
  gender,
  pronouns,
  fullName: 'Karan Bhuva',
  firstName: 'Karan',
  birthDateParts: { year: 2003, month: 2, day: 13 },

  hero: {
    eyebrow: "POV: YOU'RE ABOUT TO MEET SOMEONE",
    subEyebrow: 'A Journey Towards Togetherness',
    displayWord: 'Meet',
    firstLineName: 'Karan',
    lastLineName: 'Bhuva',
    teaser: `hold up, ${pronouns.is} on ${pronouns.possessive} way.`,
    subtitle: 'A little introduction about me, my journey, and my family.',
    roleAndCity: 'Software Developer · Drlogy Technologies · Rajkot, Gujarat',
    badge: 'RAJKOT BASED • GREEN FLAG CERTIFIED',
    tagline: 'Main character energy, side quest: finding you.',
    sideQuestsLabel: 'SIDE QUESTS',
    introQuote:
      'I grew up in a close-knit family in Gujarat and work at Drlogy Technologies in Rajkot, building healthcare software products that solve real-world problems.',
    quoteAttribution: 'KARAN • RAJKOT, INDIA',
    primaryCta: 'Explore My Profile',
    secondaryCta: 'Connect With My Family',
  },

  myWorld: {
    eyebrow: '02 — THE ORBIT',
    heading: 'My world',
    subtitle:
      'Every piece of my everyday life — balanced between technology, fitness, family roots, and quiet joys.',
    items: [
      {
        id: 'hobbies',
        category: 'HOBBIES',
        description: 'Music, travelling, reading & exercise',
        side: 'left',
        icon: 'music',
      },
      {
        id: 'friends',
        category: 'FRIENDS',
        description: 'Meaningful conversations & lasting bonds',
        side: 'left',
        icon: 'users',
      },
      {
        id: 'values',
        category: 'VALUES',
        description: 'Mutual respect, balance & supporting dreams',
        side: 'left',
        icon: 'heart',
      },
      {
        id: 'home',
        category: 'HOME',
        description: 'Balava roots, Veraval (Shapar) & Flora Nest',
        side: 'left',
        icon: 'home',
      },
      {
        id: 'family',
        category: 'FAMILY',
        description: 'Close-knit family grounded in warmth',
        side: 'right',
        icon: 'shield',
      },
      {
        id: 'career',
        category: 'CAREER',
        description: 'Software Developer at Drlogy Technologies',
        side: 'right',
        icon: 'briefcase',
      },
      {
        id: 'travel',
        category: 'TRAVEL',
        description: 'Mountain trails & scenic explorations',
        side: 'right',
        icon: 'compass',
      },
      {
        id: 'food',
        category: 'CULTURE',
        description: 'Gujarati traditions & simple living',
        side: 'right',
        icon: 'utensils',
      },
    ] satisfies WorldOrbitItem[],
  },

  whoAmI: {
    eyebrow: '03 — WHO AM I',
    prefix: 'Who',
    displayWord: 'am I?',
    sectionHeading: 'A Little About Me',
    greetingPrefix: "Hi, I'm",
    story:
      'I am a software developer by profession at Drlogy Technologies in Rajkot, building hospital and healthcare software products. Outside work, I enjoy listening to music, travelling, reading books, and staying active with regular exercise. I believe in continuous learning, work–life balance, and valuing family relationships.',
    highlights: ['Continuous Learning', 'Work–Life Balance', 'Family Values'],
    statsGrid: [
      { label: 'AGE', value: 'LIVE_AGE' },
      { label: 'HEIGHT', value: '[ADD LATER]' },
      { label: 'EDUCATION', value: 'MSc IT (Completed)' },
      { label: 'PROFESSION', value: 'Software Developer' },
      { label: 'WORK LOCATION', value: 'Rajkot, Gujarat' },
      { label: 'MOTHER TONGUE', value: 'Gujarati' },
    ],
  },

  personal: {
    eyebrow: 'PERSONAL PROFILE',
    heading: 'Personal Information',
    subtitle: 'Complete personal details and background at a glance.',
    fields: [
      { label: 'Name', value: 'Karan Bhuva', icon: 'user' },
      { label: 'Date of Birth', value: '13 / 02 / 2003', icon: 'calendar' },
      { label: 'Age', value: 'LIVE_AGE', icon: 'hourglass' },
      { label: 'Height', value: '[ADD LATER]', icon: 'ruler' },
      { label: 'Weight', value: '52 kg', icon: 'scale' },
      { label: 'Blood Group', value: 'B+', icon: 'droplet' },
      { label: 'Mother Tongue', value: 'Gujarati', icon: 'languages' },
      { label: 'Religion', value: 'Hindu', icon: 'sparkles' },
      { label: 'Caste', value: 'Kadva Patel', icon: 'users' },
      { label: 'Native Place', value: 'Balava, Gujarat', icon: 'mapPin' },
      {
        label: 'Current Residence',
        value: 'Veraval (Shapar), Gujarat',
        icon: 'home',
      },
    ] satisfies PersonalField[],
    additionalNote:
      'Currently residing in Veraval (Shapar) and planning to shift to our 3 BHK apartment at Flora Nest, Rajkot within approximately 6 months.',
  },

  whatIDo: {
    eyebrow: '04 — CAREER',
    heading: 'What I do',
    sectionTitle: 'Education & Career',
    roleTitle: 'Software Developer',
    company: 'Drlogy Technologies',
    years: 'Healthcare Software · Rajkot',
    monthlyIncome: '₹30,000',
    workLocation: 'Rajkot, Gujarat',
    qualification: 'Master of Science in Information Technology (MSc IT)',
    qualificationStatus: 'Completed',
    impactSummary:
      'Working at Drlogy Technologies in Rajkot — a software company building hospital and healthcare-related products — while continuously growing my engineering skills and maintaining a balanced life with my family.',
    codeSnippet: [
      'const profile = {',
      '  name: "Karan Bhuva",',
      '  qualification: "MSc IT (Completed)",',
      '  role: "Software Developer",',
      '  company: "Drlogy Technologies",',
      '  domain: "Healthcare & Hospital Software",',
      '  monthlySalary: "₹30,000",',
      '  workLocation: "Rajkot, Gujarat",',
      '  nativeVillage: "Balava, Gujarat",',
      '  interests: ["Music", "Travelling", "Reading", "Exercise"],',
      '};',
    ],
  },

  journey: {
    eyebrow: '05 — WHERE IT STARTED',
    heading: 'The journey',
    subtitle: 'Milestones across roots, learning, career, and home.',
    milestones: [
      {
        id: 'roots',
        period: 'Root Village',
        title: 'Balava & Veraval (Shapar)',
        subtitle: 'Native Roots & Family Home',
        detail:
          'Native roots in Balava with our family home in Veraval (Shapar), grounded in simplicity and strong family values.',
      },
      {
        id: 'msc',
        period: 'Post Graduation',
        title: 'MSc IT — Completed',
        subtitle: 'Information Technology',
        detail:
          'Master of Science in Information Technology (MSc IT), building strong software engineering foundations.',
      },
      {
        id: 'career',
        period: 'Present',
        title: 'Software Developer',
        subtitle: 'Drlogy Technologies · Rajkot',
        detail:
          'Developing hospital & healthcare software products in Rajkot with a monthly salary of ₹30,000.',
      },
      {
        id: 'next',
        period: 'Next ~6 Months',
        title: 'Flora Nest, Rajkot',
        subtitle: '3 BHK Apartment',
        detail:
          'Planning to shift from Veraval (Shapar) to our 3 BHK apartment at Flora Nest in Rajkot within ~6 months.',
      },
    ] satisfies JourneyMilestone[],
  },

  gallery: {
    eyebrow: '06 — GALLERY',
    heading: 'A Glimpse of Me',
    subtitle: 'Some moments and memories that reflect my personality.',
  },

  family: {
    eyebrow: '07 — FAMILY',
    heading: 'My Family',
    editorialTitle: 'My people',
    subtitle:
      'A close-knit, warm family grounded in simplicity, hard work, and traditional values.',
    members: [
      {
        relation: 'Father',
        icon: 'briefcase',
        details: [
          { label: 'Name', value: 'Rohitbhai Bhuva' },
          { label: 'Occupation', value: 'Private Employee — Manager' },
          { label: 'Company', value: 'Galaxy Chain Pvt. Ltd.' },
        ],
      },
      {
        relation: 'Mother',
        icon: 'heart',
        details: [
          { label: 'Name', value: 'Reenaben Bhuva' },
          { label: 'Occupation', value: 'Homemaker (Housewife)' },
        ],
      },
      {
        relation: 'Younger Brother',
        icon: 'graduationCap',
        details: [
          { label: 'Name', value: 'Arjun Bhuva' },
          {
            label: 'Education',
            value: '12th Standard Student, Dholakiya School',
          },
        ],
      },
      {
        relation: 'Grandparents (Dada & Dadi)',
        icon: 'crown',
        details: [
          { label: 'Grandfather', value: 'Kantilal Bhuva' },
          { label: 'Grandmother', value: 'Labhuben Bhuva' },
          { label: 'Occupation', value: 'Farmer (Native Village: Balava)' },
        ],
      },
      {
        relation: 'Maternal Uncle & Aunt (Mama & Mami)',
        icon: 'shieldCheck',
        details: [
          { label: 'Mama', value: 'Kaushik Makadiya' },
          { label: 'Mami', value: 'Nipa Makadiya' },
          { label: 'Village', value: 'Arni' },
          {
            label: 'Occupation',
            value: 'Sahakari Mantri (Cooperative Secretary)',
          },
        ],
      },
      {
        relation: 'Maternal Grandparents (Nana & Nani)',
        icon: 'crown',
        details: [
          { label: 'Nana', value: 'Vinubhai Makadiya' },
          { label: 'Nani', value: 'Rashilaben Makadiya' },
        ],
      },
    ] satisfies FamilyMember[],
  },

  assets: {
    eyebrow: '08 — HERITAGE & STABILITY',
    heading: 'Family Background & Assets',
    subtitle: 'Modest foundations built with steady hard work across generations.',
    summaryLine:
      'Total Family Property: 3 Homes (2 Houses + 1 3BHK Apartment) & 25 Vigha Agricultural Land',
    items: [
      {
        id: 'land',
        label: 'Agricultural Land',
        count: 25,
        unit: 'Vigha',
        subtitle: 'In native village Balava',
        icon: 'trees',
      },
      {
        id: 'houses',
        label: 'Independent Houses',
        count: 2,
        subtitle: '1 in Balava (Native) & 1 in Veraval (Shapar)',
        icon: 'home',
      },
      {
        id: 'apartment',
        label: '3 BHK Apartment',
        count: 1,
        subtitle: 'At Flora Nest, Rajkot',
        icon: 'building',
      },
    ] satisfies FamilyAssetItem[],
  },

  hobbies: {
    eyebrow: "09 — WHEN I'M NOT WORKING",
    heading: 'Things I Enjoy',
    editorialTitle: "When I'm not working",
    subtitle: 'Not just a list — a glimpse into the routines and joys that keep me energized.',
    items: [
      {
        id: 'music',
        title: 'Listening to Music',
        subtitle: 'Melodies & Calm',
        description:
          'Unwinding with soulful melodies and timeless songs after a productive day of coding.',
        icon: 'music',
      },
      {
        id: 'travelling',
        title: 'Travelling',
        subtitle: 'Mountains & Trails',
        description:
          'Exploring scenic landscapes, peaceful getaways, and new places with family and friends.',
        icon: 'compass',
      },
      {
        id: 'reading',
        title: 'Reading Books',
        subtitle: 'Ideas & Reflection',
        description:
          'Reading thoughtful books across technology, personal growth, and inspiring stories.',
        icon: 'bookOpen',
      },
      {
        id: 'exercise',
        title: 'Exercise & Fitness',
        subtitle: 'Health & Discipline',
        description:
          'Staying consistent with daily exercise and healthy habits for an active, balanced lifestyle.',
        icon: 'dumbbell',
      },
    ] satisfies HobbyItem[],
  },

  expectations: {
    eyebrow: '10 — VALUES',
    heading: 'What I Am Looking For',
    editorialTitle: 'What matters',
    pillars: [
      {
        number: '01 / 04',
        title: 'Smart & Well-Educated',
        note: 'Thoughtful, well-educated, and grounded with a positive outlook on life.',
      },
      {
        number: '02 / 04',
        title: 'Family Values & Kindness',
        note: 'Kind-hearted, understanding, and respectful toward family relationships.',
      },
      {
        number: '03 / 04',
        title: 'Supporting Her Goals',
        note: 'Fully supportive if she wishes to achieve a good career and financial independence.',
      },
      {
        number: '04 / 04',
        title: 'Growing Happy Together',
        note: 'Someone who wants to grow together and build a warm, happy life side by side.',
      },
    ] satisfies ValuePillar[],
    description:
      'Looking for a smart, well-educated, and kind-hearted life partner who values family, understands relationships, and believes in building a happy life together. If she wishes to pursue her own goals—such as building a good career and achieving financial independence—I will gladly support her so we can grow together with mutual respect.',
  },

  contact: {
    eyebrow: 'Shall we start a conversation?',
    heading: "Let's Connect",
    editorialTitle: "Let's talk.",
    subtitle:
      'For further communication, please feel free to connect directly with me or my family.',
    familyContactNumber: '+91 70410 09861',
    whatsappNumber: '+91 70410 09861',
    email: 'karanbhuva9861@gmail.com',
  },

  backgroundMusic: {
    enabled: true,
    title: 'Tenu Leke Main Jaawanga',
    youtubeVideoId: 'Cu3QpWEfqgg',
    /** Optional local MP3 (e.g. '/audio/tenu-leke.mp3') — overrides YouTube when set */
    localAudioSrc: '',
    volume: 45,
  },

  footer: {
    location: 'Rajkot, Gujarat',
    message: 'Made with care and a hope for a beautiful journey ahead.',
    copyrightYear: 2026,
  },
} as const;
