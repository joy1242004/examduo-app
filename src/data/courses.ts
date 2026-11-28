import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export interface HeroFlashCard {
  id: string;
  badgeType: 'badge' | 'free';
  tagPrimary: string;
  tagSecondary?: string;
  title: string;
  price: string;
  subtitle: string;
  buttonText: string;
  image: any;
}

export interface Course {
  id: string;
  title: string;
  dateRange: string;
  price: number;
  originalPrice: number;
  discountPct: number;
}

export interface SelectionStudent {
  id: string;
  name: string;
  rank: string;
  exam: string;
  year: number;
  image?: any;
  initials?: string;
}

export const heroFlashCards: HeroFlashCard[] = [
  {
    id: 'hero-1',
    badgeType: 'badge',
    tagPrimary: 'TEST SERIES',
    tagSecondary: 'Target JEE Main 2027',
    title: 'UTS-I Ultimate\nTest Series',
    price: 'Starting at ₹999',
    subtitle: 'Starts Nov 1st 2026',
    buttonText: 'Enroll',
    image: require('../../assets/hero-avatar.png'),
  },
  {
    id: 'hero-2',
    badgeType: 'badge',
    tagPrimary: 'Course Offers',
    tagSecondary: 'Target JEE 2027',
    title: 'CHAMP-III 2026-27',
    price: 'Starting at ₹3999',
    subtitle: 'Starts Nov 1st 2026',
    buttonText: 'Enroll',
    image: require('../../assets/course-champ.png'),
  },
  {
    id: 'hero-3',
    badgeType: 'free',
    tagPrimary: 'FREE',
    tagSecondary: 'Full syllabus practice test',
    title: 'JEE Main Open Test',
    price: 'Attempt at ₹ 0',
    subtitle: 'Valid till Nov 15th',
    buttonText: 'Start',
    image: require('../../assets/hero-avatar.png'),
  },
];

export const categories = [
  'All',
  'JEE Main',
  'JEE Advanced',
  'NEET',
  'Target 2027',
  'CUET',
  'Target 2028',
];

export const courses: Course[] = [
  {
    id: 'champ-1',
    title: 'CHAMP-III 2026-27',
    dateRange: '28 Oct – 31 Dec 26',
    price: 2999,
    originalPrice: 4284,
    discountPct: 30,
  },
  {
    id: 'prakhar-1',
    title: 'Prakhar Integrated-1 2027-28',
    dateRange: '28 Oct – 31 Dec 26',
    price: 2999,
    originalPrice: 4284,
    discountPct: 30,
  },
  {
    id: 'champ-2',
    title: 'CHAMP-III 2026-27',
    dateRange: '28 Oct – 31 Dec 26',
    price: 2999,
    originalPrice: 4284,
    discountPct: 30,
  },
];

export const selectionYears = [2026, 2025, 2024, 2023, 2022, 2021];

export interface ExamSelectionsData {
  subLabel: string;
  yearCounts: Record<number, number>;
  toppers: Record<number, SelectionStudent[]>;
}

export const selectionsByExam: Record<'JEE Main' | 'JEE Advanced', ExamSelectionsData> = {
  'JEE Main': {
    subLabel: 'All ranks under AIR 25,000',
    yearCounts: {
      2026: 2004,
      2025: 1840,
      2024: 1650,
      2023: 1420,
      2022: 1210,
      2021: 980,
    },
    toppers: {
      2026: [
        {
          id: 'm1',
          name: 'Udyan Goyal',
          rank: 'AIR 42',
          exam: 'JEE Main 2026',
          year: 2026,
          image: require('../../assets/topper-udyan.png'),
        },
        {
          id: 'm2',
          name: 'Dhruvi Chhabra',
          rank: 'AIR 89',
          exam: 'JEE Main 2026',
          year: 2026,
          image: require('../../assets/topper-dhruvi.png'),
        },
        {
          id: 'm3',
          name: 'Keshav Bansal',
          rank: 'AIR 115',
          exam: 'JEE Main 2026',
          year: 2026,
          initials: 'KB',
        },
      ],
      2025: [
        {
          id: 'm4',
          name: 'Priya Sharma',
          rank: 'AIR 68',
          exam: 'JEE Main 2025',
          year: 2025,
          image: require('../../assets/topper-dhruvi.png'),
        },
        {
          id: 'm5',
          name: 'Aarav Patel',
          rank: 'AIR 130',
          exam: 'JEE Main 2025',
          year: 2025,
          image: require('../../assets/topper-udyan.png'),
        },
      ],
      2024: [
        {
          id: 'm6',
          name: 'Rohan Gupta',
          rank: 'AIR 54',
          exam: 'JEE Main 2024',
          year: 2024,
          initials: 'RG',
        },
      ],
      2023: [
        {
          id: 'm7',
          name: 'Tanvi Shah',
          rank: 'AIR 79',
          exam: 'JEE Main 2023',
          year: 2023,
          image: require('../../assets/topper-dhruvi.png'),
        },
      ],
      2022: [
        {
          id: 'm8',
          name: 'Aditya Verma',
          rank: 'AIR 104',
          exam: 'JEE Main 2022',
          year: 2022,
          image: require('../../assets/topper-udyan.png'),
        },
      ],
      2021: [
        {
          id: 'm9',
          name: 'Neha Kapoor',
          rank: 'AIR 88',
          exam: 'JEE Main 2021',
          year: 2021,
          initials: 'NK',
        },
      ],
    },
  },
  'JEE Advanced': {
    subLabel: 'All ranks under AIR 8,000',
    yearCounts: {
      2026: 189,
      2025: 165,
      2024: 142,
      2023: 124,
      2022: 108,
      2021: 85,
    },
    toppers: {
      2026: [
        {
          id: 'a1',
          name: 'Udyan Goyal',
          rank: 'AIR 66',
          exam: 'JEE Advanced 2026',
          year: 2026,
          image: require('../../assets/topper-udyan.png'),
        },
        {
          id: 'a2',
          name: 'Dhruvi Chhabra',
          rank: 'AIR 272',
          exam: 'JEE Advanced 2026',
          year: 2026,
          image: require('../../assets/topper-dhruvi.png'),
        },
        {
          id: 'a3',
          name: 'Keshav Bansal',
          rank: 'AIR 382',
          exam: 'JEE Advanced 2026',
          year: 2026,
          initials: 'KB',
        },
      ],
      2025: [
        {
          id: 'a4',
          name: 'Siddharth Roy',
          rank: 'AIR 124',
          exam: 'JEE Advanced 2025',
          year: 2025,
          image: require('../../assets/topper-udyan.png'),
        },
        {
          id: 'a5',
          name: 'Ananya Iyer',
          rank: 'AIR 340',
          exam: 'JEE Advanced 2025',
          year: 2025,
          image: require('../../assets/topper-dhruvi.png'),
        },
      ],
      2024: [
        {
          id: 'a6',
          name: 'Varun Joshi',
          rank: 'AIR 95',
          exam: 'JEE Advanced 2024',
          year: 2024,
          initials: 'VJ',
        },
      ],
      2023: [
        {
          id: 'a7',
          name: 'Karan Singhal',
          rank: 'AIR 210',
          exam: 'JEE Advanced 2023',
          year: 2023,
          image: require('../../assets/topper-udyan.png'),
        },
      ],
      2022: [
        {
          id: 'a8',
          name: 'Simran Kaur',
          rank: 'AIR 180',
          exam: 'JEE Advanced 2022',
          year: 2022,
          image: require('../../assets/topper-dhruvi.png'),
        },
      ],
      2021: [
        {
          id: 'a9',
          name: 'Manish Pandey',
          rank: 'AIR 145',
          exam: 'JEE Advanced 2021',
          year: 2021,
          initials: 'MP',
        },
      ],
    },
  },
};
