// import { useEffect, useState, useContext } from "react";
// import api from "../services/api";
// import { AuthContext } from "../context/AuthContext";
// // 1. Import the specific elements needed
// import { 
//   Chart as ChartJS, 
//   ArcElement, 
//   Tooltip, 
//   Legend, 
//   CategoryScale, 
//   LinearScale, 
//   BarElement, 
//   Title 
// } from "chart.js";
// import { Pie, Bar } from "react-chartjs-2";
// // 2. Register them globally
// ChartJS.register(
//   ArcElement, 
//   Tooltip, 
//   Legend, 
//   CategoryScale, 
//   LinearScale, 
//   BarElement, 
//   Title
// );
// export default function Dashboard() {
//   const { user } = useContext(AuthContext);
//   const [stats, setStats] = useState(null);

//   useEffect(() => {
//     api.get("/stats")
//       .then(res => setStats(res.data))
//       .catch(err => console.error("Stats error:", err));
//   }, []);

//   if (!stats) return <div className="d-flex justify-content-center mt-5"><div className="spinner-border text-success"></div></div>;

//   return (
//     <div className="container mt-4">
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <h2>Welcome back, <span className="text-success">{user.name}</span></h2>
//         <span className="badge bg-secondary p-2">{user.role} VIEW</span>
//       </div>

//       {/* Role-Based Summary Cards */}
//       <div className="row g-4 mb-5">
//         <div className="col-md-3">
//           <div className="card shadow-sm border-0 border-start border-4 border-primary">
//             <div className="card-body">
//               <h6 className="text-muted">Total Available Crops</h6>
//               <h3>{stats.cards.crops}</h3>
//             </div>
//           </div>
//         </div>

//         {user.role === "ADMIN" && (
//           <div className="col-md-3">
//             <div className="card shadow-sm border-0 border-start border-4 border-info">
//               <div className="card-body">
//                 <h6 className="text-muted">Registered Users</h6>
//                 <h3>{stats.cards.users}</h3>
//               </div>
//             </div>
//           </div>
//         )}

//         <div className="col-md-3">
//           <div className="card shadow-sm border-0 border-start border-4 border-success">
//             <div className="card-body">
//               <h6 className="text-muted">Total Orders</h6>
//               <h3>{stats.cards.orders}</h3>
//             </div>
//           </div>
//         </div>

//         {(user.role === "ADMIN" || user.role === "FARMER") && (
//           <div className="col-md-3">
//             <div className="card shadow-sm border-0 border-start border-4 border-warning">
//               <div className="card-body">
//                 <h6 className="text-muted">Gross Revenue</h6>
//                 <h3>${stats.cards.revenue.toLocaleString()}</h3>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Visual Analytics Section */}
//       <div className="row">
//         <div className="col-lg-7">
//           <div className="card shadow-sm p-4 mb-4">
//             <h5>Market Share by Crop Type</h5>
//             <div style={{ height: "300px" }}>
//               <Pie data={{
//                 labels: stats.charts.map(c => c._id),
//                 datasets: [{
//                   data: stats.charts.map(c => c.count),
//                   backgroundColor: ["#2ecc71", "#3498db", "#f1c40f", "#e74c3c", "#9b59b6"]
//                 }]
//               }} options={{ maintainAspectRatio: false }} />
//             </div>
//           </div>
//         </div>
//         <div className="col-lg-5">
//           <div className="card shadow-sm p-4 h-100">
//             <h5>Recent Activity Log</h5>
//             <ul className="list-group list-group-flush mt-3">
//               <li className="list-group-item px-0">• New order placed for Wheat</li>
//               <li className="list-group-item px-0">• User "Farmer Joe" approved</li>
//               <li className="list-group-item px-0">• Revenue hit a new milestone!</li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/stats")
      .then((res) => setStats(res.data))
      .catch((err) => console.error("Stats error:", err));
  }, []);

  if (!stats)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-success"></div>
      </div>
    );

  return (
    <div className="container-fluid px-4 py-4">
      
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">
            Welcome Back, <span className="text-success">{user.name}</span> 
          </h3>
          <p className="text-muted mb-0">
            Manage your crops, orders, and marketplace from one place.
          </p>
        </div>

        <span className="badge bg-success px-4 py-2 rounded-pill text-uppercase shadow-sm mt-3 mt-md-0">
          {user.role} PANEL
        </span>
      </div>

      {/* Summary Cards */}
      <div className="row g-4 mb-4">

        {/* Crops */}
        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100 rounded-4">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h6 className="text-muted mb-1">Available Crops</h6>
                  <h3 className="fw-bold mb-0">{stats.cards.crops}</h3>
                </div>
                {/* <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "50px",
                    height: "50px",
                    background: "#eafaf1",
                    fontSize: "22px",
                  }}
                >
                  🌾
                </div> */}
              </div>
              <p className="small text-muted mb-0">
                Total crops currently listed in system.
              </p>
            </div>
          </div>
        </div>

        {/* Users (Admin Only) */}
        {user.role === "ADMIN" && (
          <div className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm h-100 rounded-4">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h6 className="text-muted mb-1">Registered Users</h6>
                    <h3 className="fw-bold mb-0">{stats.cards.users}</h3>
                  </div>
                  {/* <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: "50px",
                      height: "50px",
                      background: "#e8f4ff",
                      fontSize: "22px",
                    }}
                  >
                    👥
                  </div> */}
                </div>
                <p className="small text-muted mb-0">
                  Total active users in the system.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Orders */}
        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100 rounded-4">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h6 className="text-muted mb-1">Total Orders</h6>
                  <h3 className="fw-bold mb-0">{stats.cards.orders}</h3>
                </div>
                {/* <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "50px",
                    height: "50px",
                    background: "#fff6e5",
                    fontSize: "22px",
                  }}
                >
                  📦
                </div> */}
              </div>
              <p className="small text-muted mb-0">
                Orders placed through marketplace.
              </p>
            </div>
          </div>
        </div>

        {/* Revenue (Admin + Farmer) */}
        {(user.role === "ADMIN" || user.role === "FARMER") && (
          <div className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm h-100 rounded-4">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h6 className="text-muted mb-1">Gross Revenue</h6>
                    <h3 className="fw-bold mb-0">
                      ${stats.cards.revenue.toLocaleString()}
                    </h3>
                  </div>
                  {/* <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: "50px",
                      height: "50px",
                      background: "#eaf2ff",
                      fontSize: "22px",
                    }}
                  >
                    💰
                  </div> */}
                </div>
                <p className="small text-muted mb-0">
                  Total earnings generated from sales.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Analytics Section */}
      <div className="row g-4">

        {/* Pie Chart */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">Market Share by Crop Type</h5>
                <span className="badge bg-light text-dark px-3 py-2 rounded-pill">
                  Analytics
                </span>
              </div>

              <div style={{ height: "320px" }}>
                <Pie
                  data={{
                    labels: stats.charts.map((c) => c._id),
                    datasets: [
                      {
                        data: stats.charts.map((c) => c.count),
                        backgroundColor: [
                          "#2ecc71",
                          "#3498db",
                          "#f1c40f",
                          "#e74c3c",
                          "#9b59b6",
                        ],
                      },
                    ],
                  }}
                  options={{
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: "bottom",
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Activity */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Recent Activity</h5>

              <div className="d-flex flex-column gap-3">
                <div className="p-3 rounded-3 bg-light border">
                  <span className="fw-semibold"> New Order</span>
                  <p className="small text-muted mb-0">
                    A new order was placed for Wheat crop.
                  </p>
                </div>

                <div className="p-3 rounded-3 bg-light border">
                  <span className="fw-semibold"> User Approved</span>
                  <p className="small text-muted mb-0">
                    A new farmer account has been verified.
                  </p>
                </div>

                <div className="p-3 rounded-3 bg-light border">
                  <span className="fw-semibold"> Revenue Growth</span>
                  <p className="small text-muted mb-0">
                    Sales increased compared to last week.
                  </p>
                </div>
              </div>

              <hr />

              <p className="small text-muted mb-0">
                Stay updated with the latest system activities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}