"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Check Prisma error codes safely
function hasPrismaCode(
  error: unknown,
  code: string
): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === code
  );
}

export async function deleteStudent(
  formData: FormData
): Promise<void> {

  // STEP 1: Get student ID
  const rawId = formData.get("id");

  // STEP 2: Validate ID format
  if (
    typeof rawId !== "string" ||
    !/^[1-9]\d*$/.test(rawId)
  ) {
    redirect("/dashboard/students?deleteError=invalid");
  }

  const studentId = Number(rawId);

  if (!Number.isSafeInteger(studentId)) {
    redirect("/dashboard/students?deleteError=invalid");
  }

  try {

    // STEP 3: Delete one student from PostgreSQL
    await prisma.student.delete({
      where: {
        id: studentId,
      },
    });

  } catch (error) {

    // STEP 4: Handle missing student
    if (hasPrismaCode(error, "P2025")) {
      redirect("/dashboard/students?deleteError=not-found");
    }

    // STEP 5: Handle foreign key restrictions
    if (hasPrismaCode(error, "P2003")) {
      redirect("/dashboard/students?deleteError=related");
    }

    // STEP 6: Handle unexpected errors
    console.error("Student deletion failed:", error);

    redirect("/dashboard/students?deleteError=failed");
  }

  // STEP 7: Refresh application data
  revalidatePath("/dashboard/students");
  revalidatePath(`/dashboard/students/${studentId}`);
  revalidatePath("/dashboard/database-test");

  // STEP 8: Redirect to Student Directory
  redirect("/dashboard/students?deleted=1");
}
