// Optional parameters use ? and may be omitted by the caller.
function greetStudent(name: string, honorific?: string): string {
  // If honorific is missing (undefined), use "Student" instead.
  const title = honorific ?? "Student";
  return `Hello, ${title} ${name}!`;
}

console.log(greetStudent("Avery", "Dr."));
console.log(greetStudent("Jordan"));

// The ... rest parameter collects all passed-in numbers into an array.
function totalCredits(...credits: number[]): number {
  return credits.reduce((total, credit) => total + credit, 0);
}

console.log(`Total credits: ${totalCredits(3, 4, 3, 2)}`);

// A type alias can describe the shape of a function.
type ScoreFormatter = (score: number) => string;

function applyToScores(scores: number[], fn: ScoreFormatter): string[] {
  return scores.map(fn);
}

const toLetterGrade: ScoreFormatter = (score) => {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  return "C";
};

const scores = [95, 84, 72];
console.log(`Letter grades: ${applyToScores(scores, toLetterGrade).join(", ")}`);
