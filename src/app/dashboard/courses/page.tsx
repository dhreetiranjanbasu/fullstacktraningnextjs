export default function CoursesPage() {
  const courses = [
    "HTML & CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
  ];

  return (
    <div>
      <h1>Available Courses</h1>

      <p>Explore your learning programs.</p>

      {courses.map((course, index) => (
        <p key={course}>
          {index + 1}. {course}
        </p>
      ))}
    </div>
  );
}