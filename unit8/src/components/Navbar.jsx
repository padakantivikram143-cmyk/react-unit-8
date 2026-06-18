import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const auth = useAuth();

  const handleLogout = () => {
    auth.logout();
  };

  return (
    <nav>
      <Link to="/">Auth Demo</Link>
      {" | "}
      <Link to="/">Home</Link>

      {auth.user ? (
        <>
          {" | "}
          <Link to="/dashboard">Dashboard</Link>

          {" | "}
          <span>{auth.user}</span>

          {" | "}
          <button onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <>
          {" | "}
          <Link to="/login">Login</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;