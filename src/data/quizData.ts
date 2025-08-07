export interface Quiz {
  id: number;
  title: string;
  category: string;
  difficulty: string;
  questions: number;
  time: number;
  image: string;
  popular: boolean;
}

export const featuredQuizzes: Quiz[] = [
  {
    id: 1,
    title: "Culture Générale",
    category: "Divers",
    difficulty: "Facile",
    questions: 10,
    time: 5,
    image: "https://images.unsplash.com/photo-1600187143275-6672a6b14b81?auto=format&fit=crop&q=80&w=600",
    popular: true
  },
  {
    id: 2,
    title: "Sciences & Technologie",
    category: "Sciences",
    difficulty: "Moyen",
    questions: 15,
    time: 10,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600",
    popular: false
  },
  {
    id: 3,
    title: "Histoire de France",
    category: "Histoire",
    difficulty: "Difficile",
    questions: 20,
    time: 15,
    image: "https://images.unsplash.com/photo-1503320781479-5d6c36adad47?auto=format&fit=crop&q=80&w=600",
    popular: true
  },
  {
    id: 4,
    title: "Cinéma & Séries",
    category: "Divertissement",
    difficulty: "Moyen",
    questions: 12,
    time: 8,
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=600",
    popular: false
  }
];

export const categoryQuizzes: Quiz[] = [
  {
    id: 5,
    title: "Mathématiques",
    category: "Sciences",
    difficulty: "Difficile",
    questions: 15,
    time: 12,
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600",
    popular: false
  },
  {
    id: 6,
    title: "Géographie Mondiale",
    category: "Géographie",
    difficulty: "Moyen",
    questions: 18,
    time: 12,
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600",
    popular: false
  },
  {
    id: 7,
    title: "Art & Littérature",
    category: "Art",
    difficulty: "Moyen",
    questions: 10,
    time: 8,
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=600",
    popular: true
  },
  {
    id: 8,
    title: "Sport & Jeux Olympiques",
    category: "Sport",
    difficulty: "Facile",
    questions: 12,
    time: 6,
    image: "https://images.unsplash.com/photo-1529480707611-596056ac5699?auto=format&fit=crop&q=80&w=600",
    popular: false
  }
];

export interface QuestionItem {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export const sampleQuestions: QuestionItem[] = [
  {
    id: 1,
    text: "Quelle est la capitale de la France ?",
    options: ["Marseille", "Lyon", "Paris", "Bordeaux"],
    correctAnswer: 2
  },
  {
    id: 2,
    text: "Qui a peint La Joconde ?",
    options: ["Van Gogh", "Picasso", "Michel-Ange", "Léonard de Vinci"],
    correctAnswer: 3
  },
  {
    id: 3,
    text: "Quelle planète est connue comme la planète rouge ?",
    options: ["Mars", "Jupiter", "Vénus", "Saturne"],
    correctAnswer: 0
  }
];

export const categories = [
  { name: "Divers", count: 42, color: "bg-purple-500" },
  { name: "Sciences", count: 28, color: "bg-blue-500" },
  { name: "Histoire", count: 19, color: "bg-red-500" },
  { name: "Géographie", count: 15, color: "bg-green-500" },
  { name: "Art", count: 12, color: "bg-pink-500" },
  { name: "Sport", count: 23, color: "bg-yellow-500" },
  { name: "Divertissement", count: 31, color: "bg-indigo-500" },
];

export const achievements = [
  { 
    name: "Première victoire", 
    icon: "🏆", 
    description: "Obtenez votre premier score parfait", 
    unlocked: true 
  },
  { 
    name: "Expert en connaissances", 
    icon: "🧠", 
    description: "Complétez 10 quiz différents", 
    unlocked: true 
  },
  { 
    name: "Série gagnante", 
    icon: "🔥", 
    description: "Maintenez une série de 5 jours consécutifs", 
    unlocked: false 
  },
  { 
    name: "Explorateur curieux", 
    icon: "🔍", 
    description: "Participez à des quiz dans toutes les catégories", 
    unlocked: false 
  },
];

export const userStats = {
  score: 2450,
  streak: 3,
  rank: 42,
  totalQuizzes: 18,
  level: 8,
  nextLevel: {
    current: 2450,
    required: 3000
  }
};
