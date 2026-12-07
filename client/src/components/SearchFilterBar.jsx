import React from "react";
import { DEPARTMENTS } from "../utils/validation";

export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  sortBy,
  onSortChange,
  resultCount,
}) {
  return (
    <div className="search-bar-card">
      <div className="search-input-wrap">
        <input
          type="search"
          aria-label="Search students"
          placeholder="Search database by name, roll number, email, or department..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-controls">
        <select
          aria-label="Filter by department"
          value={departmentFilter}
          onChange={(e) => onDepartmentChange(e.target.value)}
        >
          <option value="ALL">All Departments</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort students"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="newest">Sort: Newest First</option>
          <option value="name">Sort: Name (A–Z)</option>
          <option value="cgpa">Sort: Highest CGPA</option>
          <option value="roll">Sort: Roll Number</option>
        </select>

        <span className="result-count">
          Showing <strong>{resultCount}</strong> {resultCount === 1 ? "record" : "records"}
        </span>
      </div>
    </div>
  );
}
