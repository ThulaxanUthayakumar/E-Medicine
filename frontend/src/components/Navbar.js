import { Link, useNavigate } from "react-router-dom";
import { getUser, logout } from "../services/auth";

function Navbar() {
  const user = getUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
        {user?.role === "Admin" && <Link to="/admin/products">Admin</Link>}
      </div>
      <div className="nav-right">
        {user ? (
          <>
            <span>Hello, {user.fullName}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
