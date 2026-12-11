
"use client";

import { useState } from "react";
import type { Student, StudentStatus } from "@/lib/students";

interface StudentBrowserProps {
  students: Student[];
}

export default function StudentBrowser({
  students,
}: StudentBrowserProps) {
  const [search, setSearch] = useState("");

  const [status, setStatus] = useState<
    StudentStatus | "all"
  >("all");

  const filteredStudents = students.filter((student) => {
    const matchesName = student.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      status === "all" || student.status === status;

    return matchesName && matchesStatus;
  });

  return (
    <section>
      <h2>Interactive Student Directory</h2>

      <input
        type="search"
        value={search}
        onChange={(event) =>
          setSearch(event.currentTarget.value)
        }
        placeholder="Search student name..."
      />

      <select
        value={status}
        onChange={(event) =>
          setStatus(
            event.currentTarget.value as StudentStatus | "all"
          )
        }
      >
        <option value="all">All Students</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
        <option value="graduated">Graduated</option>
      </select>

      <p>
        Showing {filteredStudents.length} students
      </p>

      {filteredStudents.length === 0 ? (
        <p>No students found.</p>
      ) : (
        filteredStudents.map((student) => (
          <article key={student.id}>
            <h3>{student.name}</h3>

            <p>Course: {student.course}</p>

            <p>Status: {student.status}</p>

            <hr />
          </article>
        ))
      )}
    </section>
  );
}
