import { useState } from "react";

function CrudUser() {
  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  
  function handleSubmit() {
    if (name.trim() === "") return;

    if (editIndex === null) {
      // ADD user
      setUsers([...users, name]);
    } else {
      // UPDATE user
      const updated = [...users];
      updated[editIndex] = name;
      setUsers(updated);
      setEditIndex(null);
    }

    setName("");
  }

  // Delete user
  function deleteUser(index) {
    const filtered = users.filter((_, i) => i !== index);
    setUsers(filtered);
  }

  // Edit user
  function editUser(index) {
    setName(users[index]);
    setEditIndex(index);
  }

  return (
    <>
      <h1>Simple CRUD</h1>

      {/* Input */}
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleSubmit}>
        {editIndex === null ? "Add" : "Update"}
      </button>

      <hr />

      {/* User List */}
      <ul>
        {users.map((u, index) => (
          <li key={index}>
            {u}
            <button onClick={() => editUser(index)}>Edit</button>
            <button onClick={() => deleteUser(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default CrudUser;
