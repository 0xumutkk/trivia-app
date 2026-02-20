export type TriviaQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  category: string;
  points: number;
  bonusPoints?: number;
  timeLimit: number;
};

export type TriviaCategory =
  | "all"
  | "teknoloji"
  | "bilim"
  | "coğrafya"
  | "spor";

const CATEGORY_LABELS: Record<TriviaCategory, string> = {
  all: "Tüm Kategoriler",
  teknoloji: "Teknoloji",
  bilim: "Bilim",
  coğrafya: "Coğrafya",
  spor: "Spor",
};

export const MOCK_QUESTIONS: TriviaQuestion[] = [
  {
    id: "1",
    question: "Aptos blokzinciri hangi programlama dilini kullanır?",
    options: ["Solidity", "Move", "Rust", "Vyper"],
    correctIndex: 1,
    category: "teknoloji",
    points: 10,
    bonusPoints: 15,
    timeLimit: 15,
  },
  {
    id: "2",
    question: "Aptos Keyless ne sağlar?",
    options: [
      "Geleneksel cüzdan bağlantısı",
      "Sosyal medya ile 1-tıkla giriş",
      "Hardware wallet desteği",
      "Multi-sig imza",
    ],
    correctIndex: 1,
    category: "teknoloji",
    points: 10,
    bonusPoints: 15,
    timeLimit: 15,
  },
  {
    id: "3",
    question: "Eksik olan vücut uzuvlarının yerine geçecek şekilde yapılmış aygıtların genel adı nedir?",
    options: ["Protez", "Dolgu", "Stent", "Dren"],
    correctIndex: 0,
    category: "bilim",
    points: 10,
    bonusPoints: 15,
    timeLimit: 15,
  },
  {
    id: "4",
    question: "Türkiye'nin başkenti neresidir?",
    options: ["İstanbul", "Ankara", "İzmir", "Bursa"],
    correctIndex: 1,
    category: "coğrafya",
    points: 10,
    bonusPoints: 15,
    timeLimit: 15,
  },
  {
    id: "5",
    question: "Futbolda bir maçta kaç oyuncu sahada olur?",
    options: ["9", "10", "11", "12"],
    correctIndex: 2,
    category: "spor",
    points: 10,
    bonusPoints: 15,
    timeLimit: 15,
  },
  {
    id: "6",
    question: "Güneş sisteminde kaç gezegen vardır?",
    options: ["7", "8", "9", "10"],
    correctIndex: 1,
    category: "bilim",
    points: 10,
    bonusPoints: 15,
    timeLimit: 15,
  },
  {
    id: "7",
    question: "İlk bilgisayar programcısı olarak kabul edilen kişi kimdir?",
    options: ["Alan Turing", "Ada Lovelace", "Charles Babbage", "Grace Hopper"],
    correctIndex: 1,
    category: "teknoloji",
    points: 10,
    bonusPoints: 15,
    timeLimit: 15,
  },
];

export const TOTAL_QUESTIONS = MOCK_QUESTIONS.length;

export const TRIVIA_CATEGORIES = (
  Object.keys(CATEGORY_LABELS) as TriviaCategory[]
).map((id) => ({
  id,
  label: CATEGORY_LABELS[id],
}));

export function isValidTriviaCategory(
  category: string | undefined
): category is TriviaCategory {
  return !!category && category in CATEGORY_LABELS;
}

export function getQuestionsByCategory(
  category: string | undefined
): TriviaQuestion[] {
  if (!category || category === "all") {
    return MOCK_QUESTIONS;
  }
  return MOCK_QUESTIONS.filter((question) => question.category === category);
}

export function getCategoryLabel(category: string | undefined): string {
  if (!category || !isValidTriviaCategory(category)) {
    return CATEGORY_LABELS.all;
  }
  return CATEGORY_LABELS[category];
}
