// Task 1 - Define an Interface
interface Course {
  id: number;
  title: string;
  readonly courseCode: string;
  credits?: number;
}

// Task 2 - Create an Object (credits left out on purpose)
const course1: Course = {
  id: 1,
  title: "Intro to TypeScript",
  courseCode: "TS101",
};

// course1.courseCode = "TS102"; // Would not compile: courseCode is readonly.

// Task 3 - Extend an Interface
interface OnlineCourse extends Course {
  platformUrl: string;
}

const course2: OnlineCourse = {
  id: 2,
  title: "Web Development with TypeScript",
  courseCode: "TS201",
  credits: 3,
  platformUrl: "https://example.com/ts201",
};

console.log(course1);
console.log(course2);
