import {
  Link
} from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

      <div className="container">

        <Link
          className="navbar-brand fw-bold"
          to="/"
        >
          🏋️ FitZone Gym
        </Link>

        <div className="navbar-nav ms-auto">

          <Link
            className="nav-link"
            to="/"
          >
            Home
          </Link>

        

          <Link
            className="nav-link"
            to="/members"
          >
            Members
          </Link>

          <Link
            className="nav-link"
            to="/payments"
          >
            Payments
          </Link>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;