export type Category = 'visual' | 'auditori' | 'kinestetik';
export const categories: Category[] = ['visual', 'auditori', 'kinestetik'];

export function isComplete(answers: (Category | null)[]): boolean {
  return answers.length === 8 && answers.every((answer) => answer !== null);
}

export function getWinners(answers: Category[]): Category[] {
  const scores = categories.map((category) => answers.filter((answer) => answer === category).length);
  const highest = Math.max(...scores);
  return categories.filter((_, index) => scores[index] === highest);
}

export function isValidDetails(name: string, email: string): boolean {
  return name.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
