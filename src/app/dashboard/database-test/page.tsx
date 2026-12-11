import { prisma } from "@/lib/prisma";

// Always execute this database query at request time
export const dynamic = "force-dynamic";

export default async function DatabaseTestPage() {

  // Retrieve student records from PostgreSQL
  const students = await prisma.student.findMany({
    orderBy: {
      id: "asc",
    },
  });

  return (
    <main>
      <h1>Neon Database Connection Test</h1>

      <p>
        Successfully connected to PostgreSQL!
      </p>

      <h2>Student Records</h2>

      <p>
        Total Students: {students.length}
      </p>

      {students.length === 0 ? (
        <p>No student records found yet.</p>
      ) : (
        students.map((student) => (
          <article key={student.id}>
            <h3>{student.name}</h3>

            <p>Student ID: {student.id}</p>

            <p>Age: {student.age}</p>

            <p>Email: {student.email}</p>

            <p>Course: {student.course}</p>

            <p>
              Projects: {student.completedProjects}
            </p>

            <p>Status: {student.status}</p>

            <hr />
          </article>
        ))
      )}
    </main>
  );
}
