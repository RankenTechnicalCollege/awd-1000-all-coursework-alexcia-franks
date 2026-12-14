// Task 1: Type annotations
let studentName: string = "Alex";
let studentAge: number = 19;
let isFullTime: boolean = true;
let courseGrades: number[] = [88, 92, 79, 95];
let studentCoordinates: [number, number] = [4, 7];

console.log("Name:", studentName);
console.log("Age:", studentAge);
console.log("Full time:", isFullTime);
console.log("Grades:", courseGrades);
console.log("Seat position:", studentCoordinates);

// Task 2: Averaging an array
function averageGrade(grades: number[]): number {
  let total = 0;
  for (const grade of grades) {
    total += grade;
  }
  return total / grades.length;
}

console.log("Average grade:", averageGrade(courseGrades));

// Task 3: Fix the bugs

// Fix 1: price starts as text and is later set to a number.
// Adding "string | number" lets it hold either type.
let price: string | number = "19.99";
price = 19.99;
console.log("Price:", price);

// Fix 2: n had no type, so TypeScript could not check it.
// Adding ": number" tells TypeScript n is a number.
function double(n: number): number {
  return n * 2;
}
console.log("Double of 5:", double(5));

// Fix 3: "30" is text, but this array only holds numbers.
// Changed "30" to the number 30.
let scores: number[] = [10, 20, 30];
console.log("Scores:", scores);

// Fix 4: the second item in the tuple must be a number, but "22" is text.
// Changed "22" to the number 22.
let userInfo: [string, number] = ["Sam", 22];
console.log("User info:", userInfo);

// Fix 5: null is not a string.
// Adding "| null" allows the variable to be empty.
let maybeName: string | null = null;
console.log("Maybe name:", maybeName);
