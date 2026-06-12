import { useState } from "react";
import TeamMember from "./components/TeamMember";
import membersData from "./data/member";
import "./index.css";

function App() {
  const [members, setMembers] = useState(membersData);

  // Toggle availability
  const toggleAvailability = (id) => {
    const updatedMembers = members.map((member) =>
      member.id === id
        ? { ...member, available: !member.available }
        : member
    );

    setMembers(updatedMembers);
  };

  // Count available members
  const availableCount = members.filter(
    (member) => member.available
  ).length;

  return (
    <div className="container">
      <h1>👨‍💻 Team Member Cards</h1>

      {/* Conditional rendering with && */}
      <h2>
        {availableCount > 0 && (
          <>✅ Available: {availableCount} / {members.length}</>
        )}
      </h2>

      {/* Render list using map */}
      <div className="card-container">
        {members.map((member) => (
          <TeamMember
            key={member.id}
            member={member}
            toggleAvailability={toggleAvailability}
          />
        ))}
      </div>
    </div>
  );
}

export default App;