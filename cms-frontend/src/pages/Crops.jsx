// import { useEffect, useState } from "react";
// import api from "../services/api";

// export default function Crops() {
//   const [crops, setCrops] = useState([]);
//   const [form, setForm] = useState({ name:"", type:"", quantity:"", price:"", location:"" });

//   // Fetch crops on load
//   useEffect(() => {
//     api.get("/crops")
//       .then(res => setCrops(res.data))
//       .catch(err => console.error(err));
//   }, []);

// // Add crop
//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (
//     !form.name ||
//     !form.type ||
//     !form.location ||
//     form.quantity <= 0 ||
//     form.price <= 0
//   ) {
//     return alert("Please enter valid crop details");
//   }

//   try {
//     const res = await api.post("/crops", {
//       ...form,
//       quantity: Number(form.quantity),
//       price: Number(form.price),
//     });
//     setCrops([...crops, res.data]);
//     setForm({ name:"", type:"", quantity:"", price:"", location:"" });
//   } catch (err) {
//     alert(err.response?.data?.message || "Failed to add crop");
//   }
// };


//   // Delete crop
//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this crop?")) return;
//     await api.delete(`/crops/${id}`);
//     setCrops(crops.filter(c => c._id !== id));
//   };

//   return (
//     <div className="container mt-4">
//       <h2>Crops Management</h2>

//       {/* Add Crop Form */}
//       <form onSubmit={handleSubmit} className="mb-4">
//         <div className="row">
//           {["name","type","quantity","price","location"].map(f=>(
//             <div className="col-md-2 mb-2" key={f}>
//               <input
//                 className="form-control"
//                 placeholder={f}
//                 value={form[f]}
//                 onChange={(e)=>setForm({...form,[f]:e.target.value})}
//               />
//             </div>
//           ))}
//         </div>
//         <button className="btn btn-success">Add Crop</button>
//       </form>

//       {/* Crops Table */}
//       <table className="table table-striped">
//         <thead>
//           <tr>
//             <th>Name</th><th>Type</th><th>Quantity</th><th>Price</th><th>Location</th><th>Farmer</th><th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {crops.map(c=>(
//             <tr key={c._id}>
//               <td>{c.name}</td>
//               <td>{c.type}</td>
//               <td>{c.quantity}</td>
//               <td>{c.price}</td>
//               <td>{c.location}</td>
//               <td>{c.farmer?.name}</td>
//               <td>
//                 <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(c._id)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api from "../services/api";

export default function Crops() {
  const [crops, setCrops] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    type: "",
    quantity: "",
    price: "",
    location: "",
  });

  // Fetch crops on load
  useEffect(() => {
    api.get("/crops")
      .then((res) => setCrops(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Add crop
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.type ||
      !form.location ||
      form.quantity <= 0 ||
      form.price <= 0
    ) {
      return alert("Please enter valid crop details");
    }

    try {
      const res = await api.post("/crops", {
        ...form,
        quantity: Number(form.quantity),
        price: Number(form.price),
      });

      setCrops([...crops, res.data]);
      setForm({ name: "", type: "", quantity: "", price: "", location: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add crop");
    }
  };

  // Delete crop
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this crop?")) return;

    try {
      await api.delete(`/crops/${id}`);
      setCrops(crops.filter((c) => c._id !== id));
    } catch (err) {
      alert("Failed to delete crop");
    }
  };

  // Search Filter
  const filteredCrops = crops.filter((c) => {
    const query = search.toLowerCase();
    return (
      c.name?.toLowerCase().includes(query) ||
      c.type?.toLowerCase().includes(query) ||
      c.location?.toLowerCase().includes(query) ||
      c.farmer?.name?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="container-fluid px-4 py-4">

      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Crops Management</h3>
          <p className="text-muted mb-0">
            Add crops, manage inventory, and track farmer listings.
          </p>
        </div>

        <span className="badge bg-success px-4 py-2 rounded-pill shadow-sm mt-3 mt-md-0">
          Total Crops: {crops.length}
        </span>
      </div>

      {/* Add Crop Form */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <h5 className="fw-bold mb-3">Add New Crop</h5>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label fw-semibold">Crop Name</label>
                <input
                  className="form-control"
                  placeholder="e.g Wheat"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">Crop Type</label>
                <input
                  className="form-control"
                  placeholder="e.g Grain"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">Location</label>
                <input
                  className="form-control"
                  placeholder="e.g Lahore"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                />
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Quantity (KG)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="100"
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({ ...form, quantity: e.target.value })
                  }
                />
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Price (Per KG)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="50"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>

              <div className="col-md-6 d-flex align-items-end">
                <button className="btn btn-success w-100 fw-semibold shadow-sm">
                  Add Crop
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Crops List */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">

          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3">
            <h5 className="fw-bold mb-2 mb-md-0">Crop Inventory</h5>

            <input
              className="form-control w-100 w-md-50"
              style={{ maxWidth: "350px" }}
              placeholder="Search crops..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Table */}
          <div className="table-responsive">
            <table className="table align-middle table-hover">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Location</th>
                  <th>Farmer</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCrops.length > 0 ? (
                  filteredCrops.map((c) => (
                    <tr key={c._id}>
                      <td className="fw-semibold">{c.name}</td>

                      <td>
                        <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill">
                          {c.type}
                        </span>
                      </td>

                      <td>
                        <span className="fw-semibold">{c.quantity}</span>{" "}
                        <span className="text-muted small">KG</span>
                      </td>

                      <td>
                        <span className="fw-semibold text-dark">
                          Rs {c.price}
                        </span>
                      </td>

                      <td>{c.location}</td>

                      <td>
                        <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">
                          {c.farmer?.name || "Unknown"}
                        </span>
                      </td>

                      <td className="text-end">
                        <button
                          className="btn btn-outline-danger btn-sm fw-semibold px-3"
                          onClick={() => handleDelete(c._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4 text-muted">
                      No crops found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}