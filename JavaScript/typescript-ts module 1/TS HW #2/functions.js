"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Task 1 - Optional Parameters
function greetStudent(name, honorific) {
    return `Hello, ${honorific ?? "Student"} ${name}!`;
}
console.log(greetStudent("Smith", "Dr."));
console.log(greetStudent("Lee"));
// Task 2 - Rest Parameters
function totalCredits(...credits) {
    return credits.reduce((sum, credit) => sum + credit, 0);
}
console.log(totalCredits(3, 4, 3, 2));
function applyToScores(scores, fn) {
    return scores.map((score) => fn(score));
}
function toLetterGrade(score) {
    if (score >= 90) {
        return "A";
    }
    if (score >= 80) {
        return "B";
    }
    return "C";
}
console.log(applyToScores([95, 84, 71], toLetterGrade));
