import { Video, Meal, LeaderboardEntry, CommunityPost, Counselor, Event, Resource } from './types';

export const INITIAL_VIDEOS: Video[] = [
  { id: 1, title: "10 Min Morning Yoga", duration: "10:00", thumb: "bg-orange-100", videoId: "4pKly2JojMw" },
  { id: 2, title: "HIIT Cardio Blast", duration: "15:00", thumb: "bg-red-100", videoId: "ml6cT4AZdqI" },
  { id: 3, title: "Deep Focus Meditation", duration: "05:00", thumb: "bg-emerald-100", videoId: "inpok4MKVLM" },
];

export const INITIAL_MEALS: Meal[] = [
  { id: 1, type: "Veg", title: "Quinoa Salad Bowl", cal: 350, tags: ["Budget", "Healthy"] },
  { id: 2, type: "Non-Veg", title: "Grilled Chicken Wrap", cal: 450, tags: ["Protein"] },
  { id: 3, type: "Boost", title: "Banana Oat Smoothie", cal: 200, tags: ["Energy"] },
];

export const INITIAL_RESOURCES: Resource[] = [
  { id: 1, title: "Healthy Eating Guide", type: "Guide", content: "1. Eat more vegetables.\n2. Drink 3L water daily.\n3. Avoid processed sugars.\n4. Include protein in every meal." },
  { id: 2, title: "Home Workout Plan", type: "Plan", content: "Monday: Chest & Triceps\nTuesday: Back & Biceps\nWednesday: Legs & Shoulders\nThursday: Rest\nFriday: Full Body\nSaturday: Cardio" }
];

export const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: "Alex Johnson", points: 2450 },
  { rank: 2, name: "Sarah Lee", points: 2310 },
  { rank: 3, name: "You", points: 2100 },
  { rank: 4, name: "Mike Chen", points: 1950 },
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  { id: 1, tag: "Exam Stress", text: "Finals are coming up and I'm freaking out. Any tips?", likes: 12, comments: 4 },
  { id: 2, tag: "Diet", text: "Found a great healthy option at the canteen today!", likes: 8, comments: 1 },
];

export const COUNSELORS: Counselor[] = [
  { id: 1, name: "Dr. Anjali Sharma", spec: "Anxiety & Stress", available: true },
  { id: 2, name: "Dr. Rajesh Gupta", spec: "Career Counseling", available: false },
  { id: 3, name: "Ms. Priya Patel", spec: "Relationship Therapy", available: true },
];

export const INITIAL_EVENTS: Event[] = [
  {
    id: 1,
    title: "Flu Shot Camp",
    category: "Health",
    startDate: "2023-11-20",
    endDate: "2023-11-22",
    time: "09:00 AM",
    location: "Campus Health Center",
    description: "Free flu shots available for all students. No appointment necessary."
  }
];