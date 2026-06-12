import {
  createContext,
  useContext,
  useState,
} from "react";

const CourseContext = createContext();

export function CourseProvider({
  children,
}) {
  const [category, setCategory] =
    useState("All");

  return (
    <CourseContext.Provider
      value={{
        category,
        setCategory,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourse() {
  return useContext(CourseContext);
}