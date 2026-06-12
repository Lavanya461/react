import { useEffect, useState } from "react";

function CharacterStats({ text }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(text.length);
  }, [text]);

  return (
    <div className="stats">
      <h3>Character Count: {count}</h3>

      {count > 100 && (
        <p className="warning">
          ⚠ Character limit exceeded! Maximum recommended length is 100.
        </p>
      )}
    </div>
  );
}

export default CharacterStats;