import { memo } from "react";
import withHoverEffect from "../hoc/withHoverEffect";
import "../styles/CourseCard.css";

function CourseCard({ course }) {
  return (
    <div className="course-card">
      <h3>{course.title}</h3>

      <span>
        {course.category}
      </span>

      <p>
        {course.description}
      </p>
    </div>
  );
}

export default withHoverEffect(
  memo(CourseCard)
);