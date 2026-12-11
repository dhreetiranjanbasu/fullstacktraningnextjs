"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export type UpdateStudentState = {
  status: "idle" | "success" | "error";
  message: string;
};

const allowedStatuses = [
  "active",
  "inactive",
  "graduated",
] as const;

type StudentStatusInput =
  (typeof allowedStatuses)[number];

// Safely read text fields from FormData
function readText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

// Identify Prisma errors
function hasPrismaCode(error: unknown, code: string): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === code
  );
}

export async function updateStudent(
  _previousState: UpdateStudentState,
  formData: FormData
): Promise<UpdateStudentState> {

  // STEP 1: Extract form data
  const id = Number(readText(formData, "id"));
  const name = readText(formData, "name");
  const ageText = readText(formData, "age");
  const age = Number(ageText);

  const email = readText(formData, "email").toLowerCase();
  const course = readText(formData, "course");

  const projectsText = readText(formData, "completedProjects");
  const completedProjects = Number(projectsText);

  const status = readText(formData, "status");

  // STEP 2: Validate ID
  if (!Number.isSafeInteger(id) || id < 1) {
    return {
      status: "error",
      message: "Invalid student ID.",
    };
  }

  // STEP 3: Validate name
  if (!name || name.length > 100) {
    return {
      status: "error",
      message: "Enter a valid student name.",
    };
  }

  // STEP 4: Validate age
  if (
    !ageText ||
    !Number.isInteger(age) ||
    age < 1 ||
    age > 120
  ) {
    return {
      status: "error",
      message: "Enter a valid age between 1 and 120.",
    };
  }

  // STEP 5: Validate email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email) || email.length > 254) {
    return {
      status: "error",
      message: "Enter a valid email address.",
    };
  }

  // STEP 6: Validate course
  if (!course || course.length > 120) {
    return {
      status: "error",
      message: "Enter a valid course name.",
    };
  }

  // STEP 7: Validate projects
  if (
    projectsText === "" ||
    !Number.isInteger(completedProjects) ||
    completedProjects < 0
  ) {
    return {
      status: "error",
      message: "Enter a valid project count.",
    };
  }

  // STEP 8: Validate status
  if (!allowedStatuses.includes(status as StudentStatusInput)) {
    return {
      status: "error",
      message: "Select a valid enrollment status.",
    };
  }

  try {
    // STEP 9: Check whether student exists
    const existingStudent = await prisma.student.findUnique({
      where: { id },
    });

    if (!existingStudent) {
      return {
        status: "error",
        message: "Student record not found.",
      };
    }

    // STEP 10: Check duplicate email
    const emailOwner = await prisma.student.findUnique({
      where: { email },
    });

    if (emailOwner && emailOwner.id !== id) {
      return {
        status: "error",
        message: "This email belongs to another student.",
      };
    }

    // STEP 11: Update existing database record
    await prisma.student.update({
      where: { id },
      data: {
        name,
        age,
        email,
        course,
        completedProjects,
        status: status as StudentStatusInput,
      },
    });

    // STEP 12: Refresh relevant pages
    revalidatePath("/dashboard/students");
    revalidatePath(`/dashboard/students/${id}`);
    revalidatePath(`/dashboard/students/${id}/edit`);

    return {
      status: "success",
      message: `${name}'s information updated successfully!`,
    };

  } catch (error) {

    if (hasPrismaCode(error, "P2002")) {
      return {
        status: "error",
        message: "This email is already registered.",
      };
    }

    if (hasPrismaCode(error, "P2025")) {
      return {
        status: "error",
        message: "Student record no longer exists.",
      };
    }

    console.error("Student update failed:", error);

    return {
      status: "error",
      message: "Unable to update student information.",
    };
  }
}
