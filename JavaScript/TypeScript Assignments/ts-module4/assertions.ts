interface ParsedUser {
  id: number;
  name: string;
}

function parseUser(json: string): ParsedUser {
  // The assertion tells TypeScript what shape we expect; it does not validate the JSON at runtime.
  return JSON.parse(json) as ParsedUser;
}

console.log(parseUser('{"id": 1, "name": "Ada"}'));

type Student = {
  id: number;
  name: string;
};

const roster: Student[] = [
  { id: 1, name: "Ada" },
  { id: 2, name: "Grace" },
];

function getStudentName(id: number): string {
  const student = roster.find((s) => s.id === id);
  // The ! asserts that find() succeeded; an unknown id would still cause a runtime error.
  return student!.name;
}

console.log(`Student name: ${getStudentName(2)}`);
