// All copy, figures and contact details for the NORTHSTAR EDUCATION concept site.
// Everything here is fictional and illustrative: edit it in this one file.
import {
  BookOpenCheck,
  ClipboardCheck,
  Compass,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  MessagesSquare,
  Mic,
  PenLine,
  Route,
  Target,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

import australia from "@/assets/destination-australia.webp";
import canada from "@/assets/destination-canada.webp";
import germany from "@/assets/destination-germany.webp";
import uk from "@/assets/destination-uk.webp";
import usa from "@/assets/destination-usa.webp";
import student1 from "@/assets/student-1.webp";
import student2 from "@/assets/student-2.webp";
import student3 from "@/assets/student-3.webp";

export const BRAND = {
  name: "NORTHSTAR EDUCATION",
  tagline: "Your Global Journey Starts Here.",
  description:
    "IELTS and PTE preparation, spoken English and study abroad counselling for students and young professionals in India.",
  credit: "Madaan Digital",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Study Abroad", href: "#study-abroad" },
  { label: "Student Success", href: "#success" },
  { label: "Contact", href: "#contact" },
] as const;

export const TRUST_POINTS = [
  "Expert Mentors",
  "Personalised Guidance",
  "Career-Focused Preparation",
] as const;

// Sample figures for the portfolio concept, not verified claims.
export const STATS = [
  { value: "5,000+", label: "Students Guided" },
  { value: "95%", label: "Student Satisfaction" },
  { value: "10+", label: "Years of Experience" },
  { value: "15+", label: "Study Destinations" },
] as const;

export const ABOUT_POINTS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: GraduationCap,
    title: "Experienced mentors",
    text: "Trainers who know the exam formats inside out and teach to your level.",
  },
  {
    icon: Target,
    title: "Personalised learning",
    text: "A study plan shaped around your target score, timeline and strengths.",
  },
  {
    icon: MessagesSquare,
    title: "Individual counselling",
    text: "One-to-one conversations about courses, countries and careers.",
  },
  {
    icon: FileCheck2,
    title: "Transparent guidance",
    text: "Clear, honest advice on options, costs and timelines at every step.",
  },
];

export const COURSES: { icon: LucideIcon; title: string; summary: string; text: string }[] = [
  {
    icon: BookOpenCheck,
    title: "IELTS Preparation",
    summary: "Academic and General Training preparation.",
    text: "Module-wise coaching for Listening, Reading, Writing and Speaking, with detailed feedback on every task.",
  },
  {
    icon: PenLine,
    title: "PTE Coaching",
    summary: "Structured preparation with practice and mock tests.",
    text: "Computer-based practice, scoring strategies and timed mock tests that mirror the real exam.",
  },
  {
    icon: Mic,
    title: "Spoken English",
    summary: "Improve fluency, confidence and communication.",
    text: "Small conversation groups, pronunciation work and real-life speaking practice for study and work.",
  },
  {
    icon: Compass,
    title: "Study Abroad Counselling",
    summary: "University selection and application guidance.",
    text: "Shortlisting, statements of purpose, applications and visa guidance, planned with you from start to finish.",
  },
];

export const DESTINATIONS = [
  {
    name: "United Kingdom",
    image: uk,
    text: "Historic universities, focused one-year master’s programmes and a deep academic tradition.",
  },
  {
    name: "Canada",
    image: canada,
    text: "Welcoming campuses and practical, career-oriented programmes.",
  },
  {
    name: "Australia",
    image: australia,
    text: "Research-led universities and a relaxed student lifestyle.",
  },
  {
    name: "United States",
    image: usa,
    text: "A vast choice of programmes and vibrant campus life.",
  },
  {
    name: "Germany",
    image: germany,
    text: "Renowned for engineering, research and English-taught courses.",
  },
] as const;

export const REASONS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Route,
    title: "Personalised Learning Plans",
    text: "Every student starts with a diagnostic and a plan built around their goal.",
  },
  {
    icon: UserCheck,
    title: "Experienced Trainers",
    text: "Patient, exam-savvy trainers who give specific, usable feedback.",
  },
  {
    icon: ClipboardCheck,
    title: "Regular Mock Tests",
    text: "Timed tests under exam conditions, reviewed with you one-to-one.",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Counselling",
    text: "A single counsellor who knows your story from first call to departure.",
  },
  {
    icon: FileCheck2,
    title: "Application Assistance",
    text: "Help with shortlists, documents, statements of purpose and deadlines.",
  },
  {
    icon: Users,
    title: "Student-Focused Approach",
    text: "Small batches and honest advice, always in the student’s interest.",
  },
];

// Fictional students and illustrative testimonials for the portfolio concept.
export const STORIES = [
  {
    name: "Ananya Rao",
    detail: "IELTS Preparation · United Kingdom",
    portrait: student1,
    quote:
      "The mock tests showed me exactly where I was losing marks. By the final month I walked into every practice session calm, prepared and genuinely confident in my writing.",
  },
  {
    name: "Karan Mehta",
    detail: "Study Abroad Counselling · Canada",
    portrait: student2,
    quote:
      "My counsellor helped me compare programmes honestly instead of pushing one option. I always knew what the next step was.",
  },
  {
    name: "Sneha Iyer",
    detail: "PTE Coaching · Australia",
    portrait: student3,
    quote:
      "Evening batches fitted around my job, and the speaking practice made the biggest difference to my confidence.",
  },
] as const;

// Placeholder contact details: replace with the institute's real information.
export const CONTACT = {
  phone: "+91 00000 00000",
  email: "hello@northstar-education.example",
  address: ["2nd Floor, Example Plaza", "Main Road, Sector 00", "Your City, India 000000"],
  hours: [
    { days: "Monday – Friday", time: "9:30 am – 7:00 pm" },
    { days: "Saturday", time: "10:00 am – 5:00 pm" },
    { days: "Sunday", time: "Closed" },
  ],
} as const;
