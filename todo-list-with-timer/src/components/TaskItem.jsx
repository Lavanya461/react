import { useEffect, useState } from "react";

function TaskItem({ task }) {
  const [seconds, setSeconds] = useState(
    Math.floor((Date.now() - task.createdAt) / 1000)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(
        Math.floor((Date.now() - task.createdAt) / 1000)
      );
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [task.createdAt]);

  const formatTime = () => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hrs}h ${mins}m ${secs}s`;
  };

  return (
    <div className="task-item">
      <h3>{task.text}</h3>

      <p>
        ⏱ Time Elapsed: <strong>{formatTime()}</strong>
      </p>
    </div>
  );
}

export default TaskItem;