import React, { useEffect, useState } from "react";

export default function HomePage() {
  const [instructors, setInstructors] = useState([]);
  const [courses, setCourses] = useState([]);

  // Fetch Instructors
  useEffect(() => {
    async function fetchInstructors() {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/instructors/");
        const data = await res.json();
        setInstructors(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        console.error("Error fetching instructors:", err);
      }
    }
    fetchInstructors();
  }, []);

  // Fetch Courses
  useEffect(() => {
    async function fetchCourses() {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/courses/");
        const data = await res.json();
        setCourses(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        console.error("Error fetching courses:", err);
      }
    }
    fetchCourses();
  }, []);

  // Optional: Add Instructor from frontend
  async function addInstructor() {
    const name = prompt("Instructor name:");
    const email = prompt("Instructor email:");
    if (!name || !email) return alert("Name and email required");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/instructors/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      if (res.status === 201) {
        setInstructors((prev) => [...prev, data]);
        alert("Instructor added successfully!");
      } else {
        console.error("Error adding instructor:", data);
        alert("Failed to add instructor");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding instructor");
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-10">
        📚 Online Course Tracker
      </h1>

      <button
        onClick={addInstructor}
        className="mb-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        ➕ Add Instructor
      </button>

      {/* Instructors */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">👩‍🏫 Instructors</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {instructors.map((inst) => (
            <li
              key={inst.id}
              className="p-4 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
            >
              <p className="font-bold">{inst.name}</p>
              <p className="text-gray-600">{inst.email}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Courses */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">📖 Courses</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courses.map((course) => (
            <li
              key={course.id}
              className="p-4 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
            >
              <p className="font-bold text-lg">{course.title}</p>
              <p className="text-gray-600">{course.description}</p>
              <p className="text-sm text-gray-500 mt-2">
                Lessons: {course.total_lessons} | Instructor ID: {course.instructor}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
