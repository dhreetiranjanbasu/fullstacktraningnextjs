import Link from "next/link";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

interface StudentProfileProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function StudentProfilePage({
  params,
}: StudentProfileProps) {

  // STEP 1: Get ID from URL
  const { id } = await params;

  const studentId = Number(id);

  // STEP 2: Validate ID
  if (!Number.isSafeInteger(studentId) || studentId < 1) {
    notFound();
  }

  // STEP 3: Find student in PostgreSQL
  const student = await prisma.student.findUnique({
    where: {
      id: studentId,
    },
  });

  // STEP 4: Handle missing student
  if (!student) {
    notFound();
  }

  // STEP 5: Display student profile
  return (
    <main>

      <Link href="/dashboard/students">
        ← Back to Student Directory
      </Link>

      <hr />

      <h1>Student Profile</h1>

      <h2>{student.name}</h2>

      {/* Edit Button */}
      <Link href={`/dashboard/students/${student.id}/edit`}>
        Edit Student Information
      </Link>

      <hr />

      <h3>Personal Information</h3>

      <p>Student ID: {student.id}</p>

      <p>Name: {student.name}</p>

      <p>Age: {student.age}</p>

      <p>Email: {student.email}</p>

      <h3>Academic Information</h3>

      <p>Course: {student.course}</p>

      <p>
        Completed Projects: {student.completedProjects}
      </p>

      <p>Enrollment Status: {student.status}</p>

      <h3>Record Information</h3>

      <p>
        Enrollment Date:{" "}
        {student.enrollmentDate.toLocaleDateString("en-GB")}
      </p>

      <p>
        Created At:{" "}
        {student.createdAt.toLocaleDateString("en-GB")}
      </p>

      <p>
        Last Updated:{" "}
        {student.updatedAt.toLocaleDateString("en-GB")}
      </p>

    </main>
  );
}
