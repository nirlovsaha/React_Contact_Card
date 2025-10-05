import React from "react";
import UserCard from "./UserCard";
import "./UserList.css";

function UserList({ users, onRemoveUser }) {
  return (
    <div className="user-list">
      {users.length === 0 ? (
        <p className="empty">No contacts yet. Add one above!</p>
      ) : (
        users.map((user) => (
          <UserCard key={user.id} user={user} onRemoveUser={onRemoveUser} />
        ))
      )}
    </div>
  );
}

export default UserList;
