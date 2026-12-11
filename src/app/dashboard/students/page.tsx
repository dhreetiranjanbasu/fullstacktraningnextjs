import Link from "next/link";
import { prisma } from "@/lib/prisma";
import DeleteStudentForm from "./[id]/delete-student-form";

export const dynamic = "force-dynamic";

interface StudentsPageProps {
  searchParams: Promise<{
    deleted?: string;
    deleteError?: string;
  }>;
}

export default async function StudentsPage({
  searchParams,
}: StudentsPageProps) {
  // Read deletion result from URL
  const { deleted, deleteError } = await searchParams;

  // Retrieve actual students from PostgreSQL
  const students = await prisma.student.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: {
      id: true,
      name: true,
      age: true,
      email: true,
      course: true,
      completedProjects: true,
      status: true,
    },
  });

  return (
    <main>
      <h1>Student Management System</h1>

      <p>Manage students registered in PostgreSQL.</p>

      <Link href="/dashboard/students/new">+ Register New Student</Link>

      <hr />

      {/* Success Message */}
      {deleted === "1" && (
        <p role="status">Student record deleted successfully!</p>
      )}

      {/* Error Messages */}
      {deleteError === "invalid" && <p role="alert">Invalid student ID.</p>}

      {deleteError === "not-found" && (
        <p role="alert">Student record was not found.</p>
      )}

      {deleteError === "related" && (
        <p role="alert">
          This student has related records. Resolve those records before
          deletion.
        </p>
      )}

      {deleteError === "failed" && (
        <p role="alert">Unable to delete student. Please try again.</p>
      )}

      <h2>Student Directory</h2>

      <p>Total Students: {students.length}</p>

      {students.length === 0 ? (
        <p>No students registered yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>

                <td>{student.name}</td>

                <td>{student.age}</td>

                <td>{student.course}</td>

                <td>{student.status}</td>

                <td>
                  <div
                    style={{
                      display: "flex",
                      gap: "12px",
                      alignItems: "center",
                    }}
                  >
                    <Link href={`/dashboard/students/${student.id}`}>
                      View Profile
                    </Link>

                    <Link href={`/dashboard/students/${student.id}/edit`}>
                      Edit
                    </Link>

                    <DeleteStudentForm
                      studentId={student.id}
                      studentName={student.name}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
