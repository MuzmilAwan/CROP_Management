// import { useEffect, useState } from "react";
// import api from "../services/api";

// export default function Users() {
//   const [users, setUsers] = useState([]);
//   const [editUser, setEditUser] = useState(null);

//   // Fetch all users
//   useEffect(() => {
//     api.get("/users")
//       .then(res => setUsers(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   // Update user role
//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await api.put(`/users/${editUser._id}`, { role: editUser.role });
//       setUsers(users.map(u => u._id === res.data.id ? { ...u, role: res.data.role } : u));
//       setEditUser(null);
//     } catch (err) {
//       alert(err.response?.data?.message || "Update failed");
//     }
//   };

//   // Delete user
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this user?")) return;
//     try {
//       await api.delete(`/users/${id}`);
//       setUsers(users.filter(u => u._id !== id));
//     } catch (err) {
//       alert(err.response?.data?.message || "Delete failed");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h2>User Management</h2>
//       <table className="table table-striped">
//         <thead>
//           <tr>
//             <th>Name</th><th>Email</th><th>Role</th><th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map(u=>(
//             <tr key={u._id}>
//               <td>{u.name}</td>
//               <td>{u.email}</td>
//               <td>{u.role}</td>
//               <td>
//                 <button className="btn btn-sm btn-primary me-2" onClick={()=>setEditUser(u)}>Edit</button>
//                 <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(u._id)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* Edit User Modal */}
//       {editUser && (
//         <div className="modal show d-block" tabIndex="-1">
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <form onSubmit={handleUpdate}>
//                 <div className="modal-header">
//                   <h5 className="modal-title">Edit User</h5>
//                   <button type="button" className="btn-close" onClick={()=>setEditUser(null)}></button>
//                 </div>
//                 <div className="modal-body">
//                   <p><strong>{editUser.name}</strong> ({editUser.email})</p>
//                   <select className="form-control" value={editUser.role}
//                     onChange={(e)=>setEditUser({...editUser, role:e.target.value})}>
//                     <option value="ADMIN">Admin</option>
//                     <option value="FARMER">Farmer</option>
//                     <option value="BROKER">Broker</option>
//                     <option value="CLIENT">Client</option>
//                   </select>
//                 </div>
//                 <div className="modal-footer">
//                   <button type="submit" className="btn btn-success">Save</button>
//                   <button type="button" className="btn btn-secondary" onClick={()=>setEditUser(null)}>Cancel</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api from "../services/api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [search, setSearch] = useState("");

  // Fetch all users
  useEffect(() => {
    api.get("/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Update user role
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await api.put(`/users/${editUser._id}`, {
        role: editUser.role,
      });

      setUsers(
        users.map((u) =>
          u._id === editUser._id ? { ...u, role: editUser.role } : u
        )
      );

      setEditUser(null);
      alert("User role updated successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  // Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await api.delete(`/users/${id}`);
      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  // Role badge styling
  const getRoleBadge = (role) => {
    if (role === "ADMIN") return "bg-danger";
    if (role === "FARMER") return "bg-success";
    if (role === "BROKER") return "bg-primary";
    if (role === "CLIENT") return "bg-warning text-dark";
    return "bg-secondary";
  };

  // Search Filter
  const filteredUsers = users.filter((u) => {
    const query = search.toLowerCase();
    return (
      u.name?.toLowerCase().includes(query) ||
      u.email?.toLowerCase().includes(query) ||
      u.role?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="container-fluid px-4 py-4">
      
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">User Management</h3>
          <p className="text-muted mb-0">
            Manage all system users and update their roles.
          </p>
        </div>

        <span className="badge bg-success px-4 py-2 rounded-pill shadow-sm mt-3 mt-md-0">
          Total Users: {users.length}
        </span>
      </div>

      {/* Search Bar */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <label className="form-label fw-semibold">Search Users</label>
          <input
            className="form-control"
            placeholder="Search by name, email or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <h5 className="fw-bold mb-3">Users List</h5>

          <div className="table-responsive">
            <table className="table align-middle table-hover">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((u) => (
                    <tr key={u._id}>
                      <td className="fw-semibold">{u.name}</td>
                      <td className="text-muted">{u.email}</td>
                      <td>
                        <span
                          className={`badge ${getRoleBadge(
                            u.role
                          )} px-3 py-2 rounded-pill`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-primary fw-semibold me-2 px-3"
                          onClick={() => setEditUser(u)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger fw-semibold px-3"
                          onClick={() => handleDelete(u._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-4 text-muted">
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {/* Edit User Modal */}
      {editUser && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ background: "rgba(0,0,0,0.6)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow rounded-4">
              <form onSubmit={handleUpdate}>
                
                <div className="modal-header border-0">
                  <h5 className="modal-title fw-bold">Edit User Role</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setEditUser(null)}
                  ></button>
                </div>

                <div className="modal-body px-4">
                  <p className="mb-2">
                    <strong>{editUser.name}</strong>
                  </p>
                  <p className="text-muted small mb-3">{editUser.email}</p>

                  <label className="form-label fw-semibold">
                    Select Role
                  </label>

                  <select
                    className="form-select"
                    value={editUser.role}
                    onChange={(e) =>
                      setEditUser({ ...editUser, role: e.target.value })
                    }
                  >
                    <option value="ADMIN">Admin</option>
                    <option value="FARMER">Farmer</option>
                    <option value="BROKER">Broker</option>
                    <option value="CLIENT">Client</option>
                  </select>
                </div>

                <div className="modal-footer border-0 px-4 pb-4">
                  <button
                    type="submit"
                    className="btn btn-success fw-semibold px-4"
                  >
                    Save Changes
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary fw-semibold px-4"
                    onClick={() => setEditUser(null)}
                  >
                    Cancel
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}