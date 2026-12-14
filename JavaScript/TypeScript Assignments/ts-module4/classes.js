"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class GradeBook {
    studentName;
    scores;
    // Constructor shorthand declares and initializes both properties.
    constructor(studentName, scores = []) {
        this.studentName = studentName;
        this.scores = scores;
    }
    addScore(score) {
        if (score < 0 || score > 100) {
            throw new Error("A score must be between 0 and 100.");
        }
        this.scores.push(score);
    }
    getAverage() {
        if (this.scores.length === 0) {
            return 0;
        }
        const sum = this.scores.reduce((total, score) => total + score, 0);
        return sum / this.scores.length;
    }
    getLetterGrade() {
        const average = this.getAverage();
        if (average >= 90)
            return "A";
        if (average >= 80)
            return "B";
        if (average >= 70)
            return "C";
        if (average >= 60)
            return "D";
        return "F";
    }
}
const myGradeBook = new GradeBook("Ada Lovelace");
myGradeBook.addScore(95);
myGradeBook.addScore(88);
myGradeBook.addScore(92);
console.log(`Average for ${myGradeBook.studentName}: ${myGradeBook.getAverage()}`);
console.log(`Letter grade: ${myGradeBook.getLetterGrade()}`);
// console.log(myGradeBook.scores); // This would not compile because scores is private.
