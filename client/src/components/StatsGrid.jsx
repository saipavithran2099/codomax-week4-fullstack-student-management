import React from "react";

export default function StatsGrid({ students }) {
  const total = students.length;
  const activeCount = students.filter((s) => s.status === "Active").length;
  const graduatingCount = students.filter((s) => s.status === "Graduating").length;
  const avgCgpa =
    total > 0
      ? (students.reduce((sum, s) => sum + Number(s.cgpa || 0), 0) / total).toFixed(2)
      : "0.00";

  return (
    <section className="stats-grid" aria-label="Student statistics">
      <article className="stat-card">
        <span className="stat-label">Total Students</span>
        <strong className="stat-value">{total}</strong>
      </article>
      <article className="stat-card tone-success">
        <span className="stat-label">Active Enrollment</span>
        <strong className="stat-value">{activeCount}</strong>
      </article>
      <article className="stat-card tone-cyan">
        <span className="stat-label">Average CGPA</span>
        <strong className="stat-value">{avgCgpa}</strong>
      </article>
      <article className="stat-card tone-amber">
        <span className="stat-label">Graduating Batch</span>
        <strong className="stat-value">{graduatingCount}</strong>
      </article>
    </section>
  );
}
