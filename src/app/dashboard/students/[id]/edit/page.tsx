import Link from "next/link";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";
import EditStudentForm from "./edit-student-form";

export const dynamic = "force-dynamic";

interface EditStudentPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditStudentPage({
  params,
}: EditStudentPageProps) {

  // STEP 1: Get ID from URL
  const { id } = await params;

  const studentId = Number(id);

  // STEP 2: Validate ID
  if (!Number.isSafeInteger(studentId) || studentId < 1) {
    notFound();
  }

  // STEP 3: Retrieve student from PostgreSQL
  const student = await prisma.student.findUnique({
    where: {
      id: studentId,
    },
  });

  // STEP 4: Handle missing student
  if (!student) {
    notFound();
  }

  // STEP 5: Display edit page
  return (
    <main>

      <Link href="/dashboard/students">
        ← Back to Student Directory
      </Link>

      <hr />

      <h1>Edit Student Information</h1>

      <p>
        Update the existing student information below.
      </p>

      <EditStudentForm
        student={{
          id: student.id,
          name: student.name,
          age: student.age,
          email: student.email,
          course: student.course,
          completedProjects: student.completedProjects,
          status: student.status,
        }}
      />

    </main>
  );
}
