import React from "react";

export default function StudentList({
  students,
  editingId,
  loading,
  onView,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="empty-state">
        <h3>Loading student records...</h3>
        <p>Fetching records from the Express + MySQL API.</p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <h3>No student records found</h3>
        <p>Register a new student using the form or adjust your search/department filters.</p>
      </div>
    );
  }

  const badgeClass = (status) =>
    `status-badge status-${String(status || "Active").toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <>
      <div className="table-scroll">
        <table className="student-table">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Student</th>
              <th>Department</th>
              <th>Sem</th>
              <th>CGPA</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className={editingId === student.id ? "row-editing" : ""}>
                <td>
                  <span className="roll-chip">{student.rollNumber}</span>
                </td>
                <td>
                  <div className="student-cell">
                    <strong>{student.fullName}</strong>
                    <span>{student.email}</span>
                  </div>
                </td>
                <td>{student.department}</td>
                <td>Sem {student.semester}</td>
                <td>{Number(student.cgpa).toFixed(2)}</td>
                <td>
                  <span className={badgeClass(student.status)}>{student.status}</span>
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="action-btn view"
                      onClick={() => onView(student)}
                    >
                      View
                    </button>
                    <button
                      type="button"
                      className="action-btn edit"
                      onClick={() => onEdit(student)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="action-btn delete"
                      onClick={() => onDelete(student)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mobile-cards">
        {students.map((student) => (
          <article
            key={student.id}
            className={`mobile-student-card ${editingId === student.id ? "row-editing" : ""}`}
          >
            <div className="mobile-card-top">
              <span className="roll-chip">{student.rollNumber}</span>
              <span className={badgeClass(student.status)}>{student.status}</span>
            </div>
            <h3>{student.fullName}</h3>
            <p className="mobile-meta">{student.email}</p>
            <p className="mobile-meta">
              {student.department} • Sem {student.semester} • CGPA {Number(student.cgpa).toFixed(2)}
            </p>
            <div className="row-actions">
              <button type="button" className="action-btn view" onClick={() => onView(student)}>
                View
              </button>
              <button type="button" className="action-btn edit" onClick={() => onEdit(student)}>
                Edit
              </button>
              <button type="button" className="action-btn delete" onClick={() => onDelete(student)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
