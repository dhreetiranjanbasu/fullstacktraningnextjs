
import Link from "next/link";

export default function StudentNotFound() {
  return (
    <main>
      <h1>Student Not Found!</h1>

      <p>
        Sorry, the student you are looking for does not exist.
      </p>

      <Link href="/dashboard/students">
        Return to Student Directory
      </Link>
    </main>
  );
}
