// import { useEffect, useState, useContext } from "react";
// import api from "../services/api";
// import { AuthContext } from "../context/AuthContext";

// export default function Orders() {
//   const { user } = useContext(AuthContext);
//   const [orders, setOrders] = useState([]);
//   const [items, setItems] = useState([{ crop:"", quantity:1 }]);
//   const [crops, setCrops] = useState([]);

//   // Load crops for selection
//   useEffect(() => {
//     api.get("/crops").then(res => setCrops(res.data));
//   }, []);

//   // Load orders depending on role
//   useEffect(() => {
//     if (user.role === "CLIENT") {
//       api.get("/orders/myorders").then(res => setOrders(res.data));
//     } else if (["ADMIN","BROKER"].includes(user.role)) {
//       api.get("/orders").then(res => setOrders(res.data));
//     }
//   }, [user.role]);

//   // Place order (Client only)
//   const handlePlaceOrder = async (e) => {
//     e.preventDefault();
//     const totalPrice = items.reduce((sum, i) => {
//       const crop = crops.find(c => c._id === i.crop);
//       return sum + (crop?.price || 0) * i.quantity;
//     }, 0);

//     try {
//       const res = await api.post("/orders", { items, totalPrice });
//       setOrders([...orders, res.data]);
//       setItems([{ crop:"", quantity:1 }]);
//     } catch (err) {
//       alert(err.response?.data?.message || "Order failed");
//     }
//   };

//   // Update order status (Admin/Broker)
//   const handleStatusUpdate = async (id, status) => {
//     const res = await api.put(`/orders/${id}/status`, { status });
//     setOrders(orders.map(o => o._id === id ? res.data : o));
//   };

//   return (
//     <div className="container mt-4">
//       <h2>Orders</h2>

//       {/* Client: Place Order */}
//       {user.role === "CLIENT" && (
//         <form onSubmit={handlePlaceOrder} className="mb-4">
//           <h5>Place New Order</h5>
//           {items.map((item, idx) => (
//             <div className="row mb-2" key={idx}>
//               <div className="col-md-6">
//                 <select className="form-control" value={item.crop}
//                   onChange={(e)=> {
//                     const newItems = [...items];
//                     newItems[idx].crop = e.target.value;
//                     setItems(newItems);
//                   }}>
//                   <option value="">Select Crop</option>
//                   {crops.map(c => (
//                     <option key={c._id} value={c._id}>{c.name} (${c.price})</option>
//                   ))}
//                 </select>
//               </div>
//               <div className="col-md-3">
//                 <input type="number" className="form-control" min="1" value={item.quantity}
//                   onChange={(e)=> {
//                     const newItems = [...items];
//                     newItems[idx].quantity = Number(e.target.value);
//                     setItems(newItems);
//                   }}/>
//               </div>
//             </div>
//           ))}
//           <button className="btn btn-success">Place Order</button>
//         </form>
//       )}

//       {/* Orders Table */}
//       <table className="table table-striped">
//         <thead>
//           <tr>
//             <th>Client</th><th>Items</th><th>Total Price</th><th>Status</th><th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {orders.map(o=>(
//             <tr key={o._id}>
//               <td>{o.client?.name || "Me"}</td>
//               <td>
//                 {o.items.map(i=>(
//                   <div key={i._id}>{i.crop?.name} x {i.quantity}</div>
//                 ))}
//               </td>
//               <td>${o.totalPrice}</td>
//               <td>{o.status}</td>
//               <td>
//                 {["ADMIN","BROKER"].includes(user.role) && (
//                   <>
//                     {["pending","approved","delivered"].map(s=>(
//                       <button key={s} className="btn btn-sm btn-outline-primary me-1"
//                         onClick={()=>handleStatusUpdate(o._id, s)}>
//                         {s}
//                       </button>
//                     ))}
//                   </>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

import { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function Orders() {
  const { user } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [crops, setCrops] = useState([]);
  const [items, setItems] = useState([{ crop: "", quantity: 1 }]);

  // Load crops for selection
  useEffect(() => {
    api.get("/crops")
      .then((res) => setCrops(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Load orders depending on role
  useEffect(() => {
    if (user.role === "CLIENT") {
      api.get("/orders/myorders").then((res) => setOrders(res.data));
    } else if (["ADMIN", "BROKER"].includes(user.role)) {
      api.get("/orders").then((res) => setOrders(res.data));
    }
  }, [user.role]);

  // Place order (Client only)
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    const totalPrice = items.reduce((sum, i) => {
      const crop = crops.find((c) => c._id === i.crop);
      return sum + (crop?.price || 0) * i.quantity;
    }, 0);

    try {
      const res = await api.post("/orders", { items, totalPrice });
      setOrders([...orders, res.data]);
      setItems([{ crop: "", quantity: 1 }]);
      alert("Order placed successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Order failed");
    }
  };

  // Update order status (Admin/Broker)
  const handleStatusUpdate = async (id, status) => {
    try {
      const res = await api.put(`/orders/${id}/status`, { status });
      setOrders(orders.map((o) => (o._id === id ? res.data : o)));
    } catch (err) {
      alert("Failed to update order status");
    }
  };

  // Add new item row
  const addItemRow = () => {
    setItems([...items, { crop: "", quantity: 1 }]);
  };

  // Remove item row
  const removeItemRow = (index) => {
    if (items.length === 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  // Status badge style
  const getStatusBadge = (status) => {
    if (status === "pending") return "bg-warning text-dark";
    if (status === "approved") return "bg-primary";
    if (status === "delivered") return "bg-success";
    return "bg-secondary";
  };

  return (
    <div className="container-fluid px-4 py-4">
      
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Orders Management</h3>
          <p className="text-muted mb-0">
            View your orders and track delivery progress.
          </p>
        </div>

        <span className="badge bg-success px-4 py-2 rounded-pill shadow-sm mt-3 mt-md-0">
          {user.role} PANEL
        </span>
      </div>

      {/* Client: Place Order */}
      {user.role === "CLIENT" && (
        <div className="card border-0 shadow-sm rounded-4 mb-4">
          <div className="card-body p-4">
            <h5 className="fw-bold mb-3">Place New Order</h5>

            <form onSubmit={handlePlaceOrder}>
              {items.map((item, idx) => (
                <div className="row g-3 mb-3 align-items-end" key={idx}>
                  
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Select Crop</label>
                    <select
                      className="form-select"
                      value={item.crop}
                      onChange={(e) => {
                        const newItems = [...items];
                        newItems[idx].crop = e.target.value;
                        setItems(newItems);
                      }}
                    >
                      <option value="">Choose crop</option>
                      {crops.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name} (Rs {c.price}/kg)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Quantity</label>
                    <input
                      type="number"
                      className="form-control"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => {
                        const newItems = [...items];
                        newItems[idx].quantity = Number(e.target.value);
                        setItems(newItems);
                      }}
                    />
                  </div>

                  <div className="col-md-3 d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-secondary w-50 fw-semibold"
                      onClick={addItemRow}
                    >
                      + Add
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-danger w-50 fw-semibold"
                      onClick={() => removeItemRow(idx)}
                      disabled={items.length === 1}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <button className="btn btn-success w-100 fw-semibold shadow-sm">
                Place Order
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Orders Table */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Orders List</h5>
            <span className="badge bg-light text-dark px-3 py-2 rounded-pill">
              Total Orders: {orders.length}
            </span>
          </div>

          <div className="table-responsive">
            <table className="table align-middle table-hover">
              <thead className="table-light">
                <tr>
                  <th>Client</th>
                  <th>Items</th>
                  <th>Total Price</th>
                  <th>Status</th>
                  {["ADMIN", "BROKER"].includes(user.role) && (
                    <th className="text-end">Actions</th>
                  )}
                </tr>
              </thead>

              <tbody>
                {orders.length > 0 ? (
                  orders.map((o) => (
                    <tr key={o._id}>
                      <td className="fw-semibold">
                        {o.client?.name || "Me"}
                      </td>

                      <td>
                        {o.items.map((i, index) => (
                          <div key={index} className="small">
                            <span className="fw-semibold">
                              {i.crop?.name}
                            </span>{" "}
                            × {i.quantity}
                          </div>
                        ))}
                      </td>

                      <td className="fw-semibold text-dark">
                        Rs {o.totalPrice}
                      </td>

                      <td>
                        <span
                          className={`badge ${getStatusBadge(
                            o.status
                          )} px-3 py-2 rounded-pill text-uppercase`}
                        >
                          {o.status}
                        </span>
                      </td>

                      {["ADMIN", "BROKER"].includes(user.role) && (
                        <td className="text-end">
                          <div className="d-flex justify-content-end gap-2 flex-wrap">
                            {["pending", "approved", "delivered"].map((s) => (
                              <button
                                key={s}
                                className="btn btn-sm btn-outline-success fw-semibold px-3"
                                onClick={() => handleStatusUpdate(o._id, s)}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-muted">
                      No orders found.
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