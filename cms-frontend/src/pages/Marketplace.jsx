// // pages/Marketplace.jsx
// import { useEffect, useState } from "react";
// import api from "../services/api";

// export default function Marketplace() {
//   const [crops, setCrops] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filterType, setFilterType] = useState("");

//   const fetchCrops = async () => {
//     const params = { search, type: filterType };
//     const res = await api.get("/crops", { params });
//     setCrops(res.data);
//   };

//   useEffect(() => {
//     fetchCrops();
//   }, [filterType]); // Auto-refresh on filter change

//   return (
//     <div className="container mt-4">
//       <div className="row mb-4 align-items-end">
//         <div className="col-md-5">
//           <label className="form-label fw-bold">Search Crops</label>
//           <div className="input-group">
//             <input 
//               type="text" className="form-control" 
//               placeholder="Search by name (e.g. Wheat)..." 
//               value={search} onChange={(e) => setSearch(e.target.value)}
//             />
//             <button className="btn btn-primary" onClick={fetchCrops}>Search</button>
//           </div>
//         </div>
//         <div className="col-md-3">
//           <label className="form-label fw-bold">Category</label>
//           <select className="form-select" onChange={(e) => setFilterType(e.target.value)}>
//             <option value="">All Categories</option>
//             <option value="Grain">Grains</option>
//             <option value="Vegetable">Vegetables</option>
//             <option value="Fruit">Fruits</option>
//           </select>
//         </div>
//       </div>

//       <div className="row g-4">
//         {crops.length > 0 ? crops.map(c => (
//           <div className="col-md-4 col-lg-3" key={c._id}>
//             <div className="card h-100 shadow-sm hover-shadow transition">
//               <div className="bg-light d-flex align-items-center justify-content-center" style={{height: "150px"}}>
//                 <span className="display-4">🌱</span>
//               </div>
//               <div className="card-body">
//                 <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
//                   <h5 className="card-title mb-0">{c.name}</h5>
//                   <span className="badge bg-success-subtle text-success">${c.price}/kg</span>
//                 </div>
//                 <p className="text-muted small mb-1">Type: <strong>{c.type}</strong></p>
//                 <p className="text-muted small mb-3">📍 {c.location}</p>
//                 <button className="btn btn-outline-success w-100 mt-auto">
//                   Add to Cart
//                 </button>
//               </div>
//             </div>
//           </div>
//         )) : (
//           <div className="text-center mt-5">
//             <h4>No crops found matching your criteria.</h4>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import api from "../services/api";

export default function Marketplace() {
  const [crops, setCrops] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");

  const fetchCrops = async () => {
    try {
      const params = { search, type: filterType };
      const res = await api.get("/crops", { params });
      setCrops(res.data);
    } catch (err) {
      console.error("Marketplace fetch error:", err);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, [filterType]);

  return (
    <div className="container-fluid px-4 py-4">

      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Crop Marketplace</h3>
          <p className="text-muted mb-0">
            Browse fresh crops, filter by category, and place orders easily.
          </p>
        </div>

        <span className="badge bg-success px-4 py-2 rounded-pill shadow-sm mt-3 mt-md-0">
          Available Crops: {crops.length}
        </span>
      </div>

      {/* Search & Filter Card */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <div className="row g-3 align-items-end">
            
            {/* Search */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Search Crops</label>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name (e.g Wheat, Rice)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button
                  className="btn btn-success fw-semibold px-4"
                  onClick={fetchCrops}
                >
                  Search
                </button>
              </div>
            </div>

            {/* Filter */}
            <div className="col-md-3">
              <label className="form-label fw-semibold">Category</label>
              <select
                className="form-select"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="Grain">Grains</option>
                <option value="Vegetable">Vegetables</option>
                <option value="Fruit">Fruits</option>
              </select>
            </div>

            {/* Reset Button */}
            <div className="col-md-3">
              <button
                className="btn btn-outline-secondary w-100 fw-semibold"
                onClick={() => {
                  setSearch("");
                  setFilterType("");
                  setTimeout(fetchCrops, 50);
                }}
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Crop Cards */}
      <div className="row g-4">
        {crops.length > 0 ? (
          crops.map((c) => (
            <div className="col-sm-6 col-md-4 col-lg-3" key={c._id}>
              <div className="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">

                {/* Crop Image Placeholder */}
                <div
                  className="d-flex justify-content-center align-items-center"
                  style={{
                    height: "160px",
                    background: "linear-gradient(135deg, #eafaf1, #fdfefe)",
                    fontSize: "55px",
                  }}
                >
                  🌱
                </div>

                {/* Card Body */}
                <div className="card-body d-flex flex-column p-4">
                  
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="fw-bold mb-0">{c.name}</h5>
                    <span className="badge bg-success px-3 py-2 rounded-pill">
                      Rs {c.price}/kg
                    </span>
                  </div>

                  <p className="text-muted small mb-1">
                    Category:{" "}
                    <span className="fw-semibold text-dark">{c.type}</span>
                  </p>

                  <p className="text-muted small mb-1">
                    Quantity:{" "}
                    <span className="fw-semibold text-dark">{c.quantity} KG</span>
                  </p>

                  <p className="text-muted small mb-3">
                     <span className="fw-semibold">{c.location}</span>
                  </p>

                  <div className="mt-auto">
                    <button className="btn btn-outline-success w-100 fw-semibold">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center mt-5">
            <h4 className="fw-bold">No crops found </h4>
            <p className="text-muted">
              Try changing the category filter or search keyword.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}