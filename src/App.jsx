import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import supabase from '../supabase-client'


function App() {
  const [users, setUsers] = useState([]);
  // user: id (int4), name (text), firebase_uid (varchar), email (varchar), rol (varchar), config_dashboard_id (int4) 
  const [newUserData, setNewUserData] = useState({ name: '', firebase_uid: '', email: '', rol: '', config_dashboard_id: null });
  const [editUserId, setEditUserId] = useState(null);
  const [editUserData, setEditUserData] = useState({});

  const fetchUsers = async () => {
    const { data, error } = await supabase.from("Usuarios").select("*");

    if (error) {
      console.log("Error fetching: ", error);
    } else {
      setUsers(data);
    }
  };

  const addUser = async () => {
    const { data, error } = await supabase
      .from("Usuarios")
      .insert([newUserData])
      .single();
      
    if (error) {
      console.log("Error adding user: ", error);
    } else {
      setUsers((prev) => [...prev, data]);
      setNewUserData({ name: '', firebase_uid: '', email: '', rol: '', config_dashboard_id: null });
    }

    fetchUsers();
  };

  const startEditUser = (user) => {
    setEditUserId(user.id);
    setEditUserData({ ...user });
  };

  const cancelEditUser = () => {
    setEditUserId(null);
    setEditUserData({});
  };

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditUserData((prev) => ({ ...prev, [name]: value }));
  };

  const saveEditUser = async (id) => {
    const { data, error } = await supabase
      .from("Usuarios")
      .update(editUserData)
      .eq("id", id);

    if (error) {
      console.log("Error updating user: ", error);
    } else {
      setUsers((prev) =>
        prev.map((user) => (user.id === id ? { ...user, ...editUserData } : user))
      );
      setEditUserId(null);
      setEditUserData({});
    }
  };

  const deleteUser = async (id) => {
    const { data, error } = await supabase
      .from("Usuarios")
      .delete()
      .eq("id", id);

    if (error) {
      console.log("Error deleting user: ", error);
    } else {
      setUsers((prev) => prev.filter((user) => user.id !== id));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUserData((prev) => ({ ...prev, [name]: value }));
  
  };


  // Cargar usuarios automáticamente al montar el componente
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <div>
        <h1>Supabase CRUD Example</h1>
      </div>

      <div>
        <h2>Add New User</h2>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newUserData.name}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="firebase_uid"
          placeholder="Firebase UID"
          value={newUserData.firebase_uid}
          onChange={handleInputChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={newUserData.email}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="rol"
          placeholder="Role"
          value={newUserData.rol}
          onChange={handleInputChange}
        />
        <input
          type="number"
          name="config_dashboard_id"
          placeholder="Config Dashboard ID"
          value={newUserData.config_dashboard_id || ''}
          onChange={handleInputChange}
        />
        <button onClick={addUser}>Add User</button>
      </div>

      <div>
        <h2>Users Table</h2>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>ID</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Name</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Email</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Role</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Firebase UID</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Config Dashboard ID</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.filter(Boolean).map((user) => (
              <tr key={user?.id}>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user?.id}</td>
                {editUserId === user.id ? (
                  <>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <input name="name" value={editUserData.name || ''} onChange={handleEditInputChange} />
                    </td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <input name="email" value={editUserData.email || ''} onChange={handleEditInputChange} />
                    </td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <input name="rol" value={editUserData.rol || ''} onChange={handleEditInputChange} />
                    </td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <input name="firebase_uid" value={editUserData.firebase_uid || ''} onChange={handleEditInputChange} />
                    </td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <input name="config_dashboard_id" type="number" value={editUserData.config_dashboard_id || ''} onChange={handleEditInputChange} />
                    </td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <button onClick={() => saveEditUser(user.id)}>Guardar</button>
                      <button onClick={cancelEditUser} style={{ marginLeft: '8px' }}>Cancelar</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user?.name ?? 'Sin nombre'}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user?.email ?? 'Sin email'}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user?.rol ?? 'Sin rol'}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user?.firebase_uid ?? ''}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user?.config_dashboard_id ?? ''}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <button onClick={() => startEditUser(user)}>Update</button>
                      <button onClick={() => deleteUser(user.id)} style={{ marginLeft: '8px' }}>Delete</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default App
