import React from "react";
import "./UserCard.css";

function UserCard({ user, onRemoveUser }) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p> {user.email}</p>
      <p> {user.phone}</p>
      <button className="remove-btn" onClick={() => onRemoveUser(user.id)}>
        Remove
      </button>
    </div>
  );
}

export default UserCard;
