"use strict";
function gradePoints(grade) {
    switch (grade) {
        case "A":
            return 4;
        case "B":
            return 3;
        case "C":
            return 2;
        case "D":
            return 1;
        case "F":
            return 0;
    }
}
console.log(`Grade A points: ${gradePoints("A")}`);
function calculateScore(assignment) {
    switch (assignment.type) {
        case "multiple-choice":
            return Math.round((assignment.correctAnswers / assignment.totalQuestions) * 100);
        case "essay":
            return assignment.rubricScore * 10;
    }
}
const quiz = {
    type: "multiple-choice",
    totalQuestions: 20,
    correctAnswers: 17,
};
const essay = {
    type: "essay",
    wordCount: 850,
    rubricScore: 8,
};
console.log(`Multiple-choice score: ${calculateScore(quiz)}%`);
console.log(`Essay score: ${calculateScore(essay)}%`);
