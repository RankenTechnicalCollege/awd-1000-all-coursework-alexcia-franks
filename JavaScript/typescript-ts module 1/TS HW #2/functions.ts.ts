// Task 1 - Optional Parameters
function greetStudent(name: string, honorific?: string): string {
  return `Hello, ${honorific ?? "Student"} ${name}!`;
}

console.log(greetStudent("Smith", "Dr."));
console.log(greetStudent("Lee"));

// Task 2 - Rest Parameters
function totalCredits(...credits: number[]): number {
  return credits.reduce((sum, credit) => sum + credit, 0);
}

console.log(totalCredits(3, 4, 3, 2));

// Task 3 - Function Types
type ScoreFormatter = (score: number) => string;

function applyToScores(scores: number[], fn: ScoreFormatter): string[] {
  return scores.map((score) => fn(score));
}

function toLetterGrade(score: number): string {
  if (score >= 90) {
    return "A";
  }
  if (score >= 80) {
    return "B";
  }
  return "C";
}

console.log(applyToScores([95, 84, 71], toLetterGrade));
