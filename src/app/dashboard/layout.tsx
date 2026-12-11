
import type { ReactNode } from "react";
import Link from "next/link";
import styles from "./dashboard.module.css";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className={styles.layout}>

      <aside className={styles.sidebar}>
        <h2>Student Portal</h2>

        <nav>
          <Link href="/dashboard">
            Overview
          </Link>

          <Link href="/dashboard/students">
            Students
          </Link>

          <Link href="/dashboard/courses">
            Courses
          </Link>
        </nav>
      </aside>

      <section className={styles.mainContent}>
        {children}
      </section>

    </div>
  );
}
