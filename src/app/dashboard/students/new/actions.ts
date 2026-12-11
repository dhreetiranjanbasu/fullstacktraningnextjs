"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export type CreateStudentState = {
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

export async function createStudent(
  _previousState: CreateStudentState,
  formData: FormData
): Promise<CreateStudentState> {

  // 1. Extract form information
  const name = String(formData.get("name") ?? "").trim();
  const age = Number(formData.get("age"));
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const course = String(formData.get("course") ?? "").trim();
  const status = String(formData.get("status") ?? "");

  // 2. Validate student name
  if (!name || name.length > 100) {
    return {
      status: "error",
      message: "Enter a valid student name.",
    };
  }

  // 3. Validate age
  if (!Number.isInteger(age) || age < 1 || age > 120) {
    return {
      status: "error",
      message: "Enter a valid age between 1 and 120.",
    };
  }

  // 4. Validate email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return {
      status: "error",
      message: "Enter a valid email address.",
    };
  }

  // 5. Validate course
  if (!course || course.length > 120) {
    return {
      status: "error",
      message: "Enter a valid course name.",
    };
  }

  // 6. Validate enrollment status
  if (!allowedStatuses.includes(status as StudentStatusInput)) {
    return {
      status: "error",
      message: "Select a valid enrollment status.",
    };
  }

  try {
    // 7. Check for duplicate email
    const existingStudent = await prisma.student.findUnique({
      where: { email },
    });

    if (existingStudent) {
      return {
        status: "error",
        message: "This email is already registered.",
      };
    }

    // 8. Insert student into PostgreSQL
    await prisma.student.create({
      data: {
        name,
        age,
        email,
        course,
        status: status as StudentStatusInput,
      },
    });

    // 9. Refresh relevant application data
    revalidatePath("/dashboard/database-test");
    revalidatePath("/dashboard/students");

    return {
      status: "success",
      message: `${name} registered successfully!`,
    };

  } catch (error) {
    console.error("Student registration failed:", error);

    return {
      status: "error",
      message: "Unable to register student. Please try again.",
    };
  }
}
