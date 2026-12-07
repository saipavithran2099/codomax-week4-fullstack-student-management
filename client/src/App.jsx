import React, { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import StatsGrid from "./components/StatsGrid";
import StudentForm from "./components/StudentForm";
import SearchFilterBar from "./components/SearchFilterBar";
import StudentList from "./components/StudentList";
import StudentDetailModal from "./components/StudentDetailModal";
import ConfirmModal from "./components/ConfirmModal";
import { studentApi } from "./services/studentApi";

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [apiStatus, setApiStatus] = useState({
    healthy: false,
    label: "Checking API...",
  });
  const [connectionError, setConnectionError] = useState("");
  const [formServerError, setFormServerError] = useState("");

  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");
  const [toast, setToast] = useState(null);

  const showToast = (message, tone = "success") => {
    setToast({ message, tone });
    window.setTimeout(() => setToast(null), 3400);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setConnectionError("");
    try {
      const [health, listRes] = await Promise.all([
        studentApi.checkHealth().catch((err) => ({ success: false, error: err.message })),
        studentApi.getStudents({
          search: searchQuery,
          department: departmentFilter,
          sort: sortBy,
        }),
      ]);

      if (health?.success) {
        setApiStatus({
          healthy: true,
          label: `API & DB: ${health.database}`,
        });
      } else {
        setApiStatus({ healthy: false, label: "DB Disconnected" });
      }

      setStudents(listRes.data || []);
    } catch (error) {
      setApiStatus({ healthy: false, label: "Backend Offline" });
      setConnectionError(
        error.message ||
          "Could not reach Express backend. Ensure server and MySQL are running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  }, [searchQuery, departmentFilter, sortBy]);

  useEffect(() => {
    if (!searchQuery) {
      loadData();
      return;
    }
    const timer = window.setTimeout(() => {
      loadData();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [loadData, searchQuery]);

  const handleSaveStudent = async (payload) => {
    setIsSubmitting(true);
    setFormServerError("");
    try {
      if (editingStudent) {
        await studentApi.updateStudent(editingStudent.id, payload);
        setEditingStudent(null);
        showToast(`Updated ${payload.fullName} in database.`);
      } else {
        await studentApi.createStudent(payload);
        showToast(`Registered ${payload.fullName} in database.`);
      }
      await loadData();
      return true;
    } catch (error) {
      const detail = error.errors?.length ? error.errors.join(" ") : error.message;
      setFormServerError(detail);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async (id) => {
    setIsDeleting(true);
    try {
      const target = students.find((s) => s.id === id);
      await studentApi.deleteStudent(id);
      if (editingStudent?.id === id) setEditingStudent(null);
      setDeletingStudent(null);
      showToast(`Deleted ${target ? target.fullName : "student"} from database.`, "info");
      await loadData();
    } catch (error) {
      showToast(error.message || "Failed to delete student.", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExportCsv = () => {
    if (students.length === 0) {
      showToast("No student records available to export.", "info");
      return;
    }
    const headers = ["Roll Number", "Full Name", "Email", "Phone", "Department", "Semester", "CGPA", "Status"];
    const rows = students.map((s) =>
      [s.rollNumber, s.fullName, s.email, s.phone, s.department, s.semester, s.cgpa, s.status]
        .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "students_export.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast("Exported current student records to CSV.", "info");
  };

  return (
    <div className="app-shell">
      <Navbar
        totalStudents={students.length}
        apiStatus={apiStatus}
        onRefresh={loadData}
        onExportCsv={handleExportCsv}
      />

      <main className="container main-content">
        {toast && (
          <div className={`toast toast-${toast.tone}`} role="status">
            {toast.message}
          </div>
        )}

        {connectionError && (
          <div className="error-banner" role="alert">
            <div>
              <strong>Backend / Database Connection Issue:</strong> {connectionError}
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={loadData}>
              Retry Connection
            </button>
          </div>
        )}

        <StatsGrid students={students} />

        <div className="workspace-grid">
          <StudentForm
            editingStudent={editingStudent}
            onSaveStudent={handleSaveStudent}
            onCancelEdit={() => {
              setEditingStudent(null);
              setFormServerError("");
            }}
            isSubmitting={isSubmitting}
            serverError={formServerError}
          />

          <section className="card directory-card" aria-label="Student directory">
            <div className="card-header">
              <div>
                <span className="eyebrow">Live MySQL Directory</span>
                <h2>Student Records</h2>
              </div>
            </div>

            <SearchFilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              departmentFilter={departmentFilter}
              onDepartmentChange={setDepartmentFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
              resultCount={students.length}
            />

            <StudentList
              students={students}
              editingId={editingStudent?.id ?? null}
              loading={loading}
              onView={setViewingStudent}
              onEdit={(student) => {
                setEditingStudent(student);
                setFormServerError("");
              }}
              onDelete={setDeletingStudent}
            />
          </section>
        </div>
      </main>

      <StudentDetailModal
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={(student) => {
          setEditingStudent(student);
          setFormServerError("");
        }}
      />

      <ConfirmModal
        student={deletingStudent}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingStudent(null)}
      />
    </div>
  );
}
