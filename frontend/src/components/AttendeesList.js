import React from "react";

const AttendeesList = ({ attendees }) => {
  return (
    <div>
      <h3>Attendees</h3>
      <ul>
        {attendees.map((user) => (
          <li key={user.id}>{user.username}</li>
        ))}
      </ul>
    </div>
  );
};

export default AttendeesList;
