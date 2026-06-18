import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [name, setName] = useState("");

  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath =
    location.state?.path || "/";

  const handleLogin = () => {
    if (!name.trim()) {
      alert("Enter your name");
      return;
    }

    auth.login(name);

    navigate(redirectPath, {
      replace: true,
    });
  };

  useEffect(() => {
    console.log(auth.user);
  }, [auth.user]);

  return (
    <div>
      <h1>Login Page</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;