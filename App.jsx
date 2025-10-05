import React, { useState } from "react";
import Header from "./components/Header";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  const addUser = (userData) => {
    const newUser = { ...userData, id: Date.now() };
    setUsers([newUser, ...users]);
  };

  const removeUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="app">
      <Header />
      <div className="container">
        <UserForm onAddUser={addUser} />
        <UserList users={users} onRemoveUser={removeUser} />
      </div>
    </div>
  );
}

export default App;
