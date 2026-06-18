import { useAuth } from "../context/AuthContext";
import { useLocation } from "react-router-dom";

function Dashboard() {
  const auth = useAuth();
  const location = useLocation();

  console.log(location);

  const handleLogout = () => {
    auth.logout();
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <h2>
        Welcome {auth.user}
      </h2>

      <button onClick={handleLogout}>
        Sign Out
      </button>
    </div>
  );
}

export default Dashboard;