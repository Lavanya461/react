import React from "react";

function TeamMember({ member, toggleAvailability }) {
  return (
    <div className="card">
      <h2>{member.name}</h2>
      <p>{member.role}</p>

      {/* Conditional Rendering */}
      <p>
        Status:{" "}
        {member.available ? "✅ Available" : "❌ Not Available"}
      </p>

      {/* Event Handling with parameter */}
      <button onClick={() => toggleAvailability(member.id)}>
        Toggle Availability
      </button>
    </div>
  );
}

export default TeamMember;