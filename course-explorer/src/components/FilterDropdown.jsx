import { useCourse } from "../context/CourseContext";
import "../styles/FilterDropdown.css";

function FilterDropdown() {
  const {
    category,
    setCategory,
  } = useCourse();

  return (
    <select
      value={category}
      onChange={(e) =>
        setCategory(e.target.value)
      }
    >
      <option>All</option>
      <option>Web</option>
      <option>AI</option>
      <option>Data Science</option>
    </select>
  );
}

export default FilterDropdown;