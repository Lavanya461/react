import { lazy, Suspense } from "react";

import { CourseProvider } from "./context/CourseContext";

import FilterDropdown from "./components/FilterDropdown";
import Loading from "./components/Loading";

import "./styles/App.css";

// Lazy load CourseList properly
const CourseList = lazy(() =>
  import("./components/CourseList")
);

function App() {
  return (
    <CourseProvider>
      <div className="app">
        <h1>Course Explorer</h1>

        <FilterDropdown />

        <Suspense fallback={<Loading />}>
          <CourseList />
        </Suspense>
      </div>
    </CourseProvider>
  );
}

export default App;