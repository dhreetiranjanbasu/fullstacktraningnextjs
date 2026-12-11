import { students } from "@/lib/students";
import StudentBrowser from "@/app/components/student-browser";

export default function StudentBrowserPage() {
  return (
    <main>
      <h1>Student Management</h1>

      <p>
        Student information is supplied by a Server Component.
      </p>

      <StudentBrowser students={students} />
    </main>
  );
}