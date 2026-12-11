import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Welcome to Next.js!</h1>

      <p>My name is Ranjan.</p>

      <p>I am learning Full-Stack Development.</p>

      <h2>Explore My Application</h2>

      <ul>
        <li>
          <Link href="/about">About Me</Link>
        </li>

        <li>
          <Link href="/dashboard">Student Dashboard</Link>
        </li>

        <li>
          <Link href="/dashboard/students">Students</Link>
        </li>

        <li>
          <Link href="/dashboard/courses">Courses</Link>
        </li>
      </ul>
    </main>
  );
}