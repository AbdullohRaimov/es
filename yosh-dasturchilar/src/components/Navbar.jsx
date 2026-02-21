import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "15px", background: "#222", color: "#fff" }}>
      <Link to="/" style={{ marginRight: "15px", color: "#fff" }}>
        Home
      </Link>
      <Link to="/login" style={{ marginRight: "15px", color: "#fff" }}>
        Login
      </Link>
      <Link to="/register" style={{ color: "#fff" }}>
        Register
      </Link>
    </nav>
  );
}

export default Navbar;