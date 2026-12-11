"use client";

import { useActionState } from "react";
import {
  createStudent,
  type CreateStudentState,
} from "./actions";

const initialState: CreateStudentState = {
  status: "idle",
  message: "",
};

export default function StudentForm() {

  const [state, formAction, pending] =
    useActionState(createStudent, initialState);

  return (
    <form action={formAction}>

      <div>
        <label htmlFor="name">Student Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter student name"
          maxLength={100}
          required
        />
      </div>

      <div>
        <label htmlFor="age">Age</label>
        <input
          id="age"
          name="age"
          type="number"
          min="1"
          max="120"
          step="1"
          required
        />
      </div>

      <div>
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="student@example.com"
          required
        />
      </div>

      <div>
        <label htmlFor="course">Course</label>
        <input
          id="course"
          name="course"
          type="text"
          placeholder="Full-Stack Development"
          maxLength={120}
          required
        />
      </div>

      <div>
        <label htmlFor="status">Enrollment Status</label>

        <select
          id="status"
          name="status"
          defaultValue="active"
          required
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="graduated">Graduated</option>
        </select>
      </div>

      <br />

      <button type="submit" disabled={pending}>
        {pending ? "Registering..." : "Register Student"}
      </button>

      {state.message && (
        <p
          role={state.status === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {state.message}
        </p>
      )}

    </form>
  );
}
