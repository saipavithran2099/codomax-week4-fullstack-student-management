const API_BASE = (import.meta.env.VITE_API_BASE_URL || "/api").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const err = new Error(payload?.message || `Request failed (${response.status})`);
    err.status = response.status;
    err.errors = payload?.errors || [];
    throw err;
  }

  return payload;
}

export const studentApi = {
  checkHealth() {
    return request("/health");
  },

  getStudents({ search = "", department = "ALL", sort = "newest" } = {}) {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (department && department !== "ALL") params.set("department", department);
    if (sort) params.set("sort", sort);
    const qs = params.toString();
    return request(`/students${qs ? `?${qs}` : ""}`);
  },

  createStudent(student) {
    return request("/students", {
      method: "POST",
      body: JSON.stringify(student),
    });
  },

  updateStudent(id, student) {
    return request(`/students/${id}`, {
      method: "PUT",
      body: JSON.stringify(student),
    });
  },

  deleteStudent(id) {
    return request(`/students/${id}`, {
      method: "DELETE",
    });
  },
};
