
"use client";

import { useActionState } from "react";
import Link from "next/link";

import {
  updateStudent,
  type UpdateStudentState,
} from "./actions";

type StudentFormData = {
  id: number;
  name: string;
  age: number;
  email: string;
  course: string;
  completedProjects: number;
  status: "active" | "inactive" | "graduated";
};

interface EditStudentFormProps {
  student: StudentFormData;
}

const initialState: UpdateStudentState = {
  status: "idle",
  message: "",
};

export default function EditStudentForm({
  student,
}: EditStudentFormProps) {

  const [state, formAction, pending] =
    useActionState(updateStudent, initialState);

  return (
    <form action={formAction}>

      {/* Student ID */}
      <input
        type="hidden"
        name="id"
        value={student.id}
      />

      {/* Student Name */}
      <div>
        <label htmlFor="name">Student Name</label>

        <input
          id="name"
          name="name"
          type="text"
          defaultValue={student.name}
          maxLength={100}
          required
        />
      </div>

      <br />

      {/* Age */}
      <div>
        <label htmlFor="age">Age</label>

        <input
          id="age"
          name="age"
          type="number"
          min="1"
          max="120"
          step="1"
          defaultValue={student.age}
          required
        />
      </div>

      <br />

      {/* Email */}
      <div>
        <label htmlFor="email">Email Address</label>

        <input
          id="email"
          name="email"
          type="email"
          defaultValue={student.email}
          required
        />
      </div>

      <br />

      {/* Course */}
      <div>
        <label htmlFor="course">Course</label>

        <input
          id="course"
          name="course"
          type="text"
          defaultValue={student.course}
          maxLength={120}
          required
        />
      </div>

      <br />

      {/* Projects */}
      <div>
        <label htmlFor="completedProjects">
          Completed Projects
        </label>

        <input
          id="completedProjects"
          name="completedProjects"
          type="number"
          min="0"
          step="1"
          defaultValue={student.completedProjects}
          required
        />
      </div>

      <br />

      {/* Enrollment Status */}
      <div>
        <label htmlFor="status">Enrollment Status</label>

        <select
          id="status"
          name="status"
          defaultValue={student.status}
          required
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="graduated">Graduated</option>
        </select>
      </div>

      <br />

      {/* Submit */}
      <button type="submit" disabled={pending}>
        {pending ? "Updating..." : "Update Student"}
      </button>

      {/* Success and Error Messages */}
      {state.message && (
        <p
          role={state.status === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {state.message}
        </p>
      )}

      <br />

      {/* Cancel */}
      <Link href={`/dashboard/students/${student.id}`}>
        Cancel and Return to Profile
      </Link>

    </form>
  );
}
