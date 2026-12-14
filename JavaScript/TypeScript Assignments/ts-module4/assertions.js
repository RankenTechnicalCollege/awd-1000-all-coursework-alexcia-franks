"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function parseUser(json) {
    // The assertion tells TypeScript what shape we expect; it does not validate the JSON at runtime.
    return JSON.parse(json);
}
console.log(parseUser('{"id": 1, "name": "Ada"}'));
const roster = [
    { id: 1, name: "Ada" },
    { id: 2, name: "Grace" },
];
function getStudentName(id) {
    const student = roster.find((s) => s.id === id);
    // The ! asserts that find() succeeded; an unknown id would still cause a runtime error.
    return student.name;
}
console.log(`Student name: ${getStudentName(2)}`);
