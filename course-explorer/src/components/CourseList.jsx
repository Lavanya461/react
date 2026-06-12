import { useEffect, useMemo, useState } from "react";
import { useCourse } from "../context/CourseContext";
import RenderCourses from "./RenderCourses";
import CourseCard from "./CourseCard";

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { category } = useCourse();

  useEffect(() => {
    async function fetchCourses() {
      try {
        const response = await fetch("/courses.json");

        if (!response.ok) {
          throw new Error("Failed to load courses");
        }

        const data = await response.json();
        setCourses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCourses();
  }, []);

  const filteredCourses = useMemo(() => {
    if (category === "All") return courses;

    return courses.filter(
      (course) => course.category === category
    );
  }, [courses, category]);

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <RenderCourses
      courses={filteredCourses}
      render={(items) => (
        <div className="grid">
          {items.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </div>
      )}
    />
  );
}

export default CourseList;