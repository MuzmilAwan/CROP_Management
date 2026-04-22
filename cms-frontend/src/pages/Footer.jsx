// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     <nav
//       className="navbar navbar-dark shadow-sm mt-auto"
//       style={{
//         background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
//       }}
//     >
//       <div className="container-fluid d-flex justify-content-between align-items-center">

//         {/* Brand (same style as navbar) */}
//         <Link className="navbar-brand fw-bold" to="/">
//           🌾 Agri<span className="text-warning">System</span>
//         </Link>

//         {/* Footer Links */}
//         <ul className="navbar-nav flex-row gap-3 align-items-center">
//           <li className="nav-item">
//             <a className="nav-link px-3 rounded text-light" href="#">
//               Privacy
//             </a>
//           </li>

//           <li className="nav-item">
//             <a className="nav-link px-3 rounded text-light" href="#">
//               Terms
//             </a>
//           </li>

//           <li className="nav-item">
//             <a className="nav-link px-3 rounded text-light" href="#">
//               Contact
//             </a>
//           </li>

//           {/* Copyright */}
//           <li className="nav-item">
//             <span className="nav-link text-light opacity-75 px-3">
//               © {new Date().getFullYear()} By <b>Malik Mudassar Ahmad</b>.
//             </span>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// }

import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      className="mt-auto text-light py-4"
      style={{
        background: "linear-gradient(90deg, #0b1f1a, #0f3d2e, #145a32)",
      }}
    >
      <div className="container-fluid px-4">
        <div className="row align-items-center gy-3">
          
          {/* Brand */}
          <div className="col-md-4 text-center text-md-start">
            <Link className="text-decoration-none fw-bold fs-5 text-light" to="/">
              🌾 Agri<span className="text-warning">Crop</span>
            </Link>
            <p className="mb-0 mt-2 small text-light opacity-75">
              Smart Crop Management System for Farmers, Brokers & Clients.
            </p>
          </div>

          {/* Links */}
          <div className="col-md-4 text-center">
            <ul className="list-unstyled d-flex justify-content-center gap-4 mb-0">
              <li>
                <a href="#" className="text-decoration-none text-light fw-semibold small">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-light fw-semibold small">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-light fw-semibold small">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Copyright */}
          <div className="col-md-4 text-center text-md-end">
            <span className="small text-light opacity-75">
              © {new Date().getFullYear()} | Developed By{" "}
              <b className="text-warning">Malik Muzammil</b>
            </span>
          </div>
        </div>

        {/* Bottom Line */}
        <hr className="border-light opacity-25 my-3" />

        <div className="text-center small text-light opacity-75">
          Powered by Agriculture Crops Management System
        </div>
      </div>
    </footer>
  );
}