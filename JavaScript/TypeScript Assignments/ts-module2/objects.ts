interface Course {
  id: number;
  title: string;
  readonly courseCode: string;
  credits?: number;
}

const course1: Course = {
  id: 101,
  title: "Introduction to Programming",
  courseCode: "CS-101",
};

// course1.courseCode = "CS-102"; // This would not compile because courseCode is readonly.

interface OnlineCourse extends Course {
  platformUrl: string;
}

const course2: OnlineCourse = {
  id: 202,
  title: "Web Development Basics",
  courseCode: "WEB-202",
  credits: 4,
  platformUrl: "https://learn.example.edu/web-202",
};

console.log(course1);
console.log(course2);
