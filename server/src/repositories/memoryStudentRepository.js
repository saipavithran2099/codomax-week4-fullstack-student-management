const SEED_STUDENTS = [
  {
    rollNumber: "CS2026001",
    fullName: "Saipavithran MD",
    email: "saipavithran.md@college.edu",
    phone: "9876543210",
    department: "Computer Science",
    semester: 6,
    cgpa: 8.95,
    status: "Active",
  },
  {
    rollNumber: "IT2026014",
    fullName: "Ananya Krishnan",
    email: "ananya.k@college.edu",
    phone: "9845012345",
    department: "Information Technology",
    semester: 4,
    cgpa: 9.2,
    status: "Active",
  },
  {
    rollNumber: "EC2025042",
    fullName: "Karthik Subramanian",
    email: "karthik.s@college.edu",
    phone: "9789023456",
    department: "Electronics & Communication",
    semester: 7,
    cgpa: 8.45,
    status: "Graduating",
  },
  {
    rollNumber: "CS2026029",
    fullName: "Divya Bharathi",
    email: "divya.b@college.edu",
    phone: "9940134567",
    department: "Computer Science",
    semester: 6,
    cgpa: 9.1,
    status: "Active",
  },
  {
    rollNumber: "ME2025018",
    fullName: "Rohan Verma",
    email: "rohan.v@college.edu",
    phone: "9655045678",
    department: "Mechanical Engineering",
    semester: 8,
    cgpa: 7.85,
    status: "On Leave",
  },
];

/**
 * In-memory repository implementing the exact same interface as MySQL repository.
 * Used for automated API tests and offline preview when STORAGE_MODE=memory.
 */
export function createMemoryStudentRepository(withSeed = true) {
  let nextId = 1;
  const rows = withSeed
    ? SEED_STUDENTS.map((s, idx) => ({
        id: nextId++,
        ...s,
        createdAt: new Date(Date.now() - idx * 60_000).toISOString(),
        updatedAt: new Date(Date.now() - idx * 60_000).toISOString(),
      }))
    : [];

  return {
    mode: "memory",

    async ping() {
      return true;
    },

    async findAll({ search = "", department = "", sort = "newest" } = {}) {
      const q = search.toLowerCase();
      const filtered = rows.filter((row) => {
        if (department && department !== "ALL" && row.department !== department) {
          return false;
        }
        if (!q) return true;
        return (
          row.rollNumber.toLowerCase().includes(q) ||
          row.fullName.toLowerCase().includes(q) ||
          row.email.toLowerCase().includes(q) ||
          row.department.toLowerCase().includes(q)
        );
      });

      return [...filtered].sort((a, b) => {
        if (sort === "name") return a.fullName.localeCompare(b.fullName);
        if (sort === "cgpa") return Number(b.cgpa) - Number(a.cgpa);
        if (sort === "roll") return a.rollNumber.localeCompare(b.rollNumber);
        return b.id - a.id;
      });
    },

    async findById(id) {
      return rows.find((r) => r.id === id) || null;
    },

    async create(student) {
      const duplicate = rows.some(
        (r) => r.rollNumber === student.rollNumber || r.email === student.email
      );
      if (duplicate) {
        const err = new Error("Duplicate entry");
        err.code = "ER_DUP_ENTRY";
        throw err;
      }
      const now = new Date().toISOString();
      const record = { id: nextId++, ...student, createdAt: now, updatedAt: now };
      rows.unshift(record);
      return record;
    },

    async update(id, student) {
      const index = rows.findIndex((r) => r.id === id);
      if (index === -1) return null;
      const duplicate = rows.some(
        (r) =>
          r.id !== id &&
          (r.rollNumber === student.rollNumber || r.email === student.email)
      );
      if (duplicate) {
        const err = new Error("Duplicate entry");
        err.code = "ER_DUP_ENTRY";
        throw err;
      }
      rows[index] = {
        ...rows[index],
        ...student,
        updatedAt: new Date().toISOString(),
      };
      return rows[index];
    },

    async delete(id) {
      const index = rows.findIndex((r) => r.id === id);
      if (index === -1) return false;
      rows.splice(index, 1);
      return true;
    },
  };
}
