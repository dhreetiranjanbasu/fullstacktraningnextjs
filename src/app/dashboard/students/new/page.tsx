import Link from "next/link";
import StudentForm from "./student-form";

export default function NewStudentPage() {
  return (
    <main>
      <Link href="/dashboard/database-test">
        ← Back to Student Database
      </Link>

      <h1>Student Registration</h1>

      <p>
        Register a new student in the PostgreSQL database.
      </p>

      <StudentForm />
    </main>
  );
}
