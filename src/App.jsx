import { useState, useEffect } from 'react'

import './App.css'
import axios from "axios";

function App(){
  const[user, setUser] = useState([]);
  const[newUser, setNewUser] = useState({ name: "", email: "" });
  const fetchUsers =  async() => {
    try{
    const response = await axios.get("https://jsonplaceholder.typicode.com/users");
  setUser(response.data);
  }catch(error) {
    console.error("Error fetching users:", error);
  }
};
const addUser = async () => {
  try {
    const response = await axios.post("https://jsonplaceholder.typicode.com/users", newUser);
    // Option A (optimistic): add returned user to local state
    setUser(prev => [...prev, response.data]);
    setNewUser({ name: "", email: "" });

    // Option B (refetch): instead of optimistic update you could do:
    // await fetchUsers();
    // This guarantees list is exactly what server has.
  } catch (error) {
    console.error("Error adding user:", error);
  }
};
const updateUser = (id) => {
      axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, {
        name: "Updated Name",
        email: "updated@example.com",
      })
        .then(response => {
          setUser(user.map(user => (user.id === id ? response.data : user)));
        })
        .catch(error => console.error("Error updating user:", error));
    };
    const deleteUser = (id) => {
          axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(() => {
              setUser(user.filter(user => user.id !== id));
            })
            .catch(error => console.error("Error deleting user:", error));
        };

useEffect(() => {
  fetchUsers();
}, []);

return (
  <div>
    <h1>Axios CRUD Example</h1>
    <div>
    <input
          placeholder="Name"
          value={newUser.name}
          onChange={e => setNewUser(prev => ({ ...prev, name: e.target.value }))}
        />
        <input
          placeholder="Email"
          value={newUser.email}
          onChange={e => setNewUser(prev => ({ ...prev, email: e.target.value }))}
        />
        <button onClick={addUser}>Add User</button>
        </div>
    <ul>
      {user.map(user => (
        <li key={user.id}>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <button onClick={() => updateUser(user.id)}>Update</button>
          <button onClick={() => deleteUser(user.id)}>Delete</button>
        </li>
      ))}
    </ul>
  </div>
);
}
export default App






// function App() {
//   const [users, setUsers] = useState([]);
//   const [newUser, setNewUser] = useState({ name: "", email: "" });

//   // ✅ GET - Fetch users
//   const fetchUsers = () => {
//     axios.get("https://jsonplaceholder.typicode.com/users")
//       .then(response => setUsers(response.data))
//       .catch(error => console.error("Error fetching users:", error));
//   };

//   // ✅ POST - Add new user
//   const addUser = () => {
//     axios.post("https://jsonplaceholder.typicode.com/users", newUser)
//       .then(response => {
//         setUsers([...users, response.data]);
//         setNewUser({ name: "", email: "" });
//       })
//       .catch(error => console.error("Error adding user:", error));
//   };

//   // ✅ PUT - Update first user
//   const updateUser = (id) => {
//     axios.put(`https://jsonplaceholder.typicode.com/users/${id}`, {
//       name: "Updated Name",
//       email: "updated@example.com",
//     })
//       .then(response => {
//         setUsers(users.map(user => (user.id === id ? response.data : user)));
//       })
//       .catch(error => console.error("Error updating user:", error));
//   };

//   // ✅ DELETE - Remove user
//   const deleteUser = (id) => {
//     axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
//       .then(() => {
//         setUsers(users.filter(user => user.id !== id));
//       })
//       .catch(error => console.error("Error deleting user:", error));
//   };

//   // Fetch users on first render
//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Axios CRUD Example</h1>

//       {/* Add New User */}
//       <input
//         type="text"
//         placeholder="Name"
//         value={newUser.name}
//         onChange={e => setNewUser({ ...newUser, name: e.target.value })}
//       />
//       <input
//         type="email"
//         placeholder="Email"
//         value={newUser.email}
//         onChange={e => setNewUser({ ...newUser, email: e.target.value })}
//       />
//       <button onClick={addUser}>Add User</button>

//       <h2>Users List</h2>
//       <ul>
//         {users.map(user => (
//           <li key={user.id}>
//             <strong>{user.name}</strong> ({user.email})
//             {" "}
//             <button onClick={() => updateUser(user.id)}>Update</button>
//             <button onClick={() => deleteUser(user.id)}>Delete</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;





// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
