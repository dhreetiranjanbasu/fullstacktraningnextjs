"use client";

import type { FormEvent } from "react";
import { useFormStatus } from "react-dom";

import { deleteStudent } from "./delete-actions";

interface DeleteStudentFormProps {
  studentId: number;
  studentName: string;
}

// Separate component for pending state
function DeleteSubmitButton() {

  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
    >
      {pending ? "Deleting..." : "Delete Student"}
    </button>
  );
}

export default function DeleteStudentForm({
  studentId,
  studentName,
}: DeleteStudentFormProps) {

  // Confirmation before submission
  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${studentName}? This action cannot be undone.`
    );

    if (!confirmed) {
      event.preventDefault();
    }
  }

  return (
    <form
      action={deleteStudent}
      onSubmit={handleSubmit}
    >

      <input
        type="hidden"
        name="id"
        value={studentId}
      />

      <DeleteSubmitButton />

    </form>
  );
}
