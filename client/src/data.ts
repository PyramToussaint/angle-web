export const lessons = [
  { level: 1, title: "Salitasyon", text: "Di bonjou ak orevwa.", example: "Good morning. How are you?" },
  { level: 1, title: "Prezante tèt ou", text: "Di non w ak kote w soti.", example: "My name is Marie. I am from Haiti." },
  { level: 2, title: "Lavi chak jou", text: "Pale de sa w fè souvan.", example: "I wake up at six." },
];
export const words = [
  { en: "water", ht: "dlo", ex: "I drink water." },
  { en: "house", ht: "kay", ex: "This is my house." },
  { en: "school", ht: "lekòl", ex: "She goes to school." },
  { en: "friend", ht: "zanmi", ex: "He is my friend." },
];
export type Question = { q: string; options: string[]; answer: number };
export const exercises: Question[] = [
  { q: "Kijan yo di “bonjou” nan maten?", options: ["Good night", "Good morning", "Goodbye"], answer: 1 },
  { q: "Ranpli: I ___ from Haiti.", options: ["am", "is", "are"], answer: 0 },
];
export const test: Question[] = [
  { q: "“Dlo” an angle se:", options: ["milk", "water", "bread"], answer: 1 },
  { q: "“Friend” vle di:", options: ["zanmi", "fanmi", "vwazen"], answer: 0 },
  { q: "Ranpli: She ___ to school.", options: ["go", "going", "goes"], answer: 2 },
];
