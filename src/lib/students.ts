
export type StudentStatus = "active" | "inactive" | "graduated";

export interface Student {
  id: number;
  name: string;
  age: number;
  email: string;
  course: string;
  completedProjects: number;
  status: StudentStatus;
}

// Sample student database

export const students: Student[] = [
  {
    id: 101,
    name: "Ranjan",
    age: 32,
    email: "ranjan@example.com",
    course: "Full-Stack Development",
    completedProjects: 3,
    status: "active",
  },
  {
    id: 102,
    name: "Rahim",
    age: 25,
    email: "rahim@example.com",
    course: "React Development",
    completedProjects: 2,
    status: "inactive",
  },
  {
    id: 103,
    name: "Karim",
    age: 28,
    email: "karim@example.com",
    course: "Next.js Development",
    completedProjects: 5,
    status: "active",
  },
  {
    id: 104,
    name: "Lata",
    age: 26,
    email: "lata@example.com",
    course: "TypeScript",
    completedProjects: 4,
    status: "graduated",
  },
];

// Find student by ID

export function getStudentById(
  id: string
): Student | undefined {
  return students.find(
    (student) => String(student.id) === id
  );
}
