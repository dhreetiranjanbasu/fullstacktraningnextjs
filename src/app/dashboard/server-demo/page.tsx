import Counter from "@/app/components/counter";

export default function ServerDemoPage() {
  const student = {
    name: "Ranjan",
    course: "Full-Stack Development",
    lesson: 7,
  };

  return (
    <main>
      <h1>Server and Client Components</h1>

      <section>
        <h2>Server Component Section</h2>

        <p>Name: {student.name}</p>

        <p>Course: {student.course}</p>

        <p>Current Lesson: {student.lesson}</p>
      </section>

      <hr />

      <Counter />
    </main>
  );
}