import { PlaceHolderImages } from "@/lib/placeholder-images";

export type User = {
  id: string;
  name: string;
  email: string;
  avatarId: string;
  points: number;
  badges: Badge[];
  actions: Action[];
};

export type Challenge = {
  id: string;
  title: string;
  description: string;
  points: number;
  category: "Waste" | "Energy" | "Water" | "Food" | "Transport";
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  iconId: string;
};

export type Action = {
  id: string;
  challengeId: string;
  date: string;
  points: number;
};

export type LeaderboardEntry = {
  id: string;
  name: string;
  avatarId: string;
  points: number;
};

const findImage = (id: string) => PlaceHolderImages.find((img) => img.id === id)?.imageUrl || "";

export const badges: Badge[] = [
  {
    id: "b1",
    name: "Eco-Warrior",
    description: "Completed 20 challenges",
    iconId: "badge-eco-warrior",
  },
  {
    id: "b2",
    name: "Recycle Pro",
    description: "Recycled 50 items",
    iconId: "badge-recycle-pro",
  },
  {
    id: "b3",
    name: "Water Saver",
    description: "Saved 100 gallons of water",
    iconId: "badge-water-saver",
  },
  {
    id: "b4",
    name: "Commute Champ",
    description: "Used sustainable transport for a month",
    iconId: "badge-commute-champ",
  },
  {
    id: "b5",
    name: "Local Eater",
    description: "Ate locally sourced food for a week",
    iconId: "badge-local-eater",
  },
  {
    id: "b6",
    name: "Energy Expert",
    description: "Reduced energy consumption by 15%",
    iconId: "badge-energy-expert",
  },
];

export const actions: Action[] = [
  {
    id: "a1",
    challengeId: "c1",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    points: 10,
  },
  {
    id: "a2",
    challengeId: "c4",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    points: 20,
  },
  {
    id: "a3",
    challengeId: "c6",
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    points: 5,
  },
];

export const user: User = {
  id: "u1",
  name: "Sarah Green",
  email: "sarah.green@example.com",
  avatarId: "user-avatar-1",
  points: 1250,
  badges: [badges[0], badges[2], badges[4]],
  actions,
};

export const challenges: Challenge[] = [
  {
    id: "c1",
    title: "Skip Bottled Water",
    description: "Use a reusable water bottle for the entire day instead of buying bottled water.",
    points: 10,
    category: "Waste",
  },
  {
    id: "c2",
    title: "Eat a Local Fruit",
    description: "Choose a fruit that's grown locally for your snack today.",
    points: 5,
    category: "Food",
  },
  {
    id: "c3",
    title: "Unplug for an Hour",
    description: "Unplug non-essential electronics for one hour to save energy.",
    points: 15,
    category: "Energy",
  },
  {
    id: "c4",
    title: "Bike or Walk to a Destination",
    description: "Choose to bike or walk for a short trip instead of driving.",
    points: 20,
    category: "Transport",
  },
  {
    id: "c5",
    title: "Meatless Monday",
    description: "Go vegetarian for the day to reduce your carbon footprint.",
    points: 25,
    category: "Food",
  },
  {
    id: "c6",
    title: "5-Minute Shower",
    description: "Keep your shower under 5 minutes to conserve water.",
    points: 5,
    category: "Water",
  },
];

export const leaderboard: LeaderboardEntry[] = [
  { id: "u1", name: user.name, avatarId: user.avatarId, points: user.points },
  { id: "u2", name: "Alex Cycle", avatarId: "user-avatar-2", points: 1180 },
  { id: "u3", name: "Mike Plant", avatarId: "user-avatar-3", points: 1050 },
  { id: "u4", name: "Emily River", avatarId: "user-avatar-4", points: 950 },
  { id: "u5", name: "David Stone", avatarId: "user-avatar-2", points: 820 },
];
